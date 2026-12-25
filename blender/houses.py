from kit import *
import kit
def villa(st=None):
    """Lagos classical villa. st=True tags parts with build stages."""
    g=(lambda a,b,m='grow':stage(a,b,m)) if st else (lambda *a:stage())
    g(.26,.34); box(0,1.5,0,17.4,11.4,.35,'stone')               # raft
    for i in range(3): box(0,-5.0-.4*i,0,6.6+.3*i,1.2,.35-.1*i-.02,'stone',.02)
    g(.34,.46); A=Block(0,2,.35,14.5,9,3.5); W=Block(-9.6,3,.0,5.2,7,3.3)
    g(.44,.47); A.put('S',0,3.42,14.9,.3,.2,'trim')
    g(.47,.58); B=Block(0,2,3.85,14.5,9,3.4)
    g(.52,.58); B.put('S',0,3.1,14.9,.3,.18,'trim')
    # portico
    g(.42,.60)
    for x in(-2.7,-1.7,1.7,2.7): column(x,-4.4,.35,6.9,.27)
    g(.58,.62); box(0,-3.6,7.25,7.0,2.6,.55,'trim',.04); box(0,-3.6,7.8,7.4,3,.14,'brass',.02)
    g(.60,.68); hip(0,2,7.25,14.5,9,2.3,.7); hip(0,-2.6,7.94,6.4,4.2,1.5,.35,ridge=.0)
    g(.56,.62,'pop')
    for x in(-5.4,5.4): A.win('S',x,.7,2.2,2.2,head=True,mull=2); B.win('S',x,.55,2.2,2.1,mull=2)
    A.win('S',0,.05,2.3,3,mull=1,bars=0,sill=False,head=True); B.win('S',0,.3,2.6,2.5,mull=2)
    for u in(-2.8,0,2.8):
        for s in 'EW':
            if not(s=='W'): A.win(s,u,.8,1.4,2)
            B.win(s,u,.6,1.4,2)
        A.win('N',u*1.8,.8,1.8,2); B.win('N',u*1.8,.6,1.8,2)
    W.win('S',-1.15,0,2,2.5,bars=4,mull=0,sill=False); W.win('S',1.25,0,2,2.5,bars=4,mull=0,sill=False); W.win('W',0,.8,3,1.7,mull=2)
    box(0,-3.4,3.85,4.6,1.9,.2,'trim')
    for x in(-2.2,2.2): box(x,-3.4,4.05,.06,1.9,.85,'brass',0)
    box(0,-4.3,4.05,4.5,.05,.8,'glass',0); box(0,-4.3,4.85,4.6,.09,.07,'brass',0)
    # terrace over garage
    box(-9.6,3,3.3,5.5,7.3,.16,'trim')
    for y in(-.5,6.5): box(-9.6,y,3.46,5.2,.06,.85,'glass',0); box(-9.6,y,4.31,5.3,.1,.07,'brass',0)
    box(-12.15,3,3.46,.06,7,.85,'glass',0); box(-12.15,3,4.31,.1,7.1,.07,'brass',0)
