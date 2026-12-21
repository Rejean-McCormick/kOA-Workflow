"""Generate the English AI brief and the printable field reference."""
import json,sys
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1] if len(sys.argv)>1 else '.')
out.mkdir(parents=True,exist_ok=True)
def load(n):return json.loads((root/f'data/{n}.json').read_text())
patterns,principles,operations,groups=[load(n) for n in ('patterns','principles','operations','families')]
cases=load('cases')+[load('furniture')]
ch=[x.strip().split('\n') for x in (root/'docs/chapters.txt').read_text().strip().split('\n\n')]
assert len(ch)==10 and all(len(a)==7 for a in ch)
pdf=Canvas(str(out/'Workflow-Codex.pdf'),pagesize=(612,792),pageCompression=1)
pdf.setTitle('kOA Workflow Codex · Design the work before the screens')
pdf.setAuthor('kOA · Workflow Studio')
for k,n in [('R','400Regular'),('B','700Bold')]:
 pdfmetrics.registerFont(TTFont(k,str(root/f'assets/DMSans_{n}.ttf')))
ink='#11363D';body='#24444B';muted='#4E676B';green='#006B59';pale='#EAF5ED';lime='#DFF58D';white='#FFFFFF';line='#D9E5DF'
def rect(x,y,w,h,c,r=0):
 pdf.setFillColor(HexColor(c));pdf.roundRect(x,792-y-h,w,h,r,fill=1,stroke=0)
def tx(x,y,t,sz=11,f='R',c=body,right=False):
 pdf.setFillColor(HexColor(c));pdf.setFont(f,sz)
 (pdf.drawRightString if right else pdf.drawString)(x,792-y,t)
def box(x,y,t,w=516,sz=11,f='R',c=body,leading=15):
 for ln in simpleSplit(t,f,sz,w):
  assert pdfmetrics.stringWidth(ln,f,sz)<w+1,(num,ln)
  tx(x,y,ln,sz,f,c);y+=leading
 return y
def head(t,s,sub=''):
 global num
 num+=1
 pdf.bookmarkPage('page'+str(num))
 pdf.addOutlineEntry(s,'page'+str(num))
 rect(0,0,612,5,green)
 tx(44,39,'kOA    /    WORKFLOW CODEX',9,'B',green)
 tx(568,39,t.upper(),9,'B',muted,True)
 rect(44,52,524,1,line)
 fs=25
 while pdfmetrics.stringWidth(s,'B',fs)>524:fs-=.5
 tx(44,92,s,fs,'B',ink)
 if sub:box(44,115,sub,521,10,'R',muted,13)
def end():
 rect(44,747,524,.7,line);tx(44,766,'kOA     /     DESIGN REFERENCE                                      ENGLISH     •     1.0',8,'B',muted)
 tx(568,766,'%02d    /    52'%num,9,'B',green,True);pdf.showPage()
def badge(x,y,k,c=pale,fc=green):
 rect(x,y,38,19,c,5);tx(x+7,y+13,k,10,'B',fc)
def lr(x,y,t,s,width,sz=10):
 tx(x,y,t,9,'B',green)
 return box(x+78,y,s,width-78,sz,'R',body,sz+3)
num=1
pdf.bookmarkPage('page1');pdf.addOutlineEntry('Workflow Codex','page1')
rect(0,0,612,792,ink)
tx(44,68,'kOA',31,'B',white)
tx(566,65,'FIELD REFERENCE     /     ENGLISH EDITION     1.0',10,'B',lime,True)
tx(42,177,'Workflow',64,'B',white);tx(42,242,'Codex',64,'B',lime)
box(47,288,'How to organize work across roles, applications and interruptions',440,20,'R',white,26)
tx(47,392,'THE FURNITURE PILOT     /     WHAT CAN STILL MOVE?',10,'B',lime)
nodes=[(47,475,96,'D12','Hold item 17'),(192,420,112,'D13','Repair'),(192,523,112,'D14','Pack 23'),(348,420,98,'D15','Reinspect'),(477,475,93,'D16','Ship 24'),(348,585,98,'D10','Book dock')]
pdf.setStrokeColor(HexColor('#98CDBC'));pdf.setLineWidth(1.5)
for a,b in [(0,1),(0,2),(1,3),(2,4),(3,4),(5,4)]:
 x1,y1,w1,*_=nodes[a];x2,y2,w2,*_=nodes[b];x1+=w1;y1=792-y1-27;y2=792-y2-27
 pdf.bezier(x1,y1,x1+(x2-x1)*.5,y1,x2-(x2-x1)*.5,y2,x2,y2)
for i,(x,y,w,k,t) in enumerate(nodes):
 rect(x,y,w,54,lime if i==4 else '#20515A',8)
 tx(x+11,y+19,k,9,'B',ink if i==4 else lime)
 tx(x+11,y+40,t,11,'B',ink if i==4 else white)
tx(47,612,'D16 needs the booking, packing list',11,'R',white)
tx(47,629,'and signed release for table 17.',11,'R',white)
rect(44,675,524,1,'#4A6D71')
for x,n,t in [(45,40,'Principles'),(181,80,'Operations'),(324,60,'Patterns'),(462,14,'Workflows')]:
 tx(x,716,str(n),26,'B',lime);tx(x,738,t,12,'R',white)
