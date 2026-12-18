import numpy as np, sys, os
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
def gaps(prof,n,lo,hi):
    # find n-1 cut positions: minima of smoothed profile near expected splits
    L=len(prof);sm=ndi.uniform_filter1d(prof,max(5,L//80));cuts=[]
    for k in range(1,n):
        e=lo+(hi-lo)*k/n;w=(hi-lo)/n*.35
        a,b=int(e-w),int(e+w);seg=sm[a:b]
        mn=seg.min();idx=np.where(seg<=mn+ (seg.max()-mn)*.05)[0]
        cuts.append(a+int(np.median(idx)))
    return cuts
def slice_sheet(path,outdir,ids,size=(960,720),q=82):
    im=Image.open(path).convert('RGB');W,H=im.size;a=np.asarray(im).astype(np.float32)
    bg=np.asarray(im.filter(ImageFilter.GaussianBlur(40))).astype(np.float32)
    lum=a.mean(2);sat=a.max(2)-a.min(2)
    paper_ref=np.percentile(lum,85)
    m=((paper_ref-lum)>22)|(sat>30)
    m=ndi.binary_opening(m,iterations=1)
    # ignore outer 2% (paper edges / shadows)
    e=int(min(W,H)*.02);m[:e]=0;m[-e:]=0;m[:,:e]=0;m[:,-e:]=0
    ys,xs=np.where(m);y0,y1=np.percentile(ys,[.2,99.8]);x0,x1=np.percentile(xs,[.2,99.8])
    rc=gaps(m.mean(1),4,y0,y1);cc=gaps(m.mean(0),4,x0,x1)
    rb=[int(y0)-10]+rc+[int(y1)+10];cb=[int(x0)-10]+cc+[int(x1)+10]
    flat=a.reshape(-1,3);paper=np.median(flat[lum.reshape(-1)>np.percentile(lum,70)],axis=0)
    report=[]
    for r in range(4):
        boxes=[]
        for c in range(4):
            Y0,Y1,X0,X1=max(0,rb[r]),min(H,rb[r+1]),max(0,cb[c]),min(W,cb[c+1])
            sub=m[Y0:Y1,X0:X1];lab,n=ndi.label(ndi.binary_dilation(sub,iterations=6))
            if n==0: boxes.append(None);continue
            sizes=ndi.sum(sub,lab,range(1,n+1));keep=[i+1 for i,s in enumerate(sizes) if s>sizes.max()*.02]
            km=np.isin(lab,keep)&sub;yy,xx=np.where(km)
            boxes.append((X0+xx.min(),Y0+yy.min(),X0+xx.max(),Y0+yy.max(),(X0,Y0,X1,Y1),km.sum()))
        ok=[b for b in boxes if b]
        bw=max(b[2]-b[0] for b in ok);bh=max(b[3]-b[1] for b in ok)
        w=max(bw,bh*4/3)*1.08;h=w*.75
        for c,b in enumerate(boxes):
            if not b: report.append((r,c,'EMPTY'));continue
            cx=(b[0]+b[2])/2;cy=(b[1]+b[3])/2;X0,Y0,X1,Y1=b[4]
            box=[int(cx-w/2),int(cy-h/2),int(cx+w/2),int(cy+h/2)]
            cr=Image.new('RGB',(box[2]-box[0],box[3]-box[1]),tuple(int(v) for v in paper))
            # paste only the cell region, feathered at cell boundary
            cell=im.crop((X0,Y0,X1,Y1));mk=Image.new('L',cell.size,0)
            inner=Image.new('L',(max(1,cell.size[0]-16),max(1,cell.size[1]-16)),255);mk.paste(inner,(8,8));mk=mk.filter(ImageFilter.GaussianBlur(6))
            cr.paste(cell,(X0-box[0],Y0-box[1]),mk)
            cr=cr.resize(size,Image.LANCZOS)
            cr.save(os.path.join(outdir,f'{ids[r]}-{c+1}.jpg'),quality=q)
            report.append((r,c,int(b[5])))
    return report
if __name__=='__main__':
    import json
    p,o=sys.argv[1],sys.argv[2];ids=sys.argv[3].split(',')
    os.makedirs(o,exist_ok=True);print(slice_sheet(p,o,ids))
