import os
import sys
import argparse
import subprocess
import glob
import shutil
import requests

def download_apkpure(appid, out_path):
    print(f"[*] Attemping fallback download from APKPure for app: {appid}")
    target_url = f"https://d.apkpure.com/b/APK/{appid}?version=latest"
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://apkpure.com/",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5"
    }
    
    session = requests.Session()
    session.headers.update(headers)
    
    try:
        # Follow redirects with automatic cookie / cookie preservation
        print(f"[*] Dispatching mirror transfer requests to APKPure gateway...")
        response = session.get(target_url, allow_redirects=True, stream=True, timeout=30)
        
        if response.status_code == 200:
            print(f"[*] Mirror stream connected successfully. Writing binary to destination: {out_path}")
            # Ensure folder exists
            os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
            
            with open(out_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=128 * 1024):
                    if chunk:
                        f.write(chunk)
            
            # Check file size
            file_size = os.path.getsize(out_path)
            if file_size > 1024 * 100:  # Must be larger than 100KB to be a valid APK
                print(f"[+] APK Pure Fallback Completed successfully! Size: {file_size / (1024*1024):.2f} MB")
                return True
            else:
                print(f"[-] Downloaded file is too small ({file_size} bytes). Might be an error page.")
        else:
            print(f"[-] APKPure returned non-200 connection code: {response.status_code}")
            
    except Exception as e:
        print(f"[-] APKPure fallback procedure crashed: {str(e)}")
        
    return False

def main():
    parser = argparse.ArgumentParser(description="Docker Python APK Downloader Core")
    parser.add_argument("--appid", required=True, help="Android package application ID")
    parser.add_argument("--out", required=True, help="Target storage absolute output location")
    parser.add_argument("--email", default="", help="Google Play Store Account Email")
    parser.add_argument("--password", default="", help="Google Play Store App Password")
    parser.add_argument("--gsfid", default="", help="Google Play Store GSF ID")
    
    args = parser.parse_args()
    
    appid = args.appid.strip()
    out_path = args.out.strip()
    email = args.email.strip()
    password = args.password.strip()
    gsfid = args.gsfid.strip()
    
    temp_dir = "/tmp/gplaydl_downloads"
    if os.path.exists(temp_dir):
        shutil.rmtree(temp_dir)
    os.makedirs(temp_dir, exist_ok=True)
    
    success = False
    
    # Try running gplaydl download
    print(f"[*] Triggering gplaydl subprocess command for {appid}...")
    try:
        # Structuring gplaydl CLI parameters
        cli = [
            "gplaydl",
            "download",
            f"--package={appid}",
        ]
        
        if email:
            cli.append(f"--email={email}")
        if password:
            cli.append(f"--password={password}")
        if gsfid:
            cli.append(f"--gsfid={gsfid}")
            
        print(f"[*] Executing gplaydl CLI binary: {' '.join(cli[:3])} ...")
        
        # Spawn the gplaydl background process running inside alpine python
        process = subprocess.run(
            cli, 
            cwd=temp_dir, 
            stdout=subprocess.PIPE, 
            stderr=subprocess.PIPE, 
            text=True, 
            timeout=120
        )
        
        print(f"[*] gplaydl stdout: {process.stdout}")
        if process.stderr:
            print(f"[*] gplaydl stderr: {process.stderr}")
            
        # Search for downloaded apk files in output directory
        downloaded_apks = []
        for ext in ("*.apk", "*.apks", "*.xapk"):
            downloaded_apks.extend(glob.glob(os.path.join(temp_dir, ext)))
            downloaded_apks.extend(glob.glob(os.path.join(temp_dir, "**", ext), recursive=True))
            
        if downloaded_apks:
            # Find the largest download of APK files
            largest_apk = max(downloaded_apks, key=os.path.getsize)
            print(f"[+] Found downloaded gplaydl APK file: {largest_apk}. Transferring to {out_path}...")
            
            os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
            shutil.copy2(largest_apk, out_path)
            
            if os.path.exists(out_path) and os.path.getsize(out_path) > 1024 * 100:
                print(f"[+] gplaydl download task completed perfectly!")
                success = True
            else:
                print("[-] Failed to copy or verify the downloaded file.")
        else:
            print("[-] gplaydl finished but no APK files were detected in temp directories (free apps might require auth or are restricted).")
            
    except Exception as err:
        print(f"[-] gplaydl critical runtime crash: {str(err)}")
        
    # Trigger APKPure fallback flow if gplaydl wasn't successful
    if not success:
         success = download_apkpure(appid, out_path)
         
    if success:
        print("[*] EXPORT SUCCESS: APK completely downloaded and ready.")
        sys.exit(0)
    else:
        print("[-] EXPORT FAILURE: Failed to scrap or download cleanly from all systems.")
        sys.exit(1)

if __name__ == "__main__":
    main()
