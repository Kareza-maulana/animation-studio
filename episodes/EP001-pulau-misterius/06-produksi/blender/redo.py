import bpy as b,numpy as np,ctypes as ct,os,time
s=b.context.scene
obs=[o for o in s.objects if o.type=='MESH' and o.name!='Ocean']
exec(open('draw.py').read())
if 'PRE' in os.environ:render([int(x) for x in os.environ['PRE'].split(',')],768)
if 'FULL' in os.environ:render(range(*map(int,os.environ['FULL'].split(','))),int(os.getenv('WIDTH','1280')))
