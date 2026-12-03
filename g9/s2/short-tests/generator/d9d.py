from d9c import *
ADD={1:" It was the best holiday I have ever had, and I will tell all my friends about the village, the animals and my wonderful grandparents.",
2:" It was hard work, but I learned a lot about plants, patience and sharing, and I now understand why farmers love the early morning so much.",
3:" My mother says it was a good lesson for all of us, and I think she is right, because now I always watch my brother carefully.",
4:" Our coach says that we played with great courage, and next year we hope to reach the final and bring the cup home to our school.",
5:" It was a wonderful day, full of history and fun, and I learned that museums are not boring places but windows into the past."}
LM={k:(v[0],v[1]+ADD[k],v[2]) for k,v in LM.items()}
LM[2]=(LM[2][0],LM[2][1],LM[2][2][:5])
def rep(i,j,a,b):
    t,q,o=SR[i][j];SR[i][j]=(t.replace(a,b),q,o)
rep(1,0,"ATTENTION PASSENGERS. ","")
rep(2,0,"SPECIAL OFFER. ","OFFER. ");rep(2,1,"Hello Khalid, ","Khalid, ");rep(2,2,"NOTICE. ","");rep(2,4,"Dear parents, ","Parents, ")
rep(3,0,"DANGER. Deep water. ","Deep water. ");rep(3,1,"Hi Huda, ","Huda, ");rep(3,4,"Dear Ali, ","Ali, ")
rep(4,1,"Hi Nora, I'm at the shopping centre. ","Nora, I'm at the shopping centre. ");rep(4,1,"Come quickly before the best pairs are gone! ","Come before the best pairs are gone! ")
rep(4,0,"TRAIN TIMETABLE CHANGE. ","")
rep(5,0,"OPEN DAY at Al Noor Language Centre ","OPEN DAY at the Language Centre ");rep(5,4,"Dear Mr Hassan, ","Mr Hassan, ")
rep(4,1,"Meet me at the entrance. ","Meet me outside. ")
rep(5,0," if you register on the day"," if you join that day")
