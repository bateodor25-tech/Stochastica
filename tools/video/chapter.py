import re,glob,sys
for i in sys.argv[2:]:
    for f in glob.glob('assets/js/theory/*.js'):
        s=open(f).read();m=s.find("Q.theory('"+i+"'")
        if m<0:continue
        x=s[m:];x=x[:x.find('ex:[')];x=re.sub(r'<svg.*?</svg>','',x,flags=re.S);x=re.sub(r'<[^>]+>',' ',x);x=re.sub(r'\s+',' ',x);print('\n########',i,len(x));print(x[:int(sys.argv[1])])
