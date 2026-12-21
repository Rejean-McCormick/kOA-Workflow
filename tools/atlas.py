"""Generate the 100 printable role cards, bilingual directory and employment references."""
import json
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit

ROOT = Path(__file__).resolve().parents[1]
rows = [json.loads(p.read_text(encoding="utf-8")) for p in sorted((ROOT / 'data/roles').glob('W*.json'))]
jobs = json.loads((ROOT / 'data/quebec-2024.json').read_text(encoding='utf-8'))
for font, weight in [('DM', '400Regular'), ('Bold', '700Bold')]:
    fm.registerFont(TTFont(font, str(ROOT / f'assets/DMSans_{weight}.ttf')))
W, H = 612, 842
c = Canvas(str(ROOT / 'kOA-Workflow-100.pdf'), pagesize=(W, H), invariant=1, pageCompression=1)
c.setAuthor('kOA-Workflow')
c.setTitle('kOA-Workflow | 100 roles, 100 workflows')
ink, green, lime, light, mute, white, paper = '#102F34', '#086754', '#D5F589', '#E8F4ED', '#405D60', '#FFFFFF', '#F6F8F4'
orange, warm, rule = '#91431A', '#FFF0DF', '#CADAD4'
def box(x,y,w,h,col,r=0):
    c.setFillColor(HexColor(col))
    c.roundRect(x,H-y-h,w,h,r,fill=1,stroke=0)
def txt(x,y,s,size=10,color=ink,bold=False,w=None,right=False):
    font = 'Bold' if bold else 'DM'
    if w:
        size = min(size, size*w/max(1,fm.stringWidth(s,font,size)))
    assert size >= 7.1, (c.getPageNumber(),size,s)
    assert x + (0 if right else fm.stringWidth(s,font,size)) < W-17, (s,x)
    c.setFillColor(HexColor(color))
    c.setFont(font,size)
    (c.drawRightString if right else c.drawString)(x,H-y,s)
def para(x,y,s,w,size=10,leading=12,col=ink,lines=2,bold=False):
    chunks = simpleSplit(s,'Bold' if bold else 'DM',size,w)
    assert len(chunks)<=lines,(c.getPageNumber(),chunks)
    for i,line in enumerate(chunks):
        txt(x,y+leading*i,line,size,col,bold)
def jump(key,x,y,w,h,external=False):
    rect = (x,H-y-h,x+w,H-y)
    if external: c.linkURL(key,rect,relative=0,thickness=0)
    else: c.linkRect('',key,rect,relative=0,thickness=0)
def mark(key,label,level=0):
    c.bookmarkPage(key)
    c.addOutlineEntry(label,key,level=level,closed=True)
def head(section,code):
    box(0,0,W,5,green)
    txt(34,30,'kOA-Workflow',13,ink,True)
    txt(145,30,section.upper(),9,green,True,335)
    txt(578,30,code,10,green,True,right=True)
    box(34,41,544,.75,rule)
def foot(back='index0'):
    box(34,804,544,.7,rule)
    for x,s,key in [(34,'Role index  /  Répertoire',back),(197,'12 trials','start'),(287,'Québec sources','sources0')]:
        txt(x,823,s,9,green,True)
        jump(key,x,806,132 if x==34 else 88,28)
    txt(578,823,f'1.1     /     {c.getPageNumber():03d}',9,mute,True,right=True)
    c.showPage()
