import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from kit import *; import kit,houses,time,os
n,res,spp,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; only=[int(x) for x in sys.argv[5].split(',')] if len(sys.argv)>5 else range(n)
os.makedirs(out,exist_ok=True); reset(); mats(); R=root(); plinth(30,26,'lawn',1.1)
c=[(-13.1,-10.9),(13.1,-10.9),(13.1,10.9),(-13.1,10.9)]
line(c,.07,.075,st=(.05,.24))
stage(.02,.10,'flag')
for q in c:
    flag(*q,0,3.4); fl=[o for o in D.objects if o.data and o.data.materials and o.data.materials[0].name=='flag'][-1]; fl.data.transform(__import__('mathutils').Matrix.Diagonal((1.9,1,1,1)))
stage(.16,.26); box(0,1.4,0,18.6,12.6,.10,'earth',.05)
stage(); houses.villa(True); houses.villa_site(True)
sc,so,bg=scene((res,int(res*.72)),spp,cam_h=30,dist=134,lens=100,look=(0,0,2.2),day=False)
M['gold'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=3; M['gold'].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.50,.13,1); M['flag'].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.62,.035,.025,1); M['glass'].node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.50,.17,1)
g=M['glass'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(b-a))))
objs=[o for o in D.objects if 't0' in o]
for o in objs: o['j']=random.Random(o.name).random()*.25*(o['t1']-o['t0'])
cam=sc.camera
flags=[o for o in objs if o['mode']=='flag']
for i in only:
    p=i/(n-1); fp=f'{out}/b_{i:03d}.jpg.png'
    if os.path.exists(fp): continue
    for o in objs:
        a,b,j=o['t0'],o['t1'],o['j']; m=o['mode']; k=ss(a+(j if m=='pop' else 0),b,p)
        if m=='draw': o.data.bevel_factor_end=k; o.hide_render=k<=0; continue
        if m=='flag': k*=1-ss(.70,.76,p)
        o.hide_render=k<.004
        o.scale=(1,1,max(k,.004)) if m=='grow' else (max(k,.004),)*3
    for f in flags: f.rotation_euler[2]=-math.radians(88-60*ss(0,1.02,p))+.25
    g.default_value=ss(.86,.99,p)*2.3
    R.rotation_euler[2]=math.radians(88-60*ss(0,1.02,p)); so.data.energy=3.4-2.0*ss(.75,1,p)
    e=math.radians(37-13*ss(0,1,p)); d=142-20*ss(0,.9,p); lz=1+2.4*ss(.3,.9,p)
    cam.location=(0,-math.cos(e)*d,lz+math.sin(e)*d); cam.rotation_euler=(Vector((0,0,lz))-cam.location).to_track_quat('-Z','Y').to_euler()
    sc.render.filepath=fp; t=time.time(); bpy.ops.render.render(write_still=True); print('DONE',i,round(time.time()-t,1),flush=True)