pdf.showPage()
md=['# kOA Workflow Codex','English edition 1.0 · AI instructions and field reference','Use this guide with a resolved workflow plan. This is a design and rehearsal tool. Keep decisions about actual work with the authorized people.']
for chapter in ch:
 n,label,h=chapter[0].split(' | ');head(n+'    /    '+label,h)
 md+=['## '+n+' · '+h,chapter[1]]
 y=box(44,126,chapter[1],515,13,'R',green,18)
 assert y<192
 for i,part in enumerate(chapter[2:-1]):
  a,b=part.split(' | ')
  y=206+i*107
  tx(44,y,a,13.5,'B',ink)
  last=box(44,y+19,b,520,11.25,'R',body,15.3)
  assert last<y+100,(num,i,last-y)
  md+=['### '+a,b]
 a,b=chapter[-1].split(' | ')
 rect(44,635,524,97,pale,10)
 tx(58,657,a.upper(),9.7,'B',green)
 assert box(58,676,b,492,10.8,'R',ink,14.3)<740
 md+=['**'+a+'**  \n'+b]
 end()
head('Directory','Find a workflow','01–13 preserve Koali workshop IDs. 14 tests the same patterns on a new order.')
md+=['## Baselines','','| ID | Workshop | Steps | Roles |','| --- | --- | --- | --- |']
for i,c in enumerate(cases):
 y=157+i*29
 if i%2==0:rect(44,y-17,524,26,pale,4)
 tx(51,y,'%02d'%c['number'],10,'B',green)
 tx(80,y,c['title'],10.6,'B',ink)
 tx(557,y,f"{len(c['steps'])} steps    /    {len(c['roles'])} roles",9.4,'R',muted,True)
 md+=[f"| {c['id']} | {c['title']} | {len(c['steps'])} | {len(c['roles'])} |"]
tx(44,580,'Origins and further reading',14,'B',ink)
sources=[('Lean Enterprise Institute · 5S','https://www.lean.org/lexicon-terms/five-s/'),('Toyota · Production System','https://global.toyota/en/company/vision-and-philosophy/production-system/'),('ASQ · DMAIC','https://asq.org/quality-resources/dmaic'),('Koali Scenario Mosaic · cedb255','https://github.com/Rejean-McCormick/Koali-Scenario-Mosaic/tree/cedb255aa7d4f0361ccfd788705bf400f0b3c2cb')]
txt='Digital applications of 5S, pull, abnormality response and improvement cycles are original design proposals. Workshop narratives come from the English bundle in Koali-13-ateliers.html. The linked Mosaic revision supplies the original stage and task IDs.'
box(44,601,txt,522,10.2,'R',muted,13.5)
md+=['## Origins and further reading',txt]
for i,(t,url) in enumerate(sources):
 y=657+19*i
 tx(44,y,t+'   /   Open source',10,'B',green)
 pdf.linkURL(url,(44,792-y-3,320,792-y+10),relative=0,thickness=0)
 md+=['['+t+']('+url+')']
end()
md+=['## Design principles']
for j in range(0,40,4):
 head('Principles    /    P%02d – P%02d'%(j+1,j+4),'Design principles','Apply the rule. Test it with a real role. Record the result using comparable cases.')
 for i,p in enumerate(principles[j:j+4]):
  y=145+i*148
  badge(44,y,p['id']);tx(92,y+14,p['title'],13,'B',ink);tx(568,y+14,p['group'],9,'B',muted,True)
  md+=['### '+p['id']+' · '+p['title']+' / '+p['group']]
  h=y+37
  for k in ['rule','test','measure']:
   h=lr(44,h,k.title(),p[k],524,10.3)+4
   md+=['**'+k.title()+'**  \n'+p[k]]
  assert h<y+150,(num,p['id'],h-y)
  if i<3:rect(44,y+136,524,.6,line)
 end()
md+=['## Reusable patterns']
for j in range(0,60,3):
 head('Patterns    /    M%02d – M%02d'%(j+1,j+3),'Reusable patterns','Use the linked operations in order. Check the design against the listed principles.')
 for i,p in enumerate(patterns[j:j+3]):
  y=137+i*201
  badge(44,y,p['id'],ink,lime);tx(92,y+14,p['title'],13,'B',ink);tx(568,y+14,groups[p['family']-1],9,'B',muted,True)
  md+=['### '+p['id']+' · '+p['title']+' / '+groups[p['family']-1]]
  for x,fields in [(44,['entry','action','exit']),(316,['proof','recovery','layout'])]:
   h=y+35
   for k in fields:
    tx(x,h,k.upper(),8.5,'B',green)
    h=box(x,h+12,p[k],249,9.45,'R',body,11.55)+5
    md+=['**'+k.title()+'**  \n'+p[k]]
   assert h<y+181,(num,p['id'],h-y)
  a='Operations    '+'  →  '.join(p['operations'])
  b='Principles    '+'   /   '.join(p['principles'])
  tx(44,y+178,a,9.4,'B',green);tx(316,y+178,b,9.4,'B',green)
  md+=[a+'  \n'+b]
  if i<2:rect(44,y+189,524,.6,line)
 end()
md+=['## Operations']
for j in range(0,80,8):
 head('Operations    /    O%02d – O%02d'%(j+1,j+8),'Operations','Read each row from the incoming work to the expected output. Test the last line.')
 for i,p in enumerate(operations[j:j+8]):
  y=133+i*76
  badge(44,y,p['id']);tx(92,y+14,p['title'],12,'B',ink)
  md+=['### '+p['id']+' · '+p['title']]
  h=max(box(44,y+31,'In   /   '+p['input'],245,9.45,'R',body,11),box(307,y+31,'Out   /   '+p['output'],260,9.45,'R',body,11))
  h=box(44,h+2,'Check   /   '+p['check'],523,9.45,'R',green,11)
  assert h<y+76,(p['id'],h-y)
  if i<7:rect(44,y+69,524,.6,line)
  md+=[k.title()+' · '+p[k] for k in ('input','output','check')]
 end()
assert num==52
pdf.save()
(out/'Workflow-Codex.md').write_text('\n\n'.join(md).replace('|\n\n|','|\n|')+'\n',encoding='utf-8')
print('Codex pages',num)
