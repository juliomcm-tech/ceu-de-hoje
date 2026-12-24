import math,numpy as np
from shapely.geometry import Polygon,Point,MultiPolygon
from shapely.ops import unary_union
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
def cr(P,closed=False,n=26):
    P=[np.array(p,float) for p in P]
    if len(P)==2: return [P[0]+(P[1]-P[0])*t for t in np.linspace(0,1,30)]
    Q=[P[-1]]+P+[P[0],P[1]] if closed else [2*P[0]-P[1]]+P+[2*P[-1]-P[-2]]
    o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]; ta=0;al=.5
        t=[0]
        for u,v in((a,b),(b,c),(c,d)): t.append(t[-1]+max(1e-4,np.linalg.norm(v-u))**al)
        for s in np.linspace(t[1],t[2],n,endpoint=False):
            A1=(t[1]-s)/(t[1]-t[0])*a+(s-t[0])/(t[1]-t[0])*b;A2=(t[2]-s)/(t[2]-t[1])*b+(s-t[1])/(t[2]-t[1])*c;A3=(t[3]-s)/(t[3]-t[2])*c+(s-t[2])/(t[3]-t[2])*d
            B1=(t[2]-s)/(t[2]-t[0])*A1+(s-t[0])/(t[2]-t[0])*A2;B2=(t[3]-s)/(t[3]-t[1])*A2+(s-t[1])/(t[3]-t[1])*A3;o.append((t[2]-s)/(t[2]-t[1])*B1+(s-t[1])/(t[2]-t[1])*B2)
    o.append(P[0] if closed else P[-1]); return o
def nib(x,y,k,an=math.radians(-38),A=5.1,B=2.05):
    return Polygon([(x+k*(A*math.cos(t)*math.cos(an)-B*math.sin(t)*math.sin(an)),y+k*(A*math.cos(t)*math.sin(an)+B*math.sin(t)*math.cos(an))) for t in np.linspace(0,2*math.pi,20,endpoint=False)])
def traco(P,closed=False,fino=(1,1)):
    L=cr(P,closed);N=len(L);S=[]
    for i,p in enumerate(L):
        u=i/(N-1);k=1
        if not closed:
            if fino[0]: k*=.30+.70*min(1,u/.22)**.7
            if fino[1]: k*=.30+.70*min(1,(1-u)/.22)**.7
        S.append(nib(p[0],p[1],k))
    return unary_union([unary_union([a,b]).convex_hull for a,b in zip(S,S[1:])])
circ=lambda x,y,r:traco([(x+r*math.cos(t),y+r*math.sin(t)) for t in np.linspace(0,2*math.pi,10,endpoint=False)],True)
def estrela(x,y,r):
    return Polygon([(x+(r if i%2==0 else r*.24)*math.sin(i*math.pi/4),y-(r if i%2==0 else r*.24)*math.cos(i*math.pi/4)) for i in range(8)])