def villa_site(st=None):
    g=(lambda a,b,m='grow':stage(a,b,m)) if st else (lambda *a:stage())
    g(.68,.74); box(-1.2,-8.2,0,5.4,7.4,.05,'path',.01); box(-8.1,-6.2,0,8.2,5.4,.056,'path',.01)
    box(10.4,-1.5,0,4.6,8,.12,'trim',.03); box(10.4,-1.5,.05,3.7,7,.09,'water',.01)
    g(.70,.80)
    for x,w in((-10.4,7),(7.6,12.4)): box(x,-11.6,0,w,.3,1.5,'wall'); box(x,-11.6,1.5,w+.06,.42,.1,'trim')
    for x in(-6.7,1.3): box(x,-11.6,0,.8,.8,2.4,'trim'); box(x,-11.6,2.4,1,1,.14,'brass')
    for x in(-13.8,13.8): box(x,0,0,.3,23.4,1.5,'wall'); box(x,0,1.5,.42,23.4,.1,'trim')
    box(0,11.6,0,27.8,.3,1.5,'wall')
    for i in range(13): box(-6.1+.55*i,-11.6,.1,.05,.05,1.9,'brass',0)
    box(-2.7,-11.6,1.95,7.2,.07,.07,'brass',0)
    g(.76,.92,'pop')
    for i,(x,y,h) in enumerate([(5.2,-8.6,6.6),(8.2,-9.6,5.4),(-12,-9.4,5.8),(12.2,6.2,7),(12.4,-7.6,5),(-12.4,9.6,6.6)]): palm(x,y,0,h,i+1)
    for x in(-6.2,-3.9,3.9,6.2): hedge(x,-3.4,1.7,.7,.7)
    for x in(2.6,4.4): hedge(x,-6,1.2,1.2,.7)
    for i,(x,y) in enumerate([(-8.6,9.8),(-3,9.8),(3,9.9),(8.4,9.6)]): tree(x,y,0,1.25,seed=i)
    stage()
def m_villa(): plinth(29,25); villa(); villa_site()
def m_lagoon():
    plinth(26,22); box(0,1.5,0,16,10,.3,'stone')
    A=Block(-1.5,2,.3,12,8.4,3.2); B=Block(1.6,.6,3.5,13.4,8.8,3.3,'trim'); C=Block(-3.2,2.6,6.8,7,6,2.7)
    box(1.6,.6,6.8,13.9,9.3,.18,'trim'); box(-3.2,2.6,9.5,8.4,7.4,.22,'roof'); box(1.6,.6,3.4,13.9,9.3,.14,'brass',.01)
    A.win('S',-2.6,.1,5.4,2.7,'ink',3,0,sill=False); A.win('S',3.2,.1,2,2.7,'ink',0,0,sill=False); A.win('E',0,.4,4,2.2,'ink',2,0); A.win('W',0,.4,4,2.2,'ink',2,0)
    B.win('S',-3.1,.35,5.4,2.6,'ink',3,0,sill=False); B.win('W',0,.5,4,2.2,'ink',2,0); B.win('E',1,.35,4.6,2.6,'ink',3,0,sill=False)
    for i in range(15): B.put('S',1.0+.37*i,.05,.12,.55,3.2,'brass',.12)
    B.win('S',3.6,.35,5,2.6,'ink',2,0,False)
    C.win('S',0,.2,5,2.2,'ink',3,0,sill=False); C.win('E',0,.2,3.4,2.2,'ink',2,0,sill=False); C.win('W',0,.2,3.4,2.2,'ink',2,0)
    for b,z in((A,.8),(B,.7)):
        for u in(-3.4,0,3.4): b.win('N',u,z,1.9,1.9,'ink',1,0)
    column(7.6,-3.2,.3,3.1,.16,'brass'); column(7.6,4.2,.3,3.1,.16,'brass')
    for i in range(9): box(1.6+.8*i,1.2,9.1,.12,6.4,.18,'brass',0)
    for x in(1.4,8.1): 
        for y in(-1.8,4.2): box(x,y,6.98,.14,.14,2.2,'brass',0)
    box(1.7,-3.75,6.98,13.3,.05,.85,'glass',0); box(1.7,-3.75,7.83,13.4,.09,.07,'brass',0); box(8.2,.6,6.98,.05,8.6,.85,'glass',0); box(8.2,.6,7.83,.09,8.7,.07,'brass',0)
    box(4.6,-7.2,0,9,3.8,.14,'trim'); box(4.6,-7.2,.06,8.2,3,.11,'water',.01); box(-6,-7,0,5.6,7.6,.05,'path')
    for i in range(5): box(-1.4,-4.4-1.0*i,0,1.8,.7,.1,'path')
    for i,(x,y,h) in enumerate([(-10.8,-8.4,6.4),(-11,1,7),(11,-8.8,6),(11.2,6.5,7.2),(10.6,-3.4,5)]): palm(x,y,0,h,i+20)
    for i,(x,y) in enumerate([(-9.5,8.6),(-4,8.9),(2,9),(7.4,8.8)]): tree(x,y,0,1.2,seed=i+9)
    hedge(-10.6,-3.5,.8,6); hedge(11.6,2,.8,6)
    for x in(-12.6,12.6): box(x,0,0,.25,21.4,1.3,'wall')
    box(0,10.6,0,25.4,.25,1.3,'wall')
