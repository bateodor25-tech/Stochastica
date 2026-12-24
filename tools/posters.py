"""python3 tools/posters.py [id ...]   the pictures of the films as WebP, about half the size: video/<id>.webp from video/<id>.jpg. Without ids: everything that is missing.
   The .jpg stays: link previews, search engines and app version 7 ask for it. Needs Pillow."""
import glob,os,sys
from PIL import Image
V=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','video');n=0
for f in sorted(glob.glob(V+'/*.jpg')):
    i=os.path.basename(f)[:-4];o=f'{V}/{i}.webp'
    if i in sys.argv[1:] or (len(sys.argv)<2 and not os.path.exists(o)):Image.open(f).save(o,'WEBP',quality=80,method=6);n+=1
print(n,'pictures')
