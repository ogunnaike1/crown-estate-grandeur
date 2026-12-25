import bpy,bmesh,math,random
from mathutils import Vector
D=bpy.data
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
M={}
def mat(n,col,rough=.7,metal=0,emit=None,es=0,bump=None,spec=.5):
    m=D.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=nt.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Specular IOR Level'].default_value=spec
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    if bump:
        kind,scale,st=bump; tc=nt.nodes.new('ShaderNodeTexCoord')
        t=nt.nodes.new({'noise':'ShaderNodeTexNoise','brick':'ShaderNodeTexBrick','wave':'ShaderNodeTexWave'}[kind])
        t.inputs['Scale'].default_value=scale
        if kind=='brick':
            t.inputs['Mortar Size'].default_value=.03; mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(math.pi/2,0,0)
            nt.links.new(tc.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],t.inputs['Vector'])
        elif kind=='wave':
            t.bands_direction='Z'; nt.links.new(tc.outputs['Object'],t.inputs['Vector'])
        else: nt.links.new(tc.outputs['Object'],t.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=.05
        nt.links.new(t.outputs['Fac'] if 'Fac' in t.outputs else t.outputs[1],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    M[n]=m; return m
def mats():
    M.clear()
    mat('wall',(.80,.765,.70),.8,bump=('noise',3,.08))
    mat('trim',(.88,.86,.82),.6)
    mat('roof',(.011,.015,.043),.55,bump=('wave',2.2,.5))
    mat('brick',(.62,.53,.46),.85,bump=('brick',3.2,.5))
    mat('stone',(.55,.51,.46),.8,bump=('noise',5,.2))
    mat('brass',(.76,.55,.27),.28,1)
    mat('glass',(.012,.018,.06),.06,0,(1,.62,.25),0,spec=.9)
    mat('ink',(.012,.018,.055),.45)
    mat('base',(.016,.022,.07),.4)
    mat('lawn',(.25,.245,.155),.95,bump=('noise',9,.6))
    mat('earth',(.42,.33,.24),.95,bump=('noise',4,.7))
    mat('path',(.66,.62,.56),.85,bump=('noise',7,.15))
    mat('leaf',(.17,.17,.095),.85,bump=('noise',6,1))
    mat('sand',(.52,.45,.32),.9,bump=('noise',6,1))
    mat('water',(.012,.03,.07),.05,spec=.9)
    mat('flag',(.26,.018,.016),.6)
    mat('gold',(.85,.6,.28),.3,1,(1,.66,.28),1.2)
ROOT=None
def root():
    global ROOT
    ROOT=D.objects.new('root',None); bpy.context.scene.collection.objects.link(ROOT); return ROOT
def add(me,m,loc=(0,0,0),rot=0,bev=0,st=None,mode='grow',smooth=False):
    o=D.objects.new('o',me); bpy.context.scene.collection.objects.link(o); me.materials.append(M[m]); o.location=loc; o.rotation_euler[2]=rot; o.parent=ROOT
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2; b.limit_method='ANGLE'
    if smooth:
        for p in me.polygons: p.use_smooth=True
    if st: o['t0'],o['t1']=st; o['mode']=mode
    return o
S=None  # current stage
def stage(a=None,b=None,mode='grow'):
    global S; S=(a,b,mode) if a is not None else None
def _st(): return dict(st=S[:2],mode=S[2]) if S else {}
def box(x,y,z,sx,sy,sz,m='wall',bev=.03,rot=0):
    me=D.meshes.new('b'); bm=bmesh.new(); v=[bm.verts.new((a*sx/2,b*sy/2,c*sz)) for c in(0,1) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
    for f in((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)): bm.faces.new([v[i] for i in f])
    bm.to_mesh(me); bm.free(); return add(me,m,(x,y,z),rot,bev,**_st())
def poly(pts,z,h,m,bev=.03):
    cx=sum(p[0] for p in pts)/len(pts); cy=sum(p[1] for p in pts)/len(pts)
    me=D.meshes.new('p'); bm=bmesh.new(); lo=[bm.verts.new((a-cx,b-cy,0)) for a,b in pts]; hi=[bm.verts.new((a-cx,b-cy,h)) for a,b in pts]; n=len(pts)
    bm.faces.new(lo[::-1]); bm.faces.new(hi)
    for i in range(n): bm.faces.new([lo[i],lo[(i+1)%n],hi[(i+1)%n],hi[i]])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return add(me,m,(cx,cy,z),0,bev,**_st())
def cyl(x,y,z,r,h,m='trim',r2=None,seg=28):
    me=D.meshes.new('c'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h); bmesh.ops.translate(bm,verts=bm.verts,vec=(0,0,h/2)); bm.to_mesh(me); bm.free()
    o=add(me,m,(x,y,z),**_st())
    for p in me.polygons: p.use_smooth=len(p.vertices)==4
    return o
def column(x,y,z,h,r=.28,m='trim'):
    box(x,y,z,r*2.9,r*2.9,.18,m,.02); cyl(x,y,z+.18,r*1.2,.12,m); cyl(x,y,z+.3,r,h-.62,m,r*.86); cyl(x,y,z+h-.32,r*1.15,.12,'brass'); box(x,y,z+h-.2,r*2.7,r*2.7,.2,m,.02)
def hip(x,y,z,sx,sy,h,over=.5,m='roof',ridge=None):
    a,b=sx/2+over,sy/2+over; rl=(max(sx,sy)-min(sx,sy))/2 if ridge is None else ridge
    me=D.meshes.new('h'); bm=bmesh.new(); v=[bm.verts.new(p) for p in((-a,-b,0),(a,-b,0),(a,b,0),(-a,b,0))]
    r=[(-rl,0,h),(rl,0,h)] if sx>=sy else [(0,-rl,h),(0,rl,h)]
    if rl<.05:
        t=bm.verts.new((0,0,h)); fs=[(v[i],v[(i+1)%4],t) for i in range(4)]
    else:
        p,q=[bm.verts.new(c) for c in r]
        fs=[(v[0],v[1],q,p),(v[1],v[2],q),(v[2],v[3],p,q),(v[3],v[0],p)] if sx>=sy else [(v[0],v[1],p),(v[1],v[2],q,p),(v[2],v[3],q),(v[3],v[0],p,q)]
    for f in fs: bm.faces.new(f)
    bm.faces.new(v[::-1]); bm.to_mesh(me); bm.free(); add(me,m,(x,y,z+.16),**_st())
    box(x,y,z,sx+2*over+.06,sy+2*over+.06,.18,'trim',.03)
def gable(x,y,z,sx,sy,h,over=.35,m='roof',wall='brick',axis='x'):
    # ridge along axis
    L,W=(sx,sy) if axis=='x' else (sy,sx); a,b=L/2+over,W/2+over; t=.16; rot=0 if axis=='x' else math.pi/2
    me=D.meshes.new('g'); bm=bmesh.new(); hb=h*b/(W/2)
    pr=[(-b,-(hb-h)),(0,h),(b,-(hb-h)),(b,-(hb-h)+t),(0,h+t*1.3),(-b,-(hb-h)+t)]
    l=[bm.verts.new((-a,p,q)) for p,q in pr]; r=[bm.verts.new((a,p,q)) for p,q in pr]
    for i in range(6): bm.faces.new([l[i],l[(i+1)%6],r[(i+1)%6],r[i]])
    for s in(l,r): bm.faces.new((s[0],s[1],s[4],s[5])); bm.faces.new((s[1],s[2],s[3],s[4]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); add(me,m,(x,y,z),rot,**_st())
    me=D.meshes.new('gw'); bm=bmesh.new(); c=L/2-.02
    l=[bm.verts.new((-c,p,q)) for p,q in((-W/2,0),(W/2,0),(0,h))]; r=[bm.verts.new((c,p,q)) for p,q in((-W/2,0),(W/2,0),(0,h))]
    bm.faces.new(l);bm.faces.new(r)
    for i in range(3): bm.faces.new([l[i],l[(i+1)%3],r[(i+1)%3],r[i]])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); add(me,wall,(x,y,z),rot,**_st())
def frustum(x,y,z,sx,sy,h,inset,m='roof'):
    me=D.meshes.new('fr'); bm=bmesh.new(); v=[bm.verts.new((a*(sx/2-c*inset),b*(sy/2-c*inset),c*h)) for c in(0,1) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
    for f in((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)): bm.faces.new([v[i] for i in f])
    bm.to_mesh(me); bm.free(); add(me,m,(x,y,z),**_st()); box(x,y,z+h,sx-2*inset+.12,sy-2*inset+.12,.09,'trim',.01)
class Block:
    def __init__(s,x,y,z,sx,sy,sz,m='wall',bev=.03): s.a=(x,y,z,sx,sy,sz); box(x,y,z,sx,sy,sz,m,bev)
    def at(s,side,u,z,d=0):
        x,y,z0,sx,sy,sz=s.a
        return {'S':(x+u,y-sy/2-d,z0+z,0),'N':(x-u,y+sy/2+d,z0+z,math.pi),'E':(x+sx/2+d,y+u,z0+z,math.pi/2),'W':(x-sx/2-d,y-u,z0+z,-math.pi/2)}[side]
    def put(s,side,u,z,w,t,h,m,d=0,bev=.01):
        X,Y,Z,r=s.at(side,u,z,d); return box(X,Y,Z,w,t,h,m,bev,r)
    def win(s,side,u,z,w,h,frame='trim',mull=1,bars=1,surround=True,head=False,shut=None,sill=True):
        s.put(side,u,z,w,.10,h,'glass')
        if surround:
            for du in(-w/2,w/2): s.put(side,u+du,z-.06,.13,.24,h+.12,frame)
            s.put(side,u,z+h,w+.13,.24,.13,frame)
        if sill: s.put(side,u,z-.14,w+.36,.42,.12,frame)
        for i in range(1,mull+1): s.put(side,u-w/2+w*i/(mull+1),z,.05,.16,h,frame,bev=0)
        for i in range(1,bars+1): s.put(side,u,z+h*i/(bars+1),w,.16,.05,frame,bev=0)
        if head: s.put(side,u,z+h+.16,w+.5,.4,.14,frame)
        if shut:
            for q in(-1,1): s.put(side,u+q*(w/2+.36),z,.46,.16,h,shut)
def tree(x,y,z=0,s=1,m='leaf',seed=0):
    R=random.Random(seed+x*7+y*13); cyl(x,y,z,.09*s,1.3*s,'earth',.06*s,10)
    for i in range(6):
        r=(.62+R.random()*.35)*s; a=R.random()*6.3; q=R.random()*.55*s
        me=D.meshes.new('t'); bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=3,radius=r)
        for v in bm.verts: v.co*=1+.14*math.sin(v.co.x*9/s+i)*math.sin(v.co.y*8/s)*math.sin(v.co.z*9/s+i*2)
        bm.to_mesh(me); bm.free(); add(me,m,(x+math.cos(a)*q,y+math.sin(a)*q,z+(1.55+R.random()*.9)*s),smooth=True,**_st())
def palm(x,y,z=0,h=6,seed=0,m='leaf'):
    R=random.Random(seed*31+7); lean=R.uniform(-.5,.5),R.uniform(-.5,.5); N=9
    me=D.meshes.new('pt'); bm=bmesh.new(); prev=None
    for i in range(N+1):
        t=i/N; c=Vector((lean[0]*t*t,lean[1]*t*t,h*t)); r=.17-.08*t+(.05 if i==0 else 0)
        ring=[bm.verts.new(c+Vector((math.cos(k*math.pi/5)*r,math.sin(k*math.pi/5)*r,0))) for k in range(10)]
        if prev:
            for k in range(10): bm.faces.new((prev[k],prev[(k+1)%10],ring[(k+1)%10],ring[k]))
        prev=ring
    top=c; bm.to_mesh(me); bm.free(); add(me,'stone',(x,y,z),smooth=True,**_st())
    me=D.meshes.new('pf'); bm=bmesh.new()
    for f in range(17):
        a=f*2.399+R.random()*.3; up=.95-1.25*(f/16); L=(2.0+R.random()*.5)*h/6; d=Vector((math.cos(a),math.sin(a),0)); sd=Vector((-d.y,d.x,0)); K=16; pts=[]
        for i in range(K+1):
            t=i/K; pts.append(top+d*(L*t*math.cos(up*.6))+Vector((0,0,L*(up*t-1.05*t*t))))
        for i in range(1,K):
            t=i/K; w=.62*math.sin(math.pi*min(1,t*.9+.12))**.7*h/6; p=pts[i]; n=pts[i+1]
            for q in(-1,1):
                tip=p+sd*q*w+(n-p)*2.2+Vector((0,0,-w*.55)); bm.faces.new([bm.verts.new(v) for v in(p,n,tip)])
            q0=[bm.verts.new(v) for v in(p-sd*.02,p+sd*.02,n+sd*.02,n-sd*.02)]; bm.faces.new(q0)
    bm.to_mesh(me); bm.free(); add(me,m,(x,y,z),**_st())
def hedge(x,y,sx,sy,h=.6,z=0): box(x,y,z,sx,sy,h,'leaf',.12)
def flag(x,y,z=0,h=1.5):
    cyl(x,y,z,.03,h,'brass',seg=8); me=D.meshes.new('f'); me.from_pydata([(0,0,h),(0,0,h-.55),(.8,.06,h-.27)],[],[(0,1,2)]); add(me,'flag',(x,y,z),**_st())
def line(pts,z=.05,r=.045,m='gold',closed=True,st=None):
    cu=D.curves.new('l','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; sp=cu.splines.new('POLY'); P=pts+[pts[0]] if closed else pts; sp.points.add(len(P)-1)
    for i,p in enumerate(P): sp.points[i].co=(p[0],p[1],z,1)
    o=D.objects.new('line',cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(M[m]); o.parent=ROOT
    if st: o['t0'],o['t1']=st; o['mode']='draw'
    return o
def plinth(sx,sy,top='lawn',h=.9):
    box(0,0,-h,sx,sy,h-.12,'base',.05); box(0,0,-.16,sx+.1,sy+.1,.05,'brass',.01); box(0,0,-.12,sx,sy,.12,top,.02)
def scene(res,samples,cam_h=27,dist=60,lens=85,look=(0,0,2.6),day=True,az=0):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=samples; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.use_adaptive_sampling=True; c.adaptive_threshold=.05
    c.max_bounces=5; c.diffuse_bounces=3; c.glossy_bounces=3; c.transmission_bounces=2; c.caustics_reflective=False; c.caustics_refractive=False; sc.render.use_persistent_data=True; sc.render.threads_mode='FIXED'; sc.render.threads=2
    sc.render.resolution_x,sc.render.resolution_y=res; sc.render.film_transparent=True; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    sc.view_settings.view_transform='AgX' ; sc.view_settings.look='AgX - Medium High Contrast'
    cd=D.cameras.new('c'); cd.lens=lens; co=D.objects.new('cam',cd); sc.collection.objects.link(co); e=math.radians(cam_h); a=math.radians(az)
    co.location=(look[0]+math.sin(a)*math.cos(e)*dist,look[1]-math.cos(a)*math.cos(e)*dist,look[2]+math.sin(e)*dist); co.rotation_euler=(Vector(look)-co.location).to_track_quat('-Z','Y').to_euler(); sc.camera=co
    w=D.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
    s=D.lights.new('s','SUN'); so=D.objects.new('sun',s); sc.collection.objects.link(so)
    if day: bg.inputs[0].default_value=(.80,.84,.95,1); bg.inputs[1].default_value=.75; s.energy=4.6; s.angle=math.radians(4); s.color=(1,.88,.72); so.rotation_euler=(math.radians(52),0,math.radians(-48))
    else: bg.inputs[0].default_value=(.10,.14,.42,1); bg.inputs[1].default_value=.55; s.energy=2.6; s.angle=math.radians(3); s.color=(1,.62,.34); so.rotation_euler=(math.radians(66),0,math.radians(-62))
    return sc,so,bg
def catcher(z=-.9):
    me=D.meshes.new('sc'); me.from_pydata([(-200,-200,z),(200,-200,z),(200,200,z),(-200,200,z)],[],[(0,1,2,3)]); o=D.objects.new('catch',me); bpy.context.scene.collection.objects.link(o); o.is_shadow_catcher=True