def m_colonial():
    plinth(27,22); A=Block(1,2,0,13.4,8,6.6,'brick'); G=Block(-9,3,0,6.4,6.6,3.2,'brick')
    A.put('S',0,3.1,13.5,.16,.22,'trim'); A.put('S',0,6.3,13.7,.5,.3,'trim'); gable(1,2,6.6,13.4,8,3.3); gable(-9,3,3.2,6.4,6.6,2.3)
    for u in(-5,-2.6,2.6,5): A.win('S',u,.7,1.05,1.9,bars=2,shut='roof')
    for u in(-5,-2.6,0,2.6,5): A.win('S',u,3.9,1.05,1.8,bars=2,shut='roof' if u else None)
    A.put('S',0,.1,1.25,.12,2.45,'flag'); 
    for s in(-1,1): A.win('S',s*.95,.15,.4,2.35,mull=0,bars=3,sill=False)
    for s in 'EW':
        for u in(-2.2,2.2):
            if s=='E': A.win(s,u,.7,1.05,1.9,bars=2,shut='roof')
            A.win(s,u,3.9,1.05,1.8,bars=2,shut='roof')
    for u in(-4.6,-1.6,1.6,4.6): A.win('N',u,.7,1.2,1.9,bars=2); A.win('N',u,3.9,1.2,1.8,bars=2)
    for s in(-1,1): column(1+s*1.35,-3.3,.3,2.7,.17)
    box(1,-2.8,0,3.8,2.1,.3,'stone'); box(1,-4.1,0,2.4,.6,.16,'stone'); box(1,-2.8,3,3.7,1.9,.26,'trim'); gable(1,-2.75,3.26,3.3,1.9,.95,.15,'roof','trim','y')
    for x in(-3,1,5):
        d=Block(x,-.7,7.4,1.5,2.2,1.35,'trim'); d.win('S',0,.25,.8,.95,bars=1,sill=False); gable(x,-.6,8.75,1.5,2.4,.7,.12,'roof','trim','y')
    for x in(-5.2,7.2): box(x,2.4,6.4,.95,1.3,4.7,'brick'); box(x,2.4,11.1,1.15,1.5,.18,'trim')
    for u in(-1.55,1.55): G.win('S',u,0,2.35,2.3,bars=3,mull=0,sill=False)
    box(-9,-5,0,6,9.6,.05,'path',.01); box(1,-7,0,1.7,5.4,.05,'path',.01); box(-2.6,-4.9,0,5.6,1.1,.05,'path',.01)
    for x in(-4.6,-2.7,4.7,6.6): hedge(x,-2.7,1.6,.8,.65)
    for i,(x,y,s) in enumerate([(10.4,-6.6,2.1),(11,4,2.4),(-11.6,8.8,2),(-2,8.9,2),(5.6,9.2,2.2),(5.4,-7.6,1.3)]): tree(x,y,0,s,seed=i+3)
    for i in range(24):
        if abs(-12.9+1.12*i-1)>1.2 and not -12.4<-12.9+1.12*i<-5.7: box(-12.9+1.12*i,-10.4,0,.11,.11,.95,'trim',0)
    for x,w in((-3,5),(7.7,11)): box(x,-10.4,.55,w,.06,.1,'trim',0); box(x,-10.4,.85,w,.06,.08,'trim',0)