mark('front','kOA-Workflow')
box(0,0,W,H,ink)
txt(40,51,'kOA-Workflow',18,lime,True)
txt(572,51,'FIELD ATLAS     /     1.1',10,white,True,right=True)
box(40,74,532,.8,'#48676A')
txt(36,173,'100 roles',65,white,True)
txt(36,242,'100 workflows',65,lime,True)
para(41,292,'Follow a decision from the first request to the evidence that closes the case. Then change one condition and see who can keep working.',485,16,22,white,3)
txt(42,423,'W031     /     CABINET MINISTER',10,lime,True)
txt(42,454,'Who can announce Saturday service?',20,white,True)
for i,(a,b) in enumerate([('Minister','Set scope'),('Analyst','Check dates'),('Web editor','Find pages'),('Analyst','Draft notices'),('Minister','Approve text'),('Web editor','Publish')]):
    x,y=[(40,524),(179,480),(179,568),(318,524),(457,524),(457,612)][i]
    c.setStrokeColor(HexColor('#A2CEBA'))
    c.setLineWidth(1.4)
    if i==0:
        for dy in [-44,44]:
            c.line(157,H-553,179,H-553-dy)
            c.line(296,H-553-dy,318,H-553)
        c.line(435,H-553,457,H-553)
        c.line(515,H-582,515,H-612)
    box(x,y,117,58,lime if i in (0,4) else '#22474B',7)
    txt(x+10,y+21,f'{i+1:02d}   {a}',9,ink if i in (0,4) else lime,True)
    txt(x+10,y+42,b,11,ink if i in (0,4) else white,True)
jump('W031',37,400,540,276)
for x,s,key in [(40,'12 trials','start'),(184,'Répertoire français','index0'),(428,'Sources','sources0')]:
    txt(x,749,s+'   →',13,lime,True)
    jump(key,x,724,145,40)
box(40,775,532,.8,'#48676A')
txt(40,804,'ENGLISH EXERCISES    /    INDEX FRANÇAIS    /    FICTIONAL CASES',9,white,True)
c.showPage()
mark('start','12 trials to run first')
head('Facilitator guide','START')
txt(34,83,'Twelve trials to run first',29,ink,True)
para(34,111,'Choose a role below. Run the case once, then add R1 just before the indicated step. Ask who must wait, who can continue and what proof still holds.',535,12,16,mute,2)
for i,r in enumerate(q for q in rows if q['starter']):
    y=154+28*i
    if not i%2: box(34,y,544,28,light)
    txt(42,y+18,r['id'],9,green,True)
    txt(87,y+18,r['role'],10,ink,True,185)
    txt(280,y+18,r['exception']['title'],10,mute,False,286)
    jump(r['id'],34,y,544,28)
for y,t,s in [(526,'Read the dependencies','D01 through D07 identify decisions. “After” lists every required input. Steps with the same input can proceed in parallel. A check calls for explicit confirmation. M codes identify reusable patterns.'),
              (609,'Test the handoff','Ask the next person to find the case without verbal help. Reopen an earlier decision. Verify that later work relying on it reopens and unrelated evidence remains available.'),
              (692,'Why this mix?','We included 16 everyday roles, 47 workplace roles and 37 roles involving public or professional trust. The selection balances reach and decision authority. It gives equal space to ten sectors.')]:
    txt(34,y,t,14,green,True)
    para(34,y+19,s,540,10.6,13,mute,3)
box(34,755,544,35,warm,5)
para(42,770,'Use fictional data. These design exercises need local review before operational use. Application names indicate proposed work areas. No live systems are connected.',524,9.5,11,orange)
foot()
for j in range(5):
    mark('index'+str(j),f'Répertoire   {j*20+1:03d} – {j*20+20:03d}')
    head('Répertoire des rôles et des missions',f'{j+1}  /  5')
    for block in range(2):
        start = 20*j+10*block
        y=57+373*block
        box(34,y,544,35,ink,5)
        txt(44,y+23,rows[start]['groupFr'],14,white,True,314)
        txt(564,y+22,rows[start]['group'],10,lime,True,193,True)
        for i,r in enumerate(rows[start:start+10]):
            a=y+37+i*32.5
            txt(38,a+19,r['id'],9,green,True)
            txt(82,a+13,r['roleFr'],10.6,ink,True,455)
            txt(82,a+26,r['missionFr'],9.4,mute,False,455)
            txt(574,a+19,str(8+start+i),9,green,True,right=True)
            box(34,a+32,544,.4,rule)
            jump(r['id'],34,a,544,32)
    foot()