def ponto(x,y,r=3.3): return Point(x,y).buffer(r,8)
mir=lambda P:[(100-x,y) for x,y in P]
h=[(50,93),(49.5,62),(45,34),(33,14),(17,15),(11,30),(19,42),(28,37)]
m=[[(7,20),(15,16),(20,28),(20,84)],[(20,38),(30,17),(39,24),(41,40),(41,84)]]
G={
 0x2648:[traco(h,fino=(0,1)),traco(mir(h),fino=(0,1)),estrela(50,12,11)],
 0x2649:[circ(50,66,23),traco([(13,8),(24,28),(50,42),(76,28),(87,8)]),estrela(50,66,10)],
 0x264A:[traco([(12,8),(30,17),(50,20),(70,17),(88,8)]),traco([(12,92),(30,83),(50,80),(70,83),(88,92)]),traco([(36,19),(36,81)],fino=(0,0)),traco([(64,19),(64,81)],fino=(0,0)),estrela(50,50,10)],
 0x264B:[circ(27,40,12),traco([(15,38),(24,19),(48,11),(72,15),(90,28)],fino=(0,1)),circ(73,62,12),traco([(85,64),(76,83),(52,91),(28,87),(10,74)],fino=(0,1)),estrela(50,51,9)],
 0x264C:[circ(27,62,13),traco([(39,58),(35,42),(32,26),(42,11),(58,9),(69,22),(66,42),(58,62),(57,80),(67,91),(80,88),(87,77)],fino=(0,1)),estrela(86,24,11)],
 0x264D:[*[traco(p,fino=(1,1)) for p in m],traco([(41,38),(51,17),(60,24),(62,40),(62,68),(68,84),(80,93)]),traco([(62,42),(73,29),(86,34),(86,52),(74,72),(48,93)],fino=(0,1)),estrela(89,14,10)],
 0x264E:[traco([(8,88),(92,88)]),traco([(8,68),(24,68),(36,67),(29,52),(28,38),(38,24),(50,20),(62,24),(72,38),(71,52),(64,67),(76,68),(92,68)]),estrela(50,46,10)],
 0x264F:[*[traco(p,fino=(1,1)) for p in m],traco([(41,38),(51,17),(60,24),(62,40),(62,72),(68,87),(80,88),(90,74)],fino=(1,0)),traco([(78,78),(91,70),(96,84)],fino=(1,1)),estrela(84,26,11)],
 0x2650:[traco([(11,91),(87,13)],fino=(1,0)),traco([(54,12),(72,14),(88,12),(86,28),(88,46)]),traco([(22,50),(36,64),(52,78)]),estrela(24,24,11)],
 0x2651:[traco([(6,20),(15,14),(22,26),(27,50),(29,72)]),traco([(28,56),(35,28),(46,14),(54,28),(54,52),(53,74),(43,90),(28,92)]),traco([(53,66),(62,50),(77,46),(87,58),(82,74),(68,78),(54,68)],fino=(0,0)),estrela(82,22,11)],
 0x2652:[traco([(6,45),(23,27),(35,43),(51,25),(63,43),(79,25),(94,38)]),traco([(6,77),(23,59),(35,75),(51,57),(63,75),(79,57),(94,70)]),estrela(50,6,8.5)],
 0x2653:[traco([(20,7),(35,26),(40,50),(35,74),(20,93)]),traco([(80,7),(65,26),(60,50),(65,74),(80,93)]),traco([(12,50),(88,50)]),estrela(50,20,9)],
}
fb=FontBuilder(1000,isTTF=False);names={c:'z%04X'%c for c in G};order=['.notdef','vs15']+list(names.values());fb.setupGlyphOrder(order);fb.setupCharacterMap(names)
cs={}
def pen(polys,w):
    p=T2CharStringPen(w,None)
    for g in polys:
        for r in [g.exterior]+list(g.interiors):
            c=list(r.coords)[:-1]; pts=[(round(70+x*8.6),round(800-y*8.6-40)) for x,y in c]; p.moveTo(pts[0]); [p.lineTo(q) for q in pts[1:]]; p.closePath()
    return p.getCharString()
from shapely.geometry.polygon import orient
for c,L in G.items():
    u=unary_union(L).buffer(.35).simplify(.10); u=list(u.geoms) if isinstance(u,MultiPolygon) else [u]; cs[names[c]]=pen([orient(g,-1) for g in u],1000)
cs['.notdef']=pen([],500);cs['vs15']=pen([],0)
fb.setupCFF('CeuSimbolos',{'FullName':'Ceu Simbolos'},cs,{});fb.setupHorizontalMetrics({k:((0 if k=='vs15' else 500 if k=='.notdef' else 1000),0) for k in order});fb.setupHorizontalHeader(ascent=850,descent=-200)
fb.setupNameTable({'familyName':'Ceu Simbolos','styleName':'Regular'});fb.setupOS2(sTypoAscender=850,sTypoDescender=-200,usWinAscent=900,usWinDescent=200)
from fontTools.ttLib.tables._c_m_a_p import cmap_format_14
t=cmap_format_14(14);t.platformID=0;t.platEncID=5;t.language=0;t.cmap={};t.uvsDict={0xFE0E:[(c,None) for c in G]};fb.font['cmap'].tables.append(t)
fb.setupPost();fb.font.flavor='woff2';fb.font.save('ceu-simbolos.woff2')