def m_townhouses():
    plinth(25,19)
    for k,(x,h,m) in enumerate([(-7.2,9.3,'brick'),(-2.4,9.9,'wall'),(2.4,9.3,'brick'),(7.2,9.9,'wall')]):
        B=Block(x,1.5,0,4.7,9,h,m,.02); B.put('S',0,h-.5,4.7,.5,.5,'trim'); B.put('S',0,h,4.7,.7,.14,'brass')
        frustum(x,1.9,h+.1,4.5,8,1.55,.5); d=Block(x,-1.9,h+.05,1.5,.9,1.3,'trim'); d.win('S',0,.25,.85,.8,sill=False)
        f=Block(x-.95 if k%2 else x+.95,-3.35,0,2.3,.9,6.5,'trim' if m=='brick' else 'wall'); box(f.a[0],-3.4,6.5,2.5,1.1,.14,'brass')
        for z in(.9,3.9): f.win('S',0,z,1.6,2,mull=2,bars=1); 
        s=.95+.25 if k%2 else -1.2
        B.put('S',s,1.0,1.05,.12,2.35,'roof'); B.win('S',s,3.42,1.05,.5,mull=0,bars=0,sill=False); B.win('S',s,4.4,1.05,1.7,bars=1); 
        for u in(-1.1,1.1): B.win('S',u,7.05,1.05,1.5,bars=1)
        for i in range(5): box(x+s,-3.3-.33*i,0,1.5,.5,1.0-.2*i,'stone',.01)
        for q in(-.78,.78): box(x+s+q,-3.9,.9,.05,1.9,.06,'brass',0)
        for z in(.9,3.9,7):
            for u in(-1.1,1.1): B.win('N',u,z,1.1,1.7)
        box(x+2.25,3,h,.5,1.2,2.6,'brick')
        if k in(0,3):
            for z in(.9,3.9,7):
                for u in(-2.4,1.2): B.win('W' if k==0 else 'E',u,z,1.05,1.7)
    box(0,-6.6,0,24,1.8,.08,'path',.01); box(0,-8.5,-.04,24.9,1.9,.06,'ink',.01)
    for i,x in enumerate((-10.6,-4.8,0,4.8,10.6)): tree(x,-6.6,0,1.15,seed=i+40)
    for i,x in enumerate((-9,-3,3,9)): tree(x,8,0,1.3,seed=i+50)
def m_residences():
    plinth(25,21); fl=3.15
    def rounded(x,y,z,sx,sy,h,r,m):
        pts=[]
        for cx,cy,a0 in((sx/2-r,sy/2-r,0),(-sx/2+r,sy/2-r,90),(-sx/2+r,-sy/2+r,180),(sx/2-r,-sy/2+r,270)):
            for i in range(9): a=math.radians(a0+i*90/8); pts.append((x+cx+r*math.cos(a),y+cy+r*math.sin(a)))
        return poly(pts,z,h,m,.02)
    rounded(0,1,0,15,10,.3,1.5,'stone')
    for f in range(6):
        z=.3+f*fl; r=2.6
        rounded(0,1,z,13.4,8.8,fl-.3,r,'glass'); rounded(0,1,z+fl-.3,15.6,11,.32,3.2,'trim'); rounded(0,1,z+fl-.02,15.7,11.1,.06,3.25,'brass')
        for x,w in((-5.4,1.5),(0,1.7),(5.4,1.5)): box(x,-3.35,z,w,.3,fl-.3,'wall',.02); box(x,5.35,z,w,.3,fl-.3,'wall',.02)
        for y in(-1,3): box(-6.65,y,z,.3,1.3,fl-.3,'wall',.02); box(6.65,y,z,.3,1.3,fl-.3,'wall',.02)
        for i in range(-5,6): box(i*1.2,-3.42,z,.06,.12,fl-.3,'ink',0)
        if f:
            for x in(-3.9,3.9): box(x,-4.4,z+.05,5.2,.05,.95,'glass',0); box(x,-4.4,z+1,5.3,.1,.07,'brass',0)
            for i in range(5): box(-.9+.45*i,-4.35,z,.09,.12,fl-.3,'brass',0)
    zt=.3+6*fl; rounded(0,1.6,zt+.05,8,5.4,2.5,1.6,'glass'); rounded(0,1.6,zt+2.5,9.4,6.6,.3,2,'roof')
    for i,x in enumerate((-5.8,5.8)): tree(x,-1.6,zt+.05,.75,seed=i)
    box(0,-7.4,0,3.4,6,.05,'path',.01); box(0,-5.2,2.9,4.4,2.4,.2,'brass',.02); column(-1.8,-6,.05,2.9,.11,'brass'); column(1.8,-6,.05,2.9,.11,'brass')
    box(7.6,-7.2,0,7,3.4,.12,'trim'); box(7.6,-7.2,.05,6.2,2.7,.1,'water',.01); hedge(-7.4,-6,7,.8); hedge(-7.4,-8.6,7,.8)
    for i,(x,y,h) in enumerate([(-10.8,-4,6.4),(-10.6,5.6,7.4),(10.9,-3.2,6.8),(10.9,6.8,6),(-3.4,-8.8,5.2),(3.2,-9,5.6)]): palm(x,y,0,h,i+60)
