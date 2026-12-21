import sys,glob
d=sys.argv[1].strip().rstrip('/')
if not d.startswith('https://'): d='https://'+d
for f in glob.glob('*.html')+['sitemap.xml','robots.txt']:
    s=open(f,encoding='utf-8').read().replace('https://https://www.saugat-ghimire.com.np/',d)
    open(f,'w',encoding='utf-8').write(s)
print('Domain set to',d)
