import math,sys
cx=cy=50; R=40; G=0.93
cols=["#FF4D4D","#FFB020","#2FD27A","#1FC8E8","#4A63FF","#D24BF0"]
ang=[-90,-30,30,90,150,210,270]
pts=[(cx+R*math.cos(math.radians(a)),cy+R*math.sin(math.radians(a))) for a in ang]
out=[]
for i in range(6):
    tri=[(cx,cy),pts[i],pts[i+1]]
    gx=sum(p[0] for p in tri)/3; gy=sum(p[1] for p in tri)/3
    tri=[(gx+(x-gx)*G,gy+(y-gy)*G) for x,y in tri]
    mid=math.radians(ang[i]+30); off=7 if i==0 else 0
    dx,dy=off*math.cos(mid),off*math.sin(mid)
    p="M"+"L".join(f"{x+dx:.2f} {y+dy:.2f}" for x,y in tri)+"Z"
    out.append(f'<path d="{p}" fill="{cols[i]}"/>')
vb=sys.argv[1] if len(sys.argv)>1 else "6.75 2 90 90"
print(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{"".join(out)}</svg>')