PARCELS=[[(-13,-9.5),(-7.6,-9.5),(-7,-3.2),(-13,-2.6)],[(-7.1,-9.5),(-1.6,-9.5),(-1.6,-3.8),(-6.5,-3.25)],[(1.4,-9.5),(6.9,-9.5),(6.9,-4.4),(1.4,-4)],[(7.4,-9.5),(13,-9.5),(13,-5.2),(7.4,-4.45)],
 [(-13,.4),(-6.6,-.2),(-6.1,4.6),(-13,4.6)],[(-6.1,-.25),(-1.6,-.8),(-1.6,4.6),(-5.6,4.6)],[(1.4,-1),(7.2,-1.5),(7.2,4),(1.4,4)],[(7.7,-1.55),(13,-2.2),(13,4),(7.7,4)],
 [(-13,5.1),(-8,5.1),(-7.4,9.5),(-13,9.5)],[(-7.5,5.1),(-1.6,5.1),(-1.6,9.5),(-6.9,9.5)],[(1.4,4.5),(5.6,4.5),(6.2,9.5),(1.4,9.5)],[(6.1,4.5),(13,4.5),(13,9.5),(6.7,9.5)]]
def m_land():
    plinth(28,21,'path')
    for i,p in enumerate(PARCELS):
        hi=i==6; poly(p,0,.26 if not hi else .42,'lawn' if i not in(1,8,11) else 'earth',.05)
        if hi: line(p,.46,.09)
        for q in p: flag(q[0]*.975,q[1]*.975,.26 if not hi else .42,1.5 if hi else .95) if hi or (i+int(q[0]))%2==0 else None
    # one finished home for scale
    B=Block(4.3,1.6,.42,3.6,2.6,1.5); B.win('S',-.9,.4,.8,.8); B.win('S',.9,.4,.8,.8); B.put('S',0,0,.55,.1,1.1,'roof'); hip(4.3,1.6,1.92,3.6,2.6,1,.3)
    for i,(x,y) in enumerate([(-12,-6),(-9,8),(12,8.6),(11.4,-8.4),(-3,8.6),(0,-9),(0,9.2),(-4.6,-.1+4)]): tree(x,y,.2,.85,seed=i+70)
    for i,(x,y,h) in enumerate([(-.9,-6,3.6),(.8,-3,3.8),(-.9,2,3.6),(.8,6.4,3.8),(-12,2,4),(12,0,4.2)]): palm(x,y,.1,h,i+80)
MODELS=dict(villa=m_villa,lagoon=m_lagoon,colonial=m_colonial,townhouses=m_townhouses,residences=m_residences,land=m_land)
FIT=dict(villa=(66,2.2),lagoon=(60,2.8),colonial=(61,3),townhouses=(58,4),residences=(66,7.4),land=(60,.4))