for i,r in enumerate(rows):
    if i%10==0: mark('group'+str(i),r['group'])
    mark(r['id'],r['id']+'   '+r['role'],1)
    head(r['group'],r['id'])
    txt(34,75,r['role'],24,ink,True,375)
    txt(578,73,r['audience'].upper(),8.8,green,True,right=True)
    txt(34,98,r['title'],13,green,True)
    txt(34,115,r['missionFr'],10,mute,False,540)
    box(34,128,544,47,light,5)
    txt(44,146,'START',8.7,green,True)
    para(96,146,r['trigger'],470,10.4,13)
    span=386/len(r['steps'])
    for n,s in enumerate(r['steps']):
        a=184+n*span
        h=a+(span-53)/2
        txt(36,h+13,s['id'],12,green,True)
        txt(68,h+13,s['pattern'],8.8,mute,True)
        txt(36,h+29,'After '+', '.join(d[1:] for d in s['needs']) if s['needs'] else 'Entry',8.5,mute,False,78)
        if s['guard']: txt(36,h+43,'CHECK',8.3,orange,True)
        txt(124,h+12,s['actor'],10.2,ink,True,166)
        txt(577,h+12,s['place'],8.9,green,True,276,True)
        txt(124,h+28,s['action'],10.3,ink,False,452)
        txt(124,h+43,'Proof    '+s['proof'],9.4,mute,False,452)
        if n<len(r['steps'])-1: box(34,a+span,544,.6,rule)
    e=r['exception']
    box(34,578,544,104,warm,6)
    txt(44,596,'R1   /   BEFORE '+e['before']+'   /   '+e['pattern'],8.6,orange,True)
    txt(184,596,e['title'],10.8,orange,True,382)
    txt(44,615,e['actor']+'    /    '+e['place'],9.8,ink,True,523)
    for n,k in enumerate(['action','proof','recovery']):
        txt(44,633+17*n,['Hold','Proof','Resume'][n],9,orange,True)
        txt(99,633+17*n,e[k],9.6,ink,False,469)
    for n,k in enumerate(['finish','measure','boundary']):
        y=704+n*34
        txt(34,y,['FINISH','MEASURE','LIMITS'][n],8.9,green,True)
        para(110,y,r[k],465,9.9,12,ink)
    foot('index'+str(i//20))
for j in range(2):
    mark('sources'+str(j),f'Québec employment sources   {j+1}')
    head('Selection evidence',f'{j+1}  /  2')
    txt(34,80,'Employment in Québec, 2024',23,ink,True)
    para(34,104,'Each figure covers the entire occupational group. The role is one way to explore that work. Select a title to open the Québec profile online, or a W code to return to the exercise.',540,10.5,14,mute)
    box(34,140,544,25,ink)
    for x,t in [(41,'ROLE'),(87,'CNP'),(137,'OCCUPATIONAL GROUP'),(520,'PEOPLE')]:
        txt(x,156,t,8.6,white,True)
    for i,item in enumerate(jobs[j*22:j*22+22]):
        y=165+27*i
        if i%2==0: box(34,y,544,27,light)
        txt(41,y+17,item['id'],8.7,green,True)
        txt(87,y+17,item['code'],8.7,mute)
        title=item['label']
        para(137,y+(12 if fm.stringWidth(title,'DM',8.9)>365 else 17),title,365,8.9,10,green)
        txt(569,y+17,f"{item['people']:,}",9.3,ink,True,right=True)
        jump(item['id'],34,y,49,27)
        jump(item['source'],84,y,492,27,True)
    para(34,777,'Source  /  Gouvernement du Québec, occupational profiles. Coverage is selective. Do not sum the figures or use this list to rank the 100 roles by employment.',540,9.2,11,mute)
    foot()
c.save()
