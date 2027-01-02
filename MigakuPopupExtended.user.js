// ==UserScript==
// @name         MigakuPopupExtended
// @namespace    http://tampermonkey.net/
// @version      0.15.0
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.meta.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js
// @author       sguadalupe
// @description  Kanji and AI shortcuts, Academy cards and notes, plus Japanese SRS verb forms, kanji and live word tracking on desktop and mobile.
// @license      GPL-3.0
// @icon         data:image/x-icon;base64,AAABAAMAMDAAAAEAIACoJQAANgAAACAgAAABACAAqBAAAN4lAAAQEAAAAQAgAGgEAACGNgAAKAAAADAAAABgAAAAAQAgAAAAAAAAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAVoAABNaAAA2WgAAXloAAIBZAACXWQAAo1kAAKNZAACWWgAAfloAAFxaAAA0WgAAEloAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABBaAABHWQAAkFgAAMhXAADqWQAA+VwEBP5gCgr/Yw4O/2MODv9gCgr/XAMD/lkAAPlXAADpWAAAx1kAAItaAABDWgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAATWgAAY1gAAMJYAAD1YAkJ/3ctLf+WXV3/tIqL/8mrrP/Wv8D/28fI/9vHyP/Wv8D/yKqr/7OJiv+VW1z/dior/18ICf9YAAD0WQAAvloAAF1aAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAABVoAAExZAADBWQEB+mwcHP+cZmf+0LW4//Dm6f/9+/3////////////////////////////////////////////9+vz/7+Xo/86ytP+aYmP/axoa/1gAAPlZAAC8WgAAR1oAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAVWgAAi1gAAPBnFBT/o3Bx/uPS1f78+vz+//7///78///++////fv///37///9+////fv///37///9+////fv///37///++////vz////+///8+fz/4M7S/59qbP9lEhL/WAAA7loAAIVaAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACZaAAC1XAMD/YRBQf/VvcD+/Pn8///8///9+v///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f////z///v3+//St7z/gTw9/1sCAvxaAACuWgAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAALVkAAMdXAAD/fDU1/+vf4v///P///fj///z4///8+P///Pj///z4///8+P///Pj///34///9+P///Pj///z4///8+P///Pj///z4///9+P///Pj///z4///8+P///Pj///34/////P//59bc/3csLf9XAAD/WQAAv1oAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAkWQAAxWALC/9rGxv/Yw8P/8morf/++f///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///++f//wp6j/2ELDP9uFB//YAcL/1kAAL5aAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABNZAACwXQcG/66Agv/Unr3/Zw0W/4E8Pv/y5u///Pb///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///89f//+/X///v1///79f//+/X///z2///u4On/ejIz/2wTHf/ag8X/qlJ7/1wDBP9ZAACnWgAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwAAAloAAIJZAAD9nGhn//nY9f/+r/7/m0Nl/18JCf/Tt7///ff///v0///79P//+/P///v0///79P//+/P///vz///78///+/T///v0///79P//+/T///v0///79P//+/P///v0///78///+/T///33///LrLP/XAUF/6RNc///rP//9qLy/5c/X/9ZAAD7WgAAeFkAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAQlgAAOt/Ozr/7dfk//+4////rP//w22i/1oAAf+4jpX//fb///ry///68v//+vL///ry///78v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///32//+vgYf/XAED/8x2sP//rf///6z//+qV3/96IjL/WAAA5loAADoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAANWQAAtGMQEP/PtLb//87///+p////rf//0Hq2/1wBA/+ufob//PX///rx///68f//+vH///rx///68f//+vH///rx///78v//+/P///vz///78v//+vH///rx///68f//+vH///rx///68f//+vH///zz//+lcXj/XgMG/9iCwv//rP///6r///+s///KdK3/YQgM/1kAAKxaAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABTWAAA9ppkY//85Pr//6////+q////rf//w22i/1sAAf+3jJb//PP///nv///57///+e////nv///57///+/L///ju/P/s3Or/4szZ/+LM2f/t3Ov/+e78//vy///57///+e////nv///57///+e////zz//+vgIj/WwEC/8t1r///rf///6r///+q///6pvf/kztZ/1gAAPNaAABLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAlZAACxZhQU/9vFx///y////6n///+q///+qf3/mkNk/18KCf/StMH/+/H///nu///57v//+e7///rv///36/r/0rPA/5hdZP90Jyr/ZxMV/2cTFf91KCv/mmBn/9S3xP/47Pv/+u////nu///57v//+e7///vx///KqLT/XAUF/6NLcP//q////6r///+q////rP//1X++/2MKD/9ZAACoWgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAADZXAADskFVU//vp+f//sv///6r///+t///XgsL/Zg0U/4E7P//v3/D/+e3///js///47P//+e7///Dg8P+mcXr/Yw4P/14ICf96MDT/kFBX/49QVv95LjL/XgcI/2QQEf+pdn//8eHx//nu///47P//+O3///nu///r2er/eTA0/2sSG//eicz//63///+q////qv//+aT2/4oyS/9XAADnWgAALgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHlcBAT/xKWk///e////rP///6z//+CKzv98JDb/YAwN/8ahrv/67v//+Ov///jr///47P//8uL0/5xja/9aAwT/fzc8/8qmtf/u3fD/9+n9//bp/f/u3O7/yKOx/3wzOP9aAwP/oGhw//Tk9//47P//+Ov///jr///57f//vpWh/10ICP+CKj//5I7V//+s////rP///67//75om/9bAQL/WgAAbwAAAAAAAAAAAAAAAAAAAAAAAAAAWgAACFkAALVoFhb/1r6///Cz5//gidD/s1uJ/28WIf9eCQn/rXuH//Xn+v/46v//9+r///fq///46///tomV/1sFBf+JRk3/59Hj//rt///46///9+r///fq///46///+u3//+TN3/+FQEb/XQYH/7uQnf/46///9+r///fp///46v//9OT4/6Vvef9cBgb/cxon/7dgkP/ijNL/8Jvo/9J7uf9lCxH/WQAArFoAAAQAAAAAAAAAAAAAAAAAAAAAWgAAHloAAN1bAwP/axob/3AYIf9kCQ//WgEB/3EjJv+6j53/9OT4//fp///36P//9+j///jp///w3fP/fjg9/28hJP/exNb/+ev///fo///36P//9+j///fo///36P//9+j///ns///avtD/bBse/4I9Q//x4Pb/9+n///fo///36P//+On///Lh9v+1hpT/bh8i/1oBAf9lChD/cBUi/2oQGv9bAgP/WgAA1loAABgAAAAAAAAAAAAAAAAAAAAAWgAAOlkAAPJ5MDD/i0tN/oQ/Rf+TVV7/toiW/+PK3//36P7/9+f///bn///25///9+j///Tk+//04/r/yaO0/8+svv/36P//9uf///bn///25///9uf///bn///25///9uf///bn///25/7/zKi5/8qmt//04/r/9OT7//fo///25///9uf///fn///36P7/4Mbb/7SFk/+SUlv/hT9G/4pIT/91KS3/WQAA7VoAADIAAAAAAAAAAAAAAAAAAAAAWgAAVFgAAPyugYH/+/b+/vLg+P715f3/+On///fo///25v//9ub///bm///36P//3cLW/5FRWv+eZG7/69bq//nq///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+er//+nS5v+aXmj/lFVe/+HH3P/36P//9ub///bm///25v//9+j///jp///15f3/8uD4//Tj/P+fZXD/WAAA+VoAAEoAAAAAAAAAAAAAAAAAAAAAWgAAZVkAAP9zJyb/2L7H//jp///25v//9ub///bm///25v//9ub///bn///z4vr/klRd/1YAAP9ZAQH/rHmG//fo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//9+f//6ZwfP9YAAD/VgAA/5ldZ//05Pz/9ub///bm///25v//9ub///bm///25v//+On//8ehsv9pFhj/WQAA/VoAAFwAAAAAAAAAAAAAAAAAAAAAWgAAbVoAAP9YAAD/eC4z/9zA1P/46f//9ub///bm///25v//9ub///fo///hyN3/axwf/1kAAP9YAAD/gDk//+/c9P/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///7Njv/3kwNf9XAAD/WQAA/3AiJv/lzuT/9+j///bm///25v//9ub///bm///46f//0a/B/24fIv9ZAAD/WgAA/1oAAGIAAAAAAAAAAAAAAAAAAAAAWgAAbF0EAP+DOAD/XwoA/4E6Qf/jyt//+On///bm///25v//9ub///jp///kzd3/fjg5/1oAAP9YAAD/cyUp/+nS6f/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///69fs/5heYf9lERH/WQAA/2cUFv/cwNT/+Oj///bm///25v//9ub///jp///avND/dSkt/2UIDP+KITD/XAEC/1oAAGEAAAAAAAAAAAAAAAAAAAAAWgAAYVsBAP+8hgD/q2kH/1oBA/+LSVD/6dPp//fo///25v//9ub///jr/////v//4dHR/2wcHP9XAAD/eS80/+zY7//35///9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/P+//38/P+sf3//WAAA/2saHf/hx93/9+j///bm///25v//+On//+HH3P99Njv/XgMF/7tCYP+5QV//WQAA/FoAAFcAAAAAAAAAAAAAAAAAAAAAWgAATFgAAPmyeQD/+b4o/5wvPv9ZAQL/llhi/+7a8P/35///9ub///jq/////P//1r/A/2UTE/9WAAD/mV5o//Xl/v/25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/L///bx8v+cZmb/VQAA/4ZCSf/w3fX/9+f///bm///46P//59Dm/4dDS/9bAQL/rDhS//1wo/+qN1D/WAAA9loAAEMAAAAAAAAAAAAAAAAAAAAAWgAAMVcAAO2ZWAD//8wf//JxjP+RJTf/WgMD/6FpdP/y4Pb/9+f///bm///56///y6i4/28fI/96LzT/2rzQ//jo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+On//9/G2P97MTb/cSIm/8youv/46P//9ub///fo///t2O7/klJb/1oBAv+gMEb/+Gye//5wo/+TJzn/VwAA51oAACkAAAAAAAAAAAAAAAAAAAAAWwAAFlcAANJ+MgD/9csN//+Hh/7sY5T/hh4s/1wGB/+seYb/9OT6//fn///25v//9eX9/+LJ3v/mz+T/9+f///bm///25v//9ub///bm///25v//9+f///bn///25v//9ub///bm///25v//9ub///bm/v/lzeP/48rf//bm/f/25v//9+f///De9P+cYm3/WQID/5UoO//0aZr//3Gm//JomP95FR//WAAAyloAABEAAAAAAAAAAAAAAAAAAAAAWwAAA1kAAKRmEQD/3rQB//+eZf7/cKn/5V+L/3wXIv9fCwz/t4qY//bm/f/25///9ub///fo///36P//9ub///bm///25v//9ub///bm///36P//8d/2//Ph+P/35///9ub///bm///25v//9ub///bm///36P//9+j///bm///35///9OL5/6hzf/9bBQX/iiAw/+9llf//cab//3Km/9lXf/9jBgn/WQAAmlwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAGJZAAD9tH0A//+8Of7/cqL//3Gm/91Zg/9zERn/YxET/8KZqf/35///9ub///bl///25f//9uX///bl///25f//9uX///jo///iyN7/kE9X/5ldZ//q0+r/+Oj///bl///25f//9uX///bm///25v//9ub///fm///25f3/s4OR/14JCv9/Gib/6GGO//9xpv//cKT//3Gm/605U/9ZAAD7WgAAWgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACRYAADegTYA//TGEv//g4r//2+m//9xpv/TU3n/awwS/2kZHP/Morn/+d////fd///33f//993///fd///33f//+d///+C+2f+BOkH/WAAA/1kBAv+QTln/6cnn//nf///33f//993///fd///33f//993///je//+/j6P/YQ4Q/3YTHf/gXIb//3Gm//9wpP//caX/8WeX/3sXIv9YAADYWgAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAJZAACUXwcA/8mXAP//qlX//2+l//9wpP//caX/yUxv/2UIDP9wICf/16TI//rS///40P//+ND///jQ///60v//36/V/38zPv9cAwT/ojFH/5YpPP9ZAQL/i0JP/+e64v/60v//+ND///nQ///50P//+tL//8qUtP9nFRj/bg4U/9dVff//cqb//3Ck//9wpP//cqb/wUZn/10CA/9aAACLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAA2WAAA6YQ6AP/zwBr//4CP/v9vpv//cKT//nCk/75EZP9gBQf/eSg0/+Cl1v/8xf//+sP///zF///cn87/eio1/1wDBP+sOFL/+m6g//Rpmv+cLUL/WgIC/4g7S//mrN///MX///rD///8xf//1ZfD/24bIv9nCQ7/zU5z//9xpv//cKT//3Ck//9xpf/xZ5f/fxkl/1gAAOVaAAAxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAAADWgAAmVwDAP+2fgD//65L//9xo///cKT//3Cl//xvo/+zPFj/XAME/4MxQ//pouH//7r//9qSyv94JDH/XgQG/7A6Vf/6baD//3Gl//9xpf/2a5z/ojFH/1oCAv+DMEL/5J3Z//+6///el9H/diIv/2EGCP/CR2f//3Gl//9wpP//cKT//3Ck//9wpf+wO1b/WwEB/1oAAI9bAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAklkAAP9sGgD/2qYM//+Sd///bqb//3Ck//9xpf/6baD/pjRM/1oBAv+POlX/y3ex/3QdK/9fBQf/tj9c//xvov//cKX//3Ck//9wpP//caX/92ud/6YzS/9cAgP/gis//857t/+BKj7/XQMF/7c/XP/9cKP//3Ck//9wpP//cKT//3Km/9VUe/9oCw//WQAA/1oAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABbAAAPWgAAyFoAAP9YAAD/gDUA/+mtIv//gY7//2+m//9wpP//caX/9muc/5ssQP9bAwT/YAgM/2MHCv+6QV///G+i//9xpf//cKT//3Ck//9wpP//cKT//3Gl//ltn/+sN1H/XgQG/2EIDf9cAwX/qzdQ//tuof//cKX//3Ck//9wpP//cqb/5mCM/3sXIf9eAwX/YAQG/1oAAMBbAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAqWgAA6FoAAP9aAAD/WQAA/4xFAP/upjT//3yX//9vpv//cKT//3Gl//Fnl/+RJTb/aQoP/8FGZ//+cqb//3Kn//9yp///cab//3Ck//9wpP//cKT//3Ck//9xpf/6baD/rzpV/2YIDP+gMEb/+Gye//9xpf//cKT//3Ck//9ypv/rY5D/hx8t/1wDBP+kLkn/gxgo/1gAAOJaAAAjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABGWgAA91gAAP9ZAAD/WgAA/1kBAP+KQgH/6Jk7//98l///b6b//3Ck//9xpf/yaJj/5F2J/+lhj//LTXD/vEJh/8hKbf/oYI3//nCk//9xpf//cKT//3Ck//9wpP//caX/+26h/+Fch//2a5z//3Gl//9wpP//cKT//3Km/+Vfi/+GHiz/WwID/6QySv/rXI//mCQ8/1gAAPRaAAA9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABeWwIA/nwvAP9nEQL/WAAA/1kAAP9ZAAD/fTAB/9WFM//+f43//2+m//9wpP/5bJ//uUBe/3IQFv9cAQH/WgEB/1sAAP9uDRL/rzlU//Vpmv//cKT//3Ck//9vpP//b6T//3Ck//9xpf//cKT//3Ck//9wpf/9b6P/0lF3/3gVHv9cAwT/pjNL//drnf/zYZb/pStJ/1kAAPxaAABUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABrXAMA/8WPA//Xdkv/iyAz/2AEBv9XAAD/VwAA/2gVAP+uWyD/63Vw//Zol/+qNE//XAME/2YTKf+EPYL/kE2m/4ZAif9pFzL/WgEC/54tQ//yY5b/9mab//Zmmv/2Zpr/9maa//Zmmv/3Z5v/+Gec/+Zci/+oNE7/ZQgM/2QIDP+1Plr/+W2f//9wpP/yYJX/rC9Q/1oAAP9aAABhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABuXAMA/8mRCP//j4H/92qf/85Oc/+UJzn/agsQ/1kBAf9YAwD/eyYL/6A7Mf9kBwn/axo4/6Bk1v+uef//rnn//655//+jaeH/cSJJ/18DBP+8PGD/6leN/+hWi//pV4z/6leN/+hWi//YTnz/rzVT/3YSHP9aAQL/fRgj/9FRdv/9cKT//3Gl//5vo//yYJb/rS9R/1oAAP9aAABkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABkWwIA/8OGDf//iIf//2+m//9ypv/7bqH/4VuH/7Y8W/+OITT/aQkQ/1kAAP9cBAn/lFOw/7F9//+td///rXf//613//+uef//mlvC/10HD/+JGi3/2EZ6/9ZFeP/LP27/tjRZ/5QhOP9vDBT/WwEC/1kBAP+fL0b/72WV//9xpv//cKT//3Ck//5vo//yYJb/qS1M/1oAAP1aAABbAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABQWQAA+7RwD///hYr//2+m//9wpP//cKT//m6j//Zlmv/rWo//zENv/3ENFf9iDB7/tYfg/+na///Jpv//rXf//613//+teP//p2/s/2kWL/9mBQr/hhcq/3oRH/9qCA//XQID/1gAAP9ZAAD/WQAA/2YQAf/fg03//3eg//9vpv//cKT//3Ck//5vo//xYJX/nSdB/1gAAPdaAABGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAzVwAA7ppND///gor//2+m//9wpP//caX//m6j//Vlmf/cUYD/pS1J/2UGCf9hCxz/vpXc///////17v//uo3//6x2//+teP//pm3o/2gUK/9ZAAD7WAAA7FgAANpZAAC5WgAAhloAAKdaAAD4WQAA/2UPAP/YqQT//7hA//+Akv//cKb//3Cl//5vpP/vX5P/ihwv/1gAAOhaAAArAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAUWAAAz3kjDP/wcYT//3Cm//xuof/yZ5f/11R8/6YxS/9zEBn/WgEB/FkAAO9bAQX+mFud//Lp////////yaX//6x1//+vef//lFOx/10FCv9aAACmWgAALloAABpaAAAIAAAAAFsAAAtaAABmWgAA11oAAP52JwD/rnIA/9uXI//zgXP//XCg//9wpf/gVoT/cA0W/1gAAMhaAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAil0CAv+IIC3/nC1C/40jM/93FB3/YwYJ/1kAAPpYAADTWgAAeVoAAExZAADgZhEm/6t5vP/bw/z/u47//6x2/f+bXsn/ahgz/1kAAOxaAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAIloAAIBYAADXWQEA+2QPAP95JAn/jycv/5wtQv+DGyn/WwEB/1oAAIIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAG1oAAKBYAADoVwAA7FcAAOFYAADIWQAAmVoAAFhaAAAaWgAAAQAAAABaAABjWQAA72AJFv93Klr/gzp+/3ktYP9jDRv/WQAA9FoAAHVbAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFwAAAFbAAAdWgAAWlkAAJxYAADJVwAA4lcAAO1YAADnWgAAmloAABcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAhaAAAoWgAAL1oAACFaAAAPWwAAAgAAAAAAAAAAAAAAAAAAAABaAAADWgAATlkAALtZAADqWQAA9FkAAOxZAADDWgAAWloAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAAJaAAAPWgAAIloAAC9aAAAnWwAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAA9aAAA2WgAAS1oAADpaAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//+D///wAA//+AAf//AAD//gAAf/8AAP/4AAAf/wAA/+AAAAf/AAD/wAAAA/8AAP+AAAAB/wAA/wAAAAD/AAD+AAAAAH8AAPwAAAAAfwAA/AAAAAA/AAD4AAAAAB8AAPgAAAAAHwAA8AAAAAAPAADwAAAAAA8AAPAAAAAADwAA4AAAAAAHAADgAAAAAAcAAOAAAAAABwAA4AAAAAAHAADgAAAAAAcAAOAAAAAABwAA4AAAAAAHAADgAAAAAAcAAOAAAAAABwAA4AAAAAAHAADgAAAAAAcAAOAAAAAABwAA8AAAAAAPAADwAAAAAA8AAPAAAAAADwAA+AAAAAAfAAD4AAAAAB8AAPgAAAAAHwAA+AAAAAAfAAD4AAAAAB8AAPgAAAAAHwAA+AAAAAAfAAD4AAAAAB8AAPgAAAAAHwAA+AAAAAAfAAD4AAAAAB8AAPgAAAAAHwAA+AAAPwAfAAD4AwB/gB8AAPwPgP/wPwAA///B////AAD///////8AACgAAAAgAAAAQAAAAAEAIAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAABFYAACRUAABcVQAAkVYAALRYAADEWAAAxFYAALNUAACPVAAAWlcAACNbAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwAABVYAADtWAACYYgwM3HkwMPiUWVr/qXp7/7SKi/+ziov/qXl6/5NYWf94Ly/4YQwM2lYAAJVWAAA4WwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAAB9XAACSaBYW7ZlhY//Rtrn/8ejr//36/f///////////////////////fr9//Dn6v/PtLf/mF5g/2cUFetWAACOWAAAHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAA7XgYGyYpKSv/XwMP//Pj7///9///++////fr///36///9+v///fr///36///9+v///vv////9///79/v/1bzB/4hGSP9dBQXGWQAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWQAAQ1gAANxvIiL/5NPX///8///9+P///Pf///z3///89////Pf///z3///89////Pf///z3///89////Pf///34/////f//4MzR/2wdHv9ZAADZWAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAADFfCgnXomZv/4AvPP+vgof//ff///z1///89f///PX///z1///89f///PX///v1///89f///PX///z1///89f///PX///z2//+qe37/hCtB/6FJbv9eBQfTWAAALQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAARWQAAtZxjZv/7xfn/vWaZ/4A6Pf/y5vL/+/T///vz///78///+/P///vz///78///+/P///vz///78///+/P///vz///79P//8OPu/300OP/DbKP/+qb3/5hAYf9YAACwWQAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFYAAG56NDP868Pg//+x///XgMD/dykv/+nX5P/78///+vH///rx///68v///PT///31///99f///PT///ry///68f//+vH///vz///l0t7/diYs/9yGyP//rv//6ZTd/3cfLvpWAABoAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAbXgcH0cCYnv//wP///6z//8pzrf96MDT/7d3r//rw///57///+/H///Xo9//XvMn/vZWe/72Vn//Yvcr/9en3//vx///57///+vD//+rY5/94KzH/z3m1//+t////rP//vGWX/1wDBc1YAAAYAAAAAAAAAAAAAAAAAAAAAFUAAGF9ODb88s7r//+u///6pvf/kztZ/5lgZv/47P7/+e3///rv///iy9r/klRa/3MlKP+AOT7/gDk+/3MlKP+UV13/483c//rv///57f//9+r8/5NXXf+YQGH/+6j5//+s///wm+f/eiEx+1UAAFoAAAAAAAAAAAAAAABZAAAEWAAAqap7fP//yv//8Jno/6hPeP91Jiz/27/P//nt///57P//5c/h/4E7QP+MS1H/2b3O//Hh9f/x4fT/2LvL/4pHTv+DPUL/59Lk//ns///57f//1rnI/3MiKP+sVH//8pzr//+r//+mT3b/VwAAo1kAAAMAAAAAAAAAAFoAABpaAADYfzg6/5RCWv97IjP/fTM5/8+tvf/46v//9+n///ru//+te4b/hkFH/+vX6v/57P//9+n///fp///57P//6dTn/4M9Q/+xgIz/++7///fp///46v//yqe2/3swNv98JDT/lTta/30kN/9aAADTWgAAFgAAAAAAAAAAVgAAM2cVFe+kcXT/qHR//8CXp//o0uj/+On///fn///y4ff/2r3R/9W2yf/iyNz/+Oj///bn///25///9uf///bn///46P//4Mba/9W1yP/bvtL/8+L5//fn///46f//59Dm/76VpP+nc3//oGhy/2UQEuxXAAAuAAAAAAAAAABYAABHYw4O+Minrf/67f//+er///fn///25v//+On//72Sov9lEBL/p3F8//fn/v/25v//9ub///bm///25v//9ub///bm///25v3/omp1/2YRE//BmKj/+On///bm///36P//+er///nr//+7j57/YAkK9lgAAEEAAAAAAAAAAFkAAE5dBAD7cCEf/86svv/46f//9ub///bm///15P3/kVJa/1UAAP92KzD/69Xs//fn///25v//9ub///bm///25v//9+f//+rU6/94LTH/VQAA/5JTXP/15f3/9ub///bm///46P//xZ+v/20XG/9eAgP5WQAASAAAAAAAAAAAVAAASXUlAPmeWQH/dyks/9e5zP/46f//9ub///nv///Os7T/ZBAQ/3IlKf/p0+r/9+f///bm///25v//9ub///bm///25v//9un6/8yxsf9mExL/jUxV//Xk/P/25v//+On//8+tv/9zICX/pjNL/3QSGvdUAABDAAAAAAAAAABUAAA2cB8A8eOoHP+fNTn/fDI4/9/F2f/46P//+u///9vEyv9lERH/lVdg//Tj+//25v//9ub///bm///25v//9ub///bm///67///1Lq+/2cVFf+ygpD/+On///jp///Yus3/dygt/6o1Tv/jXon/bQ0T7lQAADEAAAAAAAAAAFYAAB1iDADc1ZwS//Z8gv+SJDj/hD9G/+bP5P/46f//69bt/8GYqP/jyuD/9+f///bm///25v//+Oj///fo///25v//9ub///fn///hx93/wZip/+3Z8P/46v//4Mba/30zOf+dLEH/+m2g/9FSd/9gBAbXVgAAGAAAAAAAAAAAWQAABlgAALCwcwP//5lw/+5jl/+IHi3/jk5W/+zX7P/46f//+Or///fo///25v//9ub///fo///fw9j/4sjd//jo///25v//9ub///fo///56v//+On//+fP5f+FQEf/kSQ2//Npmf//cqf/rDhS/1gAAKpZAAAEAAAAAAAAAAAAAAAAVQAAaoI4AP71qT///3Ol/+dgjf9/GSX/mFxn//HX8//44P//99////ff///54v//0KrB/3QmKv96LzX/2LbN//ni///33///99////jh///t0e3/j05X/4ceLP/uZZT//3Km//Nomf9+GSX9VQAAZAAAAAAAAAAAAAAAAAAAAABXAAAiYAoA2ciLEf//h4f//3Co/99bhf94Fh//pGN5//bJ+P/6zv//+s///86Yuv90ISj/pDFI/5wrQP94Jy//1qLI//vP///6zv//88b0/5pWaf9/GST/52CM//9xpv//cqf/xEhq/18DBdZYAAAeAAAAAAAAAAAAAAAAAAAAAAAAAABWAACBgTcA//GgRP//c6L//3Gm/9ZUe/9zFBz/smiM//q5/P/LhbX/cxsk/6w3Uf/6bqH/92yd/6MwR/92ISz/1I/B//m3+v+nXHv/eBUf/95ahP//cab//3Gl/+9mlf9+GST/VgAAewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHJaAgD/qGQJ//yRcP//b6b//3Gm/8tNcP9zFR//m0Zo/3MYJP+yO1b/+26h//9xpf//caX/+Gye/6czTP93HSv/mUVl/3QUHv/VU3r//3Gm//9xpf/7bqH/ozJJ/1oAAf9aAABrAAAAAAAAAAAAAAAAAAAAAAAAAABbAAACWgAAplkAAP9hCwD/unEa//2FhP//cKf//3Gl/8FGZv9wDhX/ukFf//xwo///cqf//3Gm//9wpP//caX/+m2g/6w4Uf9xDxb/y01w//9xpv//caX//XCj/7U+Wv90EBn/gRgm/1kAAKBbAAABAAAAAAAAAAAAAAAAAAAAAFkAAA1bAQDHXgYA/1cAAP9iDgD/tWQi//mAhP//caf//W+k/91Zgv+7Ql//oC5D/6w3T//fWoT//nCk//9wpP//caX/+m6g/+tjkP/9cKT//3Km//hsnv+wOlX/chEY/8lJbv+zNlf/WgAAwVkAAAsAAAAAAAAAAAAAAAAAAAAAVwAAFmEKANavZxL/jykt/18EB/9bBwD/l0IZ/+Nubf/oYIr/iyEx/2sYNP97Mmz/cyVQ/3ASHv/HSWz/+Wme//honf/5aZ3/+2qf//lpnf/fWIP/kyc5/3cUHf/PUHX//G2i/7w7YP9dAgPRWAAAEwAAAAAAAAAAAAAAAAAAAABWAAAXYQsA2NSJLf/6cpn/z091/5cpPf9uDRT/dBoM/34dGP9vH0T/omji/654//+sdfr/hUCK/3YTIP/ZTHz/5lOJ/99Qgv/LRW//nytE/3AOF/+RJTj/412J//9ypv/9bKH/vTth/14CA9NXAAAUAAAAAAAAAAAAAAAAAAAAAFcAABBdBwDMynUz//92ov//cqf/+22h/+NYiP+zNlj/ZQYM/5Zam//Ss///s4H//614//+ka+L/aRMo/48cMv+SHjb/exIg/mQGCv5WAAD/gioU//Z5h///cKj//3Cl//1sof+1N1n/WwABxlgAAA0AAAAAAAAAAAAAAAAAAAAAWgAABFgAAK2xUzP//3ek//9ypv/5a57/2FF9/5snP/9gAgb/nGOV//v4///Qsv//rXf//6No3v9lDyH5WAAAwFcAAJdWAABpWQAAkVgAAPB8LgD/4Z4l//uHfP//c6X//W2j/6IsR/9XAACnWQAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAVwAAb3gZGP61P1n/qjZQ/4shMf9qChDvWQABrFgAAJ5uHjb8x6bT/8uo/f+ob/H/gTh4/1sBA8VZAAAXAAAAAAAAAABaAAAFWgAASFsBALJsGQDwjTwO/6s/Rf+yO1j/cxAZ/FcAAGkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABbAAASWAAAgFgAALJXAACgVQAAdFYAADdZAAAIWgAAE1kAAJ9mEST2dihT/20cO/1cBAjSWQAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAClUAADlUAAB1VwAAoFgAALJZAAB9WwAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAABWQAABVoAAAIAAAAAAAAAAAAAAAAAAAAAWgAADlgAAFVXAACGVwAAcVkAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAACWQAABVoAAAEAAAAAAAAAAAAAAAAAAAAA//gf///AA///AAD//gAAf/wAAD/4AAAf8AAAD/AAAA/gAAAH4AAAB8AAAAPAAAADwAAAA8AAAAPAAAADwAAAA8AAAAPAAAADwAAAA+AAAAfgAAAH4AAAD/AAAA/gAAAH4AAAB+AAAAfgAAAH4AAAB+AAEAfwAHwP8eD/n//7//8oAAAAEAAAACAAAAABACAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEkAACBrHBx4iEdIwZlgYeGYYGHhiEdHwGsbG3dJAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAl8PD1GaYmPP0be6/O/k6P/48vf/+PL3/+/k6P/Rtbn8mGBizl4NDk8LAAACAAAAAAAAAAAAAAAAAAAAAGkaGlqEOkLs177E///8///9+P///Pf///z3///9+P////3//9W6wf+EMEHraBAaVwAAAAAAAAAAAAAAAFMAAC2mZnbd04e7/72QnP/89f///PT///nw/P/58P3//PT///z1//+7jZr/1H29/6RNc9tRAAArAAAAAAAAAAB8NDSN5KjV/895tP/BmKX/+vD//9S2w/+vgIn/r4CJ/9S3xP/68P//v5Si/9F7uP/ijtP/eiEyigAAAABFAAAYhD1Bz7xzmf+raoH/69jq/9/G1v+tfIf/4cjb/+HI2/+te4b/4MfY/+rW6P+raYD/vWiZ/4MsQM1DAAAWUQAAM4tLUOnPrb//7trw/+HH2/+xgY7/6tTp//jp///46f//6dPo/7B/jf/iyd7/7dnv/82qvf+HQ0rnUQAAMFgAADqBNRftxp6p//rr///Mq7j/eDE0/+jR5//35///9+f//+/d8v+ISEv/vpSk//nr///Dlab/gSMt7FcAADdMAAAoploR4bNVT//Lprn/6NTk/7SGk//x3/b/+On///fo///36P//wZqm/93B1P/IobL/tUhj/6YzS99JAAAmIgAAC5FFCbjoemn/rUhj/9KvxP/55f//9uH8/8Wbrf/In7L/9uL9//jj///Pqr7/sElh/+lhj/+PJTW1HAAACgAAAABoGABlynA9/fBqkP+qSWL/2aDN/8KBo/+0RGD/skRf/8WFqf/Xncn/q0hh//JnmP/HS238ZgkNYgAAAAAAAAAAVAAAUHYkB/rjdWj/6mOP/6I6Vf+2QmD/92uc//hsn/+3RGT/ozpV/+1kk//iXYj/iB4t+lwBAk0AAAAAAAAAAGcSAHF8IxH/hCkX/9RgZv/HSmz/mTZg/6c9ZP/pYI7/+Wmd/+5ikv/UUnr/rThT/7s+YP9sChFuAAAAAAAAAAByIABz2Gte/9VSe/+hMD//hjNQ/69/5/+YW8P/lipJ/7U2WPmOITP8pDs9//RsmP/UUHr/agkQcAAAAAAAAAAAYw0ATbNETvXMTXH5mCY71n4zSN7EoN7/mVq8/mUPIKNaAABIVAAAdpNAFdfMXF35rTZS9GADBUoAAAAAAAAAAFcAAA1jBwldYAUHWkkAACBdBw1DciM/u2sYMqFYAAAeAAAAAFYAAAFOAQAiYAgFWmMGCVxXAAANAAAAAPw/AADwDwAA4AcAAMADAACAAQAAgAEAAIABAACAAQAAgAEAAIABAADAAwAAwAMAAMADAADAAwAAwGMAAPz/AAA=
// @match        http://*/*
// @match        https://*/*
// @connect      kanjiapi.dev
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @run-at       document-start
// @noframes
// ==/UserScript==

// Original MigakuPopupExtended 0.1.0. Copyright (C) sguadalupe (SebastianGuadalupe).
// Upstream project: https://github.com/SebastianGuadalupe/MigakuPopupExtended
// Modified by final-cymbal on 2027-01-02. This fork adds Academy notes, review
// shortcuts, verb breakdowns, word tracking, word previews and fallback handling.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts

(function () {
  'use strict';

  var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
  var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
  var _GM_xmlhttpRequest = (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
  const CACHE_KEY = "migaku-popup-extended:kanji-cache:v1";
  const POPUP_SELECTOR = ".PopupDictContainer .UiPopupDict";
  const ENTRY_SELECTOR = ".UiDictEntry";
  const NAV_LIST_SELECTOR = ".UiDictMedia__nav__list";
  const PANEL_SELECTOR = '.UiDictMedia [role="tabpanel"]';
  const KANJI_REGEX = new RegExp("\\p{Unified_Ideograph}", "gu");
  const INJECTED_TAB_CLASS = "MPKT__tabButton";
  const INJECTED_PANEL_CLASS = "MPKT__panel";
  const HIDDEN_DISPLAY_ATTR = "data-mpkt-previous-display";
  const memoryCache = new Map();
  const pendingRequests = new Map();
  const popupStates = new WeakMap();
  const nativeTabListeners = new WeakSet();
  const styledRoots = new WeakSet();
  const observedRoots = new Map();
  let scanTimer, checkStudyRoot, lastDiscovery=-Infinity;
  // Kanji Academy is read on the Study origin only. The userscript's storage
  // lets the same dictionary tab use those results on other sites.
  const IS_STUDY = location.origin === 'https://study.migaku.com';
  const ACADEMY_KEY = 'migaku-popup-extended:academy:v1';
  const DAY = 86400000;
  const SINGLE = /^\p{Unified_Ideograph}$/u;
  const menu = typeof GM_registerMenuCommand === 'function' ? GM_registerMenuCommand : null;
  let academyKeys, syncing = null, nextCheck = 0, lastVisible = '', generation = 0;
  let status = '', toast, toastTimeout;
  const readAcademy = () => {
    try {
      const cache = _GM_getValue(ACADEMY_KEY, {});
      if (cache && cache.entries && typeof cache.entries === 'object') return cache;
    } catch { /* The regular kanji tab is still available. */ }
    return { entries: {}, updated: 0 };
  };
  function writeAcademy(cache) {
    try { _GM_setValue(ACADEMY_KEY, cache); academyKeys=null; return true; }
    catch { return false; }
  }
  function notify(message) {
    if (!IS_STUDY || !document.body) return;
    if (!toast?.isConnected) {
      toast = createElement('div', 'MPKT__notice');
      toast.setAttribute('role', 'status');
      toast.style.cssText = 'position:fixed;bottom:32px;left:50%;transform:translateX(-50%);z-index:2147483645;max-width:min(420px,90vw);border-radius:16px;padding:12px 18px;font:500 14px/1.5 system-ui;background:#1f2046;color:white;border:1px solid #ffffff36;box-shadow:0 6px 24px #0003;pointer-events:none';
      document.body.append(toast);
    }
    toast.textContent = message;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast?.remove(), 6000);
  }
  // Academy fields contain formatted text. Only retain text, never markup,
  // media, account information or the original card objects.
  function plain(value, limit = 400) {
    if (typeof value !== 'string') return '';
    const template = document.createElement('template');
    template.innerHTML = value.replace(/<br\s*\/?>|<\/p>/gi, '\n');
    template.content.querySelectorAll('script,style,svg,iframe,object').forEach(n => n.remove());
    return (template.content.textContent || '').replace(/[\u200b\ufeff]/g, '').replace(/[ \t]+/g, ' ')
      .replace(/\s*\n\s*/g, '\n').trim().slice(0, limit);
  }
  function academyInfo(data) {
    const character = plain(data.char, 10);
    const story = plain(data.story, 5000);
    if (!SINGLE.test(character) || !story || /^[-–—]$/.test(story)) return null;
    const components = [];
    for (const part of (data.parts || []).slice(0, 24)) {
      if (!Array.isArray(part)) continue;
      const [symbol, keyword, meaning] = part.map(x => plain(x, 100));
      const name = keyword || meaning;
      const label = [symbol, name !== symbol ? name : ''].filter(Boolean).join(' ');
      if (label) components.push(label);
    }
    const [kun, on] = String(data.readings || '').split(/\r?\n/);
    const readings = value => {
      const text = plain(value);
      return !text || /^[-–—]$/.test(text) ? [] : [text];
    };
    return {
      character, keyword: plain(data.keyword, 140), meaning: plain(data.meaning),
      story, components, kunReadings: readings(kun), onReadings: readings(on)
    };
  }

  // SPDX-License-Identifier: GPL-3.0-only
  // Serialized into the current Study page. Remember only its own hashed asset
  // URL so long sessions survive Safari dropping old resource timing entries.
  async function studyModule() {
    if (location.origin !== 'https://study.migaku.com') return;
    const valid = /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/;
    const main = Array.from(document.scripts, s => s.src).find(x =>
      /^https:\/\/study\.migaku\.com\/assets\/index-[\w-]+\.js$/.test(x));
    const saved = document.__mgkStudyAsset;
    if (main && saved?.main === main && typeof saved.url === 'string' && valid.test(saved.url)) return saved.url;
    const remember = url => {
      if (main) document.__mgkStudyAsset = {main, url};
      return url;
    };
    const links = Array.from(document.querySelectorAll('link[rel="modulepreload"]'), el => el.href);
    const url = [...(performance.getEntriesByType?.('resource') || []).map(e => e.name), ...links]
      .reverse().find(x => valid.test(x));
    if (url) return remember(url);
    if (!main) return;

    // Last resort for an already open tab. Bound both headers and stream reads.
    const offline = navigator.onLine === false;
    if (saved?.main === main && saved.offline === offline && saved.retry > Date.now()) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    try {
      const response = await fetch(main,{cache:offline ? 'only-if-cached' : 'force-cache',
        mode:'same-origin',redirect:'error',signal:controller.signal});
      if (!response.ok || !response.body) return;
      const reader = response.body.getReader(), decoder = new TextDecoder();
      let prefix = '';
      while (prefix.length < 16384) {
        const {value,done} = await reader.read();
        if (done) break;
        prefix += decoder.decode(value.subarray(0,16384),{stream:true});
        const asset = prefix.match(/['"](?:\.\/|\/?assets\/)(ApiWeb-[\w-]+\.js)['"]/);
        if (asset) return remember(new URL(asset[1],main).href);
      }
    } catch { /* Continue with locally available data. */ }
    finally {
      clearTimeout(timer);
      controller.abort();
      if (!document.__mgkStudyAsset?.url || document.__mgkStudyAsset.main !== main)
        document.__mgkStudyAsset = {main, offline, retry:Date.now()+15000};
    }
  }
  function studyScript(action) {
    return '(()=>{' + studyModule.toString() + ';(' + action.toString() + ')(document.currentScript)})()';
  }

  // This small function runs in the page's module realm so the cached
  // Migaku module is reused. It has no GM privileges and makes no writes.
  // Never initialize another app or guess a course/card ID.
  async function readEnrolledCourse(channel) {
    const emit = payload => channel.dispatchEvent(new CustomEvent('mpkt-result', { detail: JSON.stringify(payload) }));
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    const deadline = (promise, ms) => {
      let timer;
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), ms);
      });
      return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
    };
    const unlocked = flag => [false, 0, '0', 'false'].includes(flag);
    const isLocked = flag => [true, 1, '1', 'true'].includes(flag);
    const num = id => Number.isSafeInteger(Number(id)) && Number(id) !== 0;
    try {
      if (location.origin !== 'https://study.migaku.com' || !document.getElementById('app')?.__vue_app__) {
        return emit({ error: 'Open Migaku Study after signing in.' });
      }
      const url = await studyModule();
      if (!url) return emit({ error: 'Study module unavailable. Reload the Study home page.' });
      const {default: api} = await deadline(import(url), 8000);
      const overview = await deadline(api.DeckMgr_decksOverview({lang:'ja', includeLearningMaterials:true}), 10000);
      const decks = (overview?.decks || []).filter(d => d && num(d.id) && !isLocked(d.isLocked) &&
        (/kanji[\s:–—-]*(academy|course)|academy[\s:–—-]*kanji|漢字アカデミー/i.test(d.name || '') ||
         String(d.learningMaterialId) === '20808225382968'));
      if (!decks.length) return emit({error:'No enrolled Kanji Academy deck found. Open your Japanese course and refresh.'});
      const user = document.getElementById('app').__vue_app__.config?.globalProperties?.$pinia?._s?.get('user');
      const ids = new Map();
      for (const deck of decks) {
        const items = await deadline(api.DeckMgr_getCourseItemsSummary({id:deck.id}), 12000);
        for (const item of items || []) {
          const c = item?.card;
          if (!c || item.isLesson || isLocked(item.isLocked) || isLocked(c.isLocked) || !num(c.id)) continue;
          if (!unlocked(c.isLocked) && !c.isSample && user?.isFreeTrial !== false) continue;
          if (c.typeId != null && Number(c.typeId) !== 5) continue;
          if (typeof c.title === 'string' && c.title.trim().startsWith('[')) continue;
          ids.set(Number(c.id),{deck:Number(deck.id),lesson:Number(c.relatedLessonId || c.lessonId) || null});
        }
      }
      if (!ids.size) return emit({error:'No unlocked Academy kanji found. Check the course in Migaku.'});
      const cards = [], noteIds = {}, refs = {};
      let failed = 0, consecutive = 0, done = 0;
      const discard = ['extraInfo','audio','images','video','svg','charImage','fontImage','exampleSentences',
        'variants','variantOf','appearsIn','componentIn','radicals','sentence','definitions','targetWord','mnemonics'];
      for (const [id,ref] of ids) {
        if (channel.dataset.cancel === 'yes') return;
        try {
          const card = await deadline(api.CardMgr_getCourseCard({id, x:true, discard}), 7000);
          if (!card) throw new Error('incomplete');
          consecutive = 0;
          if (isLocked(card.isLocked) || (card.typeId != null && Number(card.typeId) !== 5)) continue;
          if (card.id != null && String(card.id) !== String(id)) continue;
          if (card.del || card.seedDel || typeof card.char !== 'string' || !/^\p{Unified_Ideograph}$/u.test(card.char.trim())) continue;
          const ch = card.char.trim();
          let fields = card.notes ?? card.note ?? '';
          if (typeof fields === 'string' && fields.trim().startsWith('{')) {
            try { fields = JSON.parse(fields); } catch { failed++; continue; }
          }
          const note = typeof fields === 'string' ? fields : fields?.note;
          const story = fields?.story;
          if (!noteIds[ch] || note || story) {
            noteIds[ch] = id;
            refs[ch] = {...ref,id,note:typeof note === 'string' ? note : '',story:typeof story === 'string' ? story : ''};
          }
          if (!card.story || typeof card.story !== 'string') continue;
          const parts = typeof card.components === 'string' ?
            card.components.split(/\r?\n/).map(line => line.split(';', 3)) : [];
          cards.push({char:card.char,keyword:card.keyword,meaning:card.meaning,
                      story:card.story,readings:card.kunyomiOnyomi,parts});
        } catch {
          failed++;
          if (++consecutive >= 3) break;
        } finally {
          if (++done % 25 === 0) {
            emit({progress:done, total:ids.size});
            await wait(60);
          }
        }
      }
      if (!cards.length && !Object.keys(noteIds).length) return emit({error:'No Academy stories returned. The regular kanji lookup is still active.'});
      emit({cards, noteIds, refs, partial:failed > 0});
    } catch { emit({error:'Could not read the course. Let Migaku finish syncing and refresh the Academy index.'}); }
  }
  function readCourse(showProgress) {
    return new Promise(resolve => {
      const channel = document.createElement('script');
      let timer;
      const close = data => {
        clearTimeout(timer);
        channel.dataset.cancel = 'yes';
        channel.removeEventListener('mpkt-result', receive);
        channel.remove();
        resolve(data);
      };
      const receive = e => {
        try {
          const data = JSON.parse(e.detail);
          if (data.progress) {
            if (showProgress) notify('Reading Kanji Academy · ' + data.progress + ' / ' + data.total);
            return;
          }
          close(data);
        } catch { close({error:'The course data format was unexpected.'}); }
      };
      channel.addEventListener('mpkt-result', receive);
      timer = setTimeout(() => close({error:'Academy lookup timed out. Refresh from the Study home page.'}), 90000);
      try {
        channel.textContent = studyScript(readEnrolledCourse);
        document.head.appendChild(channel);
        channel.remove();
      } catch { close({error:'The browser blocked the course reader.'}); }
    });
  }

  function syncAcademy(manual = false) {
    if (!IS_STUDY) return;
    const offline = navigator.onLine === false;
    if (offline && !manual) return;
    if (syncing) {
      if (manual) {
        notify('Kanji Academy is already loading…');
        syncing.then(() => notify(status));
      }
      return syncing;
    }
    if (!manual && Date.now() < nextCheck) return;
    const cache = readAcademy();
    if (!manual && cache.refs && cache.noteIds && cache.updated && Date.now() - cache.updated < DAY) {
      nextCheck = cache.updated + DAY;
      return;
    }
    nextCheck = Date.now() + 10 * 60000;
    if (manual) notify('Reading your unlocked Kanji Academy cards…');
    const stamp = generation;
    syncing = (async () => {
      const result = await readCourse(manual);
      if (stamp !== generation) return;
      if (result.error) {
        status = result.error;
        if (!cache.refs && /module|signing in|still loading/i.test(status)) nextCheck = Date.now()+15000;
        return;
      }
      // An explicit refresh can still read locally available course cards.
      // Never replace a complete index with an interrupted or offline read.
      const partial = offline || navigator.onLine === false || result.partial;
      const previous = partial ? readAcademy() : {};
      const entries = previous.entries || {};
      let count = 0;
      for (const card of result.cards) {
        const info = academyInfo(card);
        if (info) { entries[info.character] = info; count++; }
      }
      const noteIds = {...previous.noteIds, ...result.noteIds};
      if (!count && !Object.keys(noteIds).length) { status = 'No usable Academy stories found. Built-in readings are still available.'; return; }
      const updated = partial ? 0 : Date.now();
      const refs = {...previous.refs};
      for (const [ch,ref] of Object.entries(result.refs)) {
        refs[ch] = {...ref,note:plain(ref.note,8000),story:plain(ref.story,8000)};
      }
      if (!writeAcademy({updated,entries,noteIds,refs})) { status = 'Could not save the Academy index.'; return; }
      status = 'Kanji Academy · ' + Object.keys(entries).length + ' stories saved' + (partial ? ' (partial, refresh online).' : '.');
      if (updated) nextCheck = updated + DAY;
    })().catch(() => { status = 'Could not update Kanji Academy. Built-in readings are still available.'; })
    .finally(() => {
      syncing = null;
      if (stamp === generation && manual) notify(status);
    });
    return syncing;
  }

  // Retain a visible course story even if a future app update changes how
  // Study loads its course module. Only read standard Academy card fields.
  function captureVisibleStory() {
    const fields = document.querySelectorAll('.CourseStudyCard__fields');
    if (fields.length !== 1) { lastVisible = ''; return; }
    const field = fields[0];
    const char = Array.from(field.querySelectorAll('.CourseCardHugeCharacter'))
      .map(n => cleanText(n.textContent)).find(ch => SINGLE.test(ch));
    if (!char) return;
    const record = { char, parts:[] };
    for (const item of field.querySelectorAll('.CourseKanjiParagraph')) {
      const title = cleanText(item.firstElementChild?.textContent);
      const value = cleanText(item.querySelector('.CourseKanjiParagraph__body')?.textContent);
      if (/^(Story|ストーリー|Historia)$/i.test(title)) record.story = value;
      if (/^(Keyword|キーワード|Palabra clave)$/i.test(title)) record.keyword = value;
      if (/^(Meaning|意味|Significado)$/i.test(title)) record.meaning = value;
    }
    if (!record.story) return;
    for (const part of field.querySelectorAll('.CourseKanjiComponentBreakdown .UiCharacterComponentRow')) {
      record.parts.push(['character','keyword','meaning'].map(k => cleanText(part.querySelector('.UiCharacterComponentRow__'+k)?.textContent)));
    }
    const fingerprint = JSON.stringify(record);
    if (lastVisible === fingerprint) return;
    lastVisible = fingerprint;
    const cache = readAcademy();
    if (cache.entries[char]?.story) return;
    const info = academyInfo(record);
    if (info) { cache.entries[char] = info; writeAcademy(cache); }
  }
  function monitorStudy() {
    if (!IS_STUDY) return;
    if (menu) {
      menu('Refresh Kanji Academy', () => syncAcademy(true));
      menu('Kanji Academy status', () => {
        const n = Object.keys(readAcademy().entries).length;
        notify(syncing ? 'Reading Kanji Academy…' : n + ' saved stories. ' + (status || 'Refresh from the Tampermonkey menu if needed.'));
      });
      menu('Clear Kanji Academy cache', () => {
        generation++;
        nextCheck = Date.now() + DAY;
        status = 'Cleared. Use Refresh Kanji Academy to load again.';
        if (writeAcademy({entries:{},updated:0})) notify(status);
      });
    }
    const tick = () => {
      if (document.hidden) return;
      const main = document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      if (!main) return;
      captureVisibleStory();
      if (Date.now() >= nextCheck && !syncing) syncAcademy();
    };
    setTimeout(tick, 2500);
    setInterval(tick, 4000);
  }

  // Only for direct Japanese /collection/word-cards links opened alongside
  // a running Migaku tab. No second Migaku app or database writer is started.
  const VIEW_KEY = 'mpkt:word-viewer:v1';
  const VIEW_PATH = /^\/collection\/word-cards\/?$/;
  function academyLink(ch,id) {
    const target = new URL('https://study.migaku.com/collection/');
    if (Number.isSafeInteger(id) && id) target.searchParams.set('cardIds',String(id));
    target.hash = new URLSearchParams({'mpkt-kanji':ch}).toString();
    const link = createElement('a','MPKT__notesLink','Open ' + ch + ' in Kanji Academy ↗');
    link.href = target.href;
    link.rel = 'noopener noreferrer';
    link.target = '_blank';
    return link;
  }
  function directParams(url) {
    if (url.origin !== 'https://study.migaku.com' || !/^\/collection\/?$/.test(url.pathname)) return null;
    const ch = new URLSearchParams(url.hash.slice(1)).get('mpkt-kanji');
    if (!ch || !SINGLE.test(ch)) return null;
    return {dictForm:ch,secondary:'',language:'ja',academyOnly:true};
  }
  function lookupParams(url) {
    if (url.origin !== 'https://study.migaku.com' || !VIEW_PATH.test(url.pathname)) return null;
    const dictForm = url.searchParams.get('dictForm') || '';
    const secondary = url.searchParams.get('secondary') || '';
    const language = url.searchParams.get('language') || 'ja';
    if (language !== 'ja' || !dictForm.trim() || dictForm.length > 128 || secondary.length > 128) return null;
    return {dictForm,secondary,language};
  }
  function owner() {
    try {
      const current = JSON.parse(localStorage.getItem(VIEW_KEY) || 'null');
      if (current?.id && Math.abs(Date.now() - current.time) < 95000) return current.id;
    } catch { /* Storage blocked or no active Study tab. */ }
    return '';
  }

  // This code runs only in the existing Study page. The viewer can request
  // this one read operation. It cannot select arbitrary methods or URLs.
  async function findWord(channel) {
    const reply = result => channel.dispatchEvent(new CustomEvent('mpkt-result', {detail:JSON.stringify(result)}));
    try {
      const {dictForm, secondary, ids, academyOnly} = JSON.parse(channel.dataset.lookup);
      const url = await studyModule();
      const app = document.getElementById('app')?.__vue_app__;
      if (!url || !app || !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) throw new Error();
      const {default: api} = await import(url);
      const user = app.config?.globalProperties?.$pinia?._s?.get('user');
      const available = c => c && !c.isLocked && !c.del && !c.seedDel;
      const clean = v => {
        if (typeof v !== 'string') return '';
        const t = document.createElement('template');
        t.innerHTML = v.replace(/<br\s*\/?>|<\/(?:p|div|li)>/gi,'\n');
        t.content.querySelectorAll('script,style,svg,iframe,object,rt').forEach(n => n.remove());
        return t.content.textContent.replace(/[\u200b\ufeff]/g,'').replace(/\u00a0/g,' ')
          .replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim().slice(0,8000);
      };
      function personal(value) {
        // Academy stores the editable story and the personal note separately.
        if (typeof value === 'string' && value.trim().startsWith('{')) {
          try { value = JSON.parse(value); } catch { return ''; }
        }
        return clean(typeof value === 'object' ? value?.note : value);
      }
      const discard = ['audio','images','video','svg','charImage','fontImage','exampleSentences',
        'variants','appearsIn','componentIn','definitions','components','mnemonics','story'];
      const templates = new Map(), kanjiNotes = {}, customStories = {}, academy = [], rows = [], jobs = [];
      const isNotes = field => [field?.name,field?.component,field?.type,field?.key,field]
        .some(v => typeof v === 'string' && /^(?:notes?|notiz(?:en)?|メモ|ノート|備考|notas?)$/i.test(v.trim()));
      async function wordNote(id, course) {
        const card = course ? await api.CardMgr_getCourseCard({id,x:true,discard}) : await api.CardMgr_get({id});
        if (!available(card) || (card.id != null && String(card.id) !== String(id))) return '';
        const direct = personal(card.notes ?? card.note);
        if (direct || course || !card.fields) return direct;
        const fields = card.fields;
        if (!Array.isArray(fields)) {
          const key = Object.keys(fields).find(isNotes);
          return key ? clean(fields[key]?.value ?? fields[key]) : '';
        }
        let template = card.cardType;
        if (!template && card.typeId != null && api.CardTypeMgr_get) {
          if (!templates.has(card.typeId)) templates.set(card.typeId,api.CardTypeMgr_get({id:card.typeId}));
          template = await templates.get(card.typeId);
        }
        const notes = [];
        for (const [i,f] of fields.entries()) {
          if (isNotes(template?.fields?.[i]) || (typeof f === 'object' && isNotes(f))) {
            const note = clean(f?.value ?? f);
            if (note) notes.push(note);
          }
        }
        return notes.join('\n');
      }
      const unread = [];
      for (const [ch,id] of ids) {
        if (!Number.isSafeInteger(id) || id === 0 || !dictForm.includes(ch)) continue;
        jobs.push(async () => {
          let c;
          try { c = await api.CardMgr_getCourseCard({id,x:true}); }
          catch { unread.push(ch); return; }
          if (!available(c) || (c.id != null && String(c.id) !== String(id)) ||
              (c.typeId != null && Number(c.typeId) !== 5) || c.char?.trim() !== ch) return;
          let parts = c.notes ?? c.note;
          if (typeof parts === 'string' && parts.trim().startsWith('{')) {
            try { parts = JSON.parse(parts); } catch { unread.push(ch); return; }
          }
          academy.push(ch);
          const note = personal(parts);
          if (clean(parts?.story)) customStories[ch] = clean(parts.story);
          if (note) kanjiNotes[ch] = note;
        });
      }
      let hits = [];
      try {
        if (!academyOnly) hits = await api.CardMgr_searchByWord({dictForm,secondary,language:'ja',query:'',offset:0,limit:50});
      } catch { /* Still show the Academy notes. */ }
      if (!Array.isArray(hits)) hits = [];
      if (!academyOnly && !secondary && !hits.length && api.CardMgr_search) {
        // Some popups expose no reading. Never attach a partial sentence match.
        const norm = s => clean(s).normalize('NFKC').replace(/\[[^\]]+\]/g,'').trim();
        try {
          const found = await api.CardMgr_search({query:dictForm,queryField:'',kind:'ALL',
            deckIds:[],typeIds:[],lang:'ja',offset:0,limit:50});
          hits = found.filter(h => norm(h.card?.targetWord || h.card?.primary) === norm(dictForm));
        } catch { /* An empty result is valid. */ }
      }
      const seen = new Set();
      for (const hit of hits.slice(0,50)) {
        const c = hit?.card;
        if (!available(c) || hit.isLocked) continue;
        const course = hit.type === 'CourseCard';
        const allowed = c.isSample || (!user?.isFreeTrial &&
          (c.isLocked === false || c.isLocked === 0 || (user?.isFreeTrial === false && user.subscriptionTierInitialized !== false)));
        if (hit.type !== 'CustomCard' && !(course && allowed)) continue;
        const id = Number(c.cardId ?? c.id);
        const valid = Number.isSafeInteger(id) && id !== 0;
        if (valid && seen.has(id)) continue;
        if (valid) seen.add(id);
        const text = v => typeof v === 'string' ? v.slice(0,1000) : '';
        const row = {title:text(c.targetWord || c.primary), subtitle:text(c.secondary),
          interval:Number(c.interval)||0, course, id:valid ? id : null};
        rows.push(row);
        if (valid && !ids.some(pair => pair[1] === id)) jobs.push(async () => {
          const note = await wordNote(id,course);
          if (note) row.note = note;
        });
      }
      async function reader() {
        while (jobs.length && !channel.dataset.stop) {
          try { await jobs.shift()(); } catch { /* A missing note must not hide another card. */ }
        }
      }
      await Promise.all([reader(),reader(),reader()]);
      if (!channel.dataset.stop) reply({rows,kanjiNotes,customStories,academy,unread,more:hits.length >= 50,hidden:rows.length < hits.length});
    } catch { reply({error:true}); }
  }
  async function localLookup({dictForm,secondary,academyOnly = false}) {
    if (!IS_STUDY || !dictForm || dictForm.length > 128 || secondary.length > 128) return {};
    if (!syncing && !nextCheck) syncAcademy();
    if (syncing && !readAcademy().refs) await Promise.race([syncing,new Promise(r => setTimeout(r,750))]);
    const map = readAcademy().noteIds || {};
    const ids = extractUniqueKanji(dictForm).filter(ch => map[ch]).map(ch => [ch,Number(map[ch])]);
    return new Promise(resolve => {
      const channel = document.createElement('script');
      const timer = setTimeout(() => {
        channel.dataset.stop = 'yes';
        resolve({error:true});
      },navigator.onLine === false ? 450 : 3000);
      channel.dataset.lookup = JSON.stringify({dictForm,secondary,ids,academyOnly});
      channel.addEventListener('mpkt-result', e => {
        clearTimeout(timer);
        if (channel.dataset.stop) return;
        try {
          const result = JSON.parse(e.detail);
          const cache = readAcademy();
          let changed = false;
          for (const [ch,id] of ids) {
            const ref = cache.refs?.[ch];
            if (ref?.id !== id || !result.academy?.includes(ch)) continue;
            const note = result.kanjiNotes[ch] || '', story = result.customStories[ch] || '';
            if (note !== ref.note || story !== ref.story) {
              ref.note = note; ref.story = story; changed = true;
            }
          }
          if (changed) writeAcademy(cache);
          resolve(result);
        } catch { resolve({}); }
      }, {once:true});
      try {
        channel.textContent = studyScript(findWord);
        document.head.append(channel);
      } catch { clearTimeout(timer); resolve({}); }
      finally { channel.remove(); }
    });
  }
  // Only the main, signed-in Study tab runs this editor. No other tab can
  // supply the note text, choose the card ID or save on the user's behalf.
  async function academyEditor(channel) {
    if (location.origin !== 'https://study.migaku.com' || document.getElementById('mpkt-editor')) return;
    const {id,ch} = JSON.parse(channel.dataset.target);
    if (!Number.isSafeInteger(id) || id === 0 || !/^\p{Unified_Ideograph}$/u.test(ch)) return;
    const host = document.createElement('div');
    host.id = 'mpkt-editor';
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        dialog{color-scheme:dark;box-sizing:border-box;width:min(420px,94vw);max-height:88dvh;overflow:auto;
          border:1px solid #49466d;border-radius:20px;background:#1f2045;color:#f6f5ff;padding:21px;
          font:14px/1.5 system-ui,sans-serif;box-shadow:0 12px 60px #0005;margin:auto}
        dialog::backdrop{background:#07021ba6}
        header{display:flex;align-items:center;gap:14px;margin-bottom:12px}
        b{font:36px/1.25 system-ui,sans-serif} strong{font-size:17px}
        textarea{resize:vertical;min-height:110px;width:100%;box-sizing:border-box;border:1px solid #6b6794;
          background:#11112e;color:inherit;font:16px/1.5 system-ui,sans-serif;padding:12px;border-radius:11px}
        p{font-size:13px;color:#cecee7;margin:8px 0 16px}
        footer{display:flex;justify-content:flex-end;gap:8px}
        button{font:600 14px system-ui;border:none;border-radius:10px;padding:11px 16px;cursor:pointer;
          color:white;background:#3b3b64}
        #save{background:#64e1c4;color:#101538}button:disabled{opacity:.48;cursor:default}
      </style>
      <dialog aria-label="Academy note">
        <header><b></b><strong>My Academy note</strong></header>
        <div id="card" style="white-space:pre-line;margin-bottom:12px;overflow-wrap:anywhere"></div>
        <textarea disabled rows="5" aria-label="Note" placeholder="Write your mnemonic or a reminder"></textarea>
        <p role="status">Opening your Academy card…</p>
        <footer><button id="cancel">Cancel</button><button id="save" disabled>Save note</button></footer>
      </dialog>`;
    document.body.append(host);
    const el = s => root.querySelector(s);
    const dialog = el('dialog'), field = el('textarea'), status = el('p'), save = el('#save'), cancel = el('#cancel');
    el('b').textContent = ch;
    let saving = false;
    dialog.onclose = () => host.remove();
    dialog.oncancel = e => { if (saving) e.preventDefault(); };
    cancel.onclick = () => { if (!saving) dialog.close(); };
    for (const key of ['keydown','keyup','keypress','pointerdown','click','touchstart','touchend']) {
      dialog.addEventListener(key, e => e.stopPropagation());
    }
    dialog.showModal();
    async function bounded(promise) {
      let timer;
      try {
        return await Promise.race([promise,new Promise((_,reject) => {
          timer = setTimeout(() => reject(new Error('timeout')),6000);
        })]);
      } finally { clearTimeout(timer); }
    }
    try {
      const url = await studyModule();
      const app = document.getElementById('app')?.__vue_app__;
      const japanese = () => document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      if (!url || !app || !japanese()) throw new Error();
      const {default: api} = await bounded(import(url));
      if (typeof api.CardMgr_updateNote !== 'function') throw new Error();
      const read = async () => {
        if (!japanese() || document.getElementById('app')?.__vue_app__ !== app) throw new Error();
        const c = await bounded(api.CardMgr_getCourseCard({id,x:true}));
        if (!c || String(c.id) !== String(id) || c.char?.trim() !== ch ||
            Number(c.typeId) !== 5 || c.isLocked || c.del || c.seedDel) throw new Error();
        const notes = typeof c.notes === 'string' ? JSON.parse(c.notes || '{}') : (c.notes || {});
        const clean = html => {
          const t = document.createElement('template');
          t.innerHTML = typeof html === 'string' ? html.replace(/<br\s*\/?>|<\/p>/gi,'\n') : '';
          t.content.querySelectorAll('script,style,svg,iframe,object').forEach(n => n.remove());
          return t.content.textContent.trim();
        };
        el('#card').textContent = [c.keyword,c.meaning,c.kunyomiOnyomi,notes?.story || c.story].map(clean).filter(Boolean).join('\n');
        if (!notes || typeof notes !== 'object' || Array.isArray(notes) ||
            (notes.note != null && typeof notes.note !== 'string')) throw new Error();
        return notes;
      };
      const baseline = (await read()).note ?? '';
      if (!dialog.open) return;
      const t = document.createElement('template');
      t.innerHTML = baseline.replace(/<br\s*\/?>|<\/(?:p|div|li)>/gi,'\n');
      t.content.querySelectorAll('script,style,svg,iframe,object').forEach(n => n.remove());
      const original = t.content.textContent.replace(/\u00a0/g,' ').trim();
      field.value = original;
      field.disabled = false;
      field.focus();
      status.textContent = 'Saves as plain text in Notes. Your Academy story stays unchanged.';
      field.oninput = () => {
        save.disabled = saving || !field.value.trim() || field.value.trim() === original;
      };
      save.onclick = async event => {
        const value = field.value.trim();
        if (!event.isTrusted || !value || value === original || saving || !dialog.open) return;
        saving = field.disabled = save.disabled = cancel.disabled = true;
        status.textContent = 'Saving…';
        try {
          const latest = await read();
          if ((latest.note ?? '') !== baseline) {
            status.textContent = 'Your note changed elsewhere. Copy your draft and reopen before saving.';
            field.readOnly = true;
            return;
          }
          if (!dialog.open || !host.isConnected || !japanese()) return;
          const escaped = value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
          const note = JSON.stringify({...latest,note:escaped});
          await bounded(api.CardMgr_updateNote({id,note}));
          if ((await read()).note !== escaped) throw new Error();
          channel.dispatchEvent(new CustomEvent('mpkt-saved',{detail:value}));
          dialog.close();
        } catch {
          status.textContent = 'Save could not be verified. Copy your draft and check the card in Study.';
          field.readOnly = true;
        } finally {
          saving = field.disabled = cancel.disabled = false;
          if (field.readOnly) { save.disabled = true; field.oninput = null; }
        }
      };
    } catch { status.textContent = 'This card cannot be edited here. Open it in Kanji Academy.'; }
  }
  function openEditor(ch, onSaved) {
    if (!IS_STUDY || !SINGLE.test(ch) || !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) return;
    const id = Number(readAcademy().noteIds?.[ch]);
    if (!Number.isSafeInteger(id) || id === 0) return notify('Refresh Kanji Academy and try again.');
    const channel = document.createElement('script');
    channel.dataset.target = JSON.stringify({id,ch});
    channel.addEventListener('mpkt-saved', e => {
      const cache = readAcademy();
      if (cache.refs?.[ch]?.id === id) { cache.refs[ch].note = e.detail; writeAcademy(cache); }
      onSaved?.(e.detail);
      notify('Academy note saved · ' + ch);
    },{once:true});
    try {
      channel.textContent = studyScript(academyEditor);
      document.head.append(channel);
    } finally { channel.remove(); }
  }
  function registerWordOwner() {
    if (!IS_STUDY || typeof BroadcastChannel !== 'function') return;
    const id = crypto.randomUUID();
    let bus;
    const beat = () => {
      if (!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) { release(); return; }
      try {
        if (!bus) {
          bus = new BroadcastChannel(VIEW_KEY);
          bus.onmessage = event => {
            const msg = event.data;
            if (msg?.owner !== id || !/^[\da-f-]{36}$/.test(msg.token)) return;
            if (msg.kind === 'open-editor' && typeof msg.ch === 'string' && SINGLE.test(msg.ch)) {
              openEditor(msg.ch);
              return;
            }
            if (msg.kind !== 'lookup') return;
            let params;
            try { const url = new URL(msg.url); params = directParams(url) || lookupParams(url); } catch { return; }
            if (!params) return;
            const target = bus;
            localLookup(params).then(result => {
              if (target === bus) target.postMessage({kind:'reply',token:msg.token,result});
            });
          };
        }
        localStorage.setItem(VIEW_KEY, JSON.stringify({id,time:Date.now()}));
      } catch { release(); }
    };
    function release() {
      bus?.close(); bus = null;
      try { if (owner() === id) localStorage.removeItem(VIEW_KEY); } catch { /* ignore */ }
    }
    beat();
    const timer = setInterval(beat, 20000);
    const first = setTimeout(beat, 1500), second = setTimeout(beat, 5000);
    const visible = () => { if (!document.hidden && document.querySelector('.MIGAKU-SRS')) beat(); };
    document.addEventListener('visibilitychange', visible);
    window.addEventListener('pagehide', () => {
      clearInterval(timer);
      clearTimeout(first);
      clearTimeout(second);
      document.removeEventListener('visibilitychange', visible);
      release();
      window.addEventListener('pageshow', event => { if (event.persisted) registerWordOwner(); }, {once:true});
    }, {once:true});
  }
  function maybeWordViewer() {
    if (!IS_STUDY || typeof BroadcastChannel !== 'function' || document.readyState !== 'loading') return false;
    const query = directParams(new URL(location.href)) || lookupParams(new URL(location.href));
    if (!query || !owner() || document.querySelector('#app[data-v-app]')) return false;
    // The second tab is a read-only document. Leave every other Migaku
    // route and the app's single-session check untouched.
    document.open();
    document.write('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');
    document.close();
    const html = document.documentElement || document.appendChild(document.createElement('html'));
    const head = document.createElement('head'), body = document.createElement('body');
    html.replaceChildren(head,body);
    html.lang = 'en';
    const meta = document.createElement('meta');
    meta.name = 'viewport'; meta.content = 'width=device-width, initial-scale=1';
    head.append(meta, createElement('title','',query.dictForm+' · My cards'));
    head.append(createElement('style','',`
      :root{color-scheme:dark; font:15px/1.5 system-ui,sans-serif; background:#0c0926; color:#f6f5ff}
      *{box-sizing:border-box} body{margin:0} main{max-width:680px;margin:6vh auto;padding:24px}
      header{display:flex;justify-content:space-between;align-items:center;color:#aaa9c8;font-size:13px}
      small{color:#61dbbe} h1{font-size:clamp(34px,6vw,56px);margin:18px 0 0;line-height:1.3}
      h2{font-size:16px;margin:26px 0 12px} p{margin:4px 0;color:#bfbed9}
      section.preview, .MPKT__row{background:#1d1b40;padding:16px;border-radius:16px;margin:10px 0;overflow-wrap:anywhere}
      b{font-size:20px} button{font:inherit;color:white;border:1px solid #ffffff24;background:#33305e;padding:7px 15px;border-radius:24px;cursor:pointer}
      button:hover{background:#49447e} a{color:inherit} .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:24px}
      .MPKT__panel{padding:0!important;height:auto!important}.MPKT__statusLabel{display:flex;gap:5px;border-radius:8px;background:#302d60;font-size:12px;padding:4px 8px}
    `));
    const main = createElement('main');
    const bar = createElement('header');
    bar.append(createElement('span','','Migaku · My cards'),createElement('small','','Read-only lookup'));
    const list = createElement('div'), label = createElement('h2','','Looking up cards…');
    const tools = createElement('div','actions'), again = createElement('button','','Refresh');
    const chars = extractUniqueKanji(query.dictForm);
    const panel = createElement('div',INJECTED_PANEL_CLASS);
    let currentNotes;
    panel.hidden = true;
    if (chars.length) {
      const kanji = createElement('button','','漢  Kanji');
      kanji.onclick = async () => {
        if (!panel.hidden) { panel.hidden = true; return; }
        renderLoading(panel,query.dictForm);
        renderRows(panel,fetchKanjiRows(chars));
        applyNotes(panel,currentNotes,false);
      };
      tools.append(kanji);
      if (query.academyOnly || location.hash === '#notes') kanji.click();
      if (query.academyOnly) kanji.remove();
    }
    tools.append(again);
    main.append(bar,createElement('h1','',query.dictForm),createElement('p','',query.secondary),tools,panel,label,list);
    body.append(main);
    injectStyles(document);
    let activeBus, timeout;
    function ask() {
      activeBus?.close(); clearTimeout(timeout);
      currentNotes = null;
      applyNotes(panel,null,false);
      list.replaceChildren(); label.textContent = 'Looking up cards…';
      const bus = activeBus = new BroadcastChannel(VIEW_KEY);
      const token = crypto.randomUUID();
      const finish = result => {
        clearTimeout(timeout);
        bus.close();
        if (!result || !Array.isArray(result.rows)) {
          label.textContent = 'The Study tab did not respond.';
          list.append(createElement('p','','Switch to your existing Migaku tab, let it load, then return and press Refresh. If it is closed, reload this tab once the session has ended.'));
          return;
        }
        currentNotes = result;
        applyNotes(panel,result,false);
        if (query.academyOnly) {
          label.textContent = result.academy?.includes(query.dictForm) ? '' : 'No unlocked Academy card for this kanji.';
          return;
        }
        label.textContent = result.rows.length ? 'Matching cards' : 'No preview available';
        for (const row of result.rows) {
          const card = createElement('section','preview');
          card.append(createElement('b','',plain(row.title) || query.dictForm),
            createElement('p','',plain(row.subtitle,1000)),
            createElement('small','',(row.course?'Course':'Personal') + ' · ' + (row.interval>0 ? Math.round(row.interval)+' day interval' : 'New')));
          if (row.note) card.append(noteBlock('My word note',row.note));
          list.append(card);
        }
        if (result.more || result.hidden) list.append(createElement('p','','Preview shows up to 50 results and omits unavailable cards and lessons.'));
        else if (!result.rows.length) list.append(createElement('p','','No saved cards matched this word and reading.'));
      };
      timeout = setTimeout(() => finish(null), 9000);
      bus.onmessage = e => { if (e.data?.kind === 'reply' && e.data.token === token) finish(e.data.result); };
      bus.postMessage({kind:'lookup',owner:owner(),token,url:location.href});
    }
    again.onclick = ask;
    ask();
    return true;
  }

  let cacheLoaded = false;
  function loadPersistentCache() {
    if (cacheLoaded) return;
    cacheLoaded = true;
    try {
      const saved = _GM_getValue(CACHE_KEY, {});
      for (const [kanji, info] of Object.entries(saved)) {
        if (info && info.character === kanji) memoryCache.set(kanji, info);
      }
    } catch (error) {
    }
  }
  function savePersistentCache() {
    try {
      _GM_setValue(CACHE_KEY, Object.fromEntries(memoryCache.entries()));
    } catch (error) {
    }
  }
  function normalizeApiResponse(character, data) {
    return {
      character,
      meanings: (data.meanings ?? []).filter(Boolean),
      kunReadings: (data.kun_readings ?? []).filter(Boolean),
      onReadings: (data.on_readings ?? []).filter(Boolean),
      strokeCount: data.stroke_count ?? null,
      grade: data.grade ?? null,
      jlpt: data.jlpt ?? null,
      heisigKeyword: data.heisig_en ?? null
    };
  }
  /* KANJIDIC2 readings and English meanings © Electronic Dictionary Research and Development Group.
https://www.edrdg.org/wiki/KANJIDIC_Project.html · https://www.edrdg.org/edrdg/licence.html
Selected and reformatted via Migaku Kanji Addon https://github.com/migaku-official/Migaku-Kanji-Addon
Dictionary data under CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/ */
  function bundledKanji(character) {
    // Look up a single row without building thousands of objects on every site.
    const table = "\n一\tイチ|イツ\tひと-|ひと.つ\tone|one radical (no.1)\t1\t1\t5\n丁\tチョウ|テイ|チン|トウ|チ\tひのと\tstreet|ward|town|counter for guns|tools\t2\t3\t1\n七\tシチ\tなな|なな.つ|なの\tseven\t2\t1\t5\n万\tマン|バン\tよろず\tten thousand|10,000\t3\t2\t5\n丈\tジョウ\tたけ|だけ\tlength|ten shaku|measure|Mr.|Ms.\t3\t8\t\n三\tサン|ゾウ\tみ|み.つ|みっ.つ\tthree\t3\t1\t5\n上\tジョウ|ショウ|シャン\tうえ|-うえ|うわ-|かみ|あ.げる|-あ.げる|あ.がる|-あ.がる|あ.がり|-あ.がり|のぼ.る|のぼ.り|のぼ.せる|のぼ.す|たてまつ.る\tabove|up\t3\t1\t5\n下\tカ|ゲ\tした|しも|もと|さ.げる|さ.がる|くだ.る|くだ.り|くだ.す|-くだ.す|くだ.さる|お.ろす|お.りる\tbelow|down|descend|give|low\t3\t1\t5\n不\tフ|ブ\t\tnegative|non-|bad|ugly|clumsy\t4\t4\t4\n与\tヨ\tあた.える|あずか.る|くみ.する|ともに\tbestow|participate in|give|award|impart\t3\t8\t3\n丑\tチュウ\tうし\tsign of the ox or cow|1-3AM|second sign of Chinese zodiac\t4\t9\t1\n且\tショ|ソ|ショウ\tか.つ\tmoreover|also|furthermore\t5\t8\t1\n世\tセイ|セ|ソウ\tよ\tgeneration|world|society|public\t5\t3\t4\n丘\tキュウ\tおか\thill|knoll\t5\t8\t1\n丙\tヘイ\tひのえ\tthird class|3rd|3rd calendar sign\t5\t8\t1\n丞\tジョウ|ショウ\tすく.う|たす.ける\thelp\t6\t9\t1\n両\tリョウ\tてる|ふたつ\tboth|old Japanese coin|counter for carriages (e.g.|in a train)|two\t6\t3\t3\n並\tヘイ|ホウ\tな.み|なみ|なら.べる|なら.ぶ|なら.びに\trow|and|besides|as well as|line up\t8\t6\t2\n中\tチュウ\tなか|うち|あた.る\tin|inside|middle|mean|center\t4\t1\t5\n串\tカン|ケン|セン\tくし|つらぬ.く\tspit|skewer\t7\t8\t\n丸\tガン\tまる|まる.める|まる.い\tround|full (month)|perfection|-ship|pills\t3\t2\t2\n丹\tタン\tに\trust-colored|red|red lead|pills|sincerity\t4\t8\t1\n主\tシュ|ス|シュウ\tぬし|おも|あるじ\tlord|chief|master|main thing|principal\t5\t3\t4\n丼\tトン|タン|ショウ|セイ\tどんぶり\tbowl|bowl of food\t5\t8\t\n乃\tナイ|ダイ|ノ|アイ\tの|すなわ.ち|なんじ\tfrom|possessive particle|whereupon|accordingly\t2\t9\t1\n久\tキュウ|ク\tひさ.しい\tlong time|old story\t3\t5\t2\n之\tシ\tの|これ|ゆく|この\tof|this\t3\t9\t1\n乎\tコ|オ\tか|ああ|かな|や|よ|を\tquestion mark|?\t5\t9\t\n乏\tボウ\tとぼ.しい|とも.しい\tdestitution|scarce|limited\t3\t8\t1\n乗\tジョウ|ショウ\tの.る|-の.り|の.せる\tride|power|multiplication|record|counter for vehicles\t9\t3\t3\n乘\tジョウ\tの.る|の.せる\tpower|multiplication|record|counter for vehicles\t10\t10\t\n乙\tオツ|イツ\tおと-|きのと\tthe latter|duplicate|strange|witty|fishhook radical (no. 5)\t1\t8\t1\n九\tキュウ|ク\tここの|ここの.つ\tnine\t2\t1\t5\n乞\tコツ|キツ|キ|キケ|コチ\tこ.う\tbeg|invite|ask\t3\t8\t\n也\tヤ|エ\tなり|か|また\tto be (classical)\t3\t9\t1\n乱\tラン|ロン\tみだ.れる|みだ.る|みだ.す|みだ|おさ.める|わた.る\triot|war|disorder|disturb\t7\t6\t2\n乳\tニュウ\tちち|ち\tmilk|breasts\t8\t6\t2\n乾\tカン|ケン\tかわ.く|かわ.かす|ほ.す|ひ.る|いぬい\tdrought|dry|dessicate|drink up|heaven\t11\t8\t2\n亀\tキ|キュウ|キン\tかめ\ttortoise|turtle\t11\t8\t1\n了\tリョウ\t\tcomplete|finish\t2\t8\t2\n予\tヨ|シャ\tあらかじ.め\tbeforehand|previous|myself|I\t4\t3\t3\n争\tソウ\tあらそ.う|いか.でか\tcontend|dispute|argue\t6\t4\t3\n事\tジ|ズ\tこと|つか.う|つか.える\tmatter|thing|fact|business|reason\t8\t3\t4\n二\tニ|ジ\tふた|ふた.つ|ふたたび\ttwo|two radical (no. 7)\t2\t1\t5\n云\tウン\tい.う|ここに\tsay\t4\t9\t\n互\tゴ\tたが.い|かたみ.に\tmutually|reciprocally|together\t4\t8\t3\n五\tゴ\tいつ|いつ.つ\tfive\t4\t1\t5\n井\tセイ|ショウ\tい\twell|well crib|town|community\t4\t4\t1\n亘\tコウ|カン|セン\tわた.る|もと.める\tspan|range|extend over\t6\t9\t1\n亙\tコウ|カン\tわた.る|もと.める\trange|reach|extend|cover\t6\t9\t\n些\tサ|シャ\tち.と|ち.っと|いささか\ta little bit|sometimes\t8\t9\t\n亜\tア\tつ.ぐ\tAsia|rank next|come after|-ous\t7\t8\t1\n亞\tア\tつ.ぐ\trank|follow\t8\t10\t\n亡\tボウ|モウ\tな.い|な.き-|ほろ.びる|ほろ.ぶ|ほろ.ぼす\tdeceased|the late|dying|perish\t3\t6\t3\n交\tコウ\tまじ.わる|まじ.える|ま.じる|まじ.る|ま.ざる|ま.ぜる|-か.う|か.わす|かわ.す|こもごも\tmingle|mixing|association|coming & going\t6\t2\t3\n亥\tガイ|カイ\tい\tsign of the hog|9-11PM|twelfth sign of the Chinese zodiac\t6\t9\t1\n亦\tエキ|ヤク\tまた\talso|again\t6\t9\t1\n亨\tコウ|キョウ|ホウ\tとお.る\tpass through|go smoothly\t7\t9\t1\n享\tキョウ|コウ\tう.ける\tenjoy|receive|undergo|answer (phone)|take\t8\t8\t1\n京\tキョウ|ケイ|キン\tみやこ\tcapital|10**16\t8\t2\t4\n亭\tテイ|チン\t\tpavilion|restaurant|mansion|arbor|cottage\t9\t8\t1\n亮\tリョウ\tあきらか\tclear|help\t9\t9\t1\n人\tジン|ニン\tひと|-り|-と\tperson\t2\t1\t5\n仁\tジン|ニ|ニン\t\thumanity|virtue|benevolence|charity|man\t4\t6\t1\n仇\tキュウ|グ\tあだ|あた|かたき|つれあい\tfoe|enemy|revenge|grudge|feud\t4\t\t\n今\tコン|キン\tいま\tnow\t4\t2\t5\n介\tカイ\t\tjammed in|shellfish|mediate|concern oneself with\t4\t8\t2\n仏\tブツ|フツ\tほとけ\tBuddha|the dead|France\t4\t5\t2\n仔\tシ\tこ|た.える\toffspring (animal)|detailed|fine\t5\t9\t\n仕\tシ|ジ\tつか.える\tattend|doing|official|serve\t5\t3\t4\n他\tタ\tほか\tother|another|the others\t5\t3\t3\n仗\tジョウ|チョウ\tつえ|つわもの|まわり|よる\tcane|stick\t5\t\t\n付\tフ\tつ.ける|-つ.ける|-づ.ける|つ.け|つ.け-|-つ.け|-づ.け|-づけ|つ.く|-づ.く|つ.き|-つ.き|-つき|-づ.き|-づき\tadhere|attach|refer to|append\t5\t4\t3\n仙\tセン|セント\t\thermit|wizard|cent\t5\t8\t1\n代\tダイ|タイ\tか.わる|かわ.る|かわ.り|か.わり|-がわ.り|-が.わり|か.える|よ|しろ\tsubstitute|change|convert|replace|period\t5\t3\t4\n令\tレイ\t\torders|laws|command|decree|good\t5\t4\t2\n以\tイ\tもっ.て\tby means of|because|in view of|compared with\t5\t4\t4\n仮\tカ|ケ\tかり|かり-\tsham|temporary|interim|assumed (name)|informal\t6\t5\t1\n仰\tギョウ|コウ\tあお.ぐ|おお.せ|お.っしゃる|おっしゃ.る\tface-up|look up|depend|seek|respect\t6\t8\t1\n仲\tチュウ\tなか\tgo-between|relationship\t6\t4\t2\n件\tケン\tくだん\taffair|case|matter|item\t6\t5\t3\n任\tニン\tまか.せる|まか.す\tresponsibility|duty|term|entrust to|appoint\t6\t5\t3\n企\tキ\tくわだ.てる|たくら.む\tundertake|scheme|design|attempt|plan\t6\t8\t1\n伊\tイ\tかれ\tItaly|that one\t6\t9\t1\n伍\tゴ\tいつつ\tfive|five-man squad|file|line\t6\t9\t1\n伎\tギ|キ\tわざ|わざおぎ\tdeed|skill\t6\t8\t1\n伏\tフク\tふ.せる|ふ.す\tprostrated|bend down|bow|cover|lay (pipes)\t6\t8\t1\n伐\tバツ|ハツ|カ|ボチ\tき.る|そむ.く|う.つ\tfell|strike|attack|punish\t6\t8\t1\n休\tキュウ\tやす.む|やす.まる|やす.める\trest|day off|retire|sleep\t6\t1\t5\n会\tカイ|エ\tあ.う|あ.わせる|あつ.まる\tmeeting|meet|party|association|interview\t6\t2\t4\n伝\tデン|テン\tつた.わる|つた.える|つた.う|つだ.う|-づた.い|つて\ttransmit|go along|walk along|follow|report\t6\t4\t3\n伯\tハク\t\tchief|count|earl|uncle|Brazil\t7\t8\t1\n伴\tハン|バン\tともな.う\tconsort|accompany|bring with|companion\t7\t8\t1\n伶\tレイ|リョウ\tわざおぎ\tactor\t7\t9\t1\n伸\tシン\tの.びる|の.ばす|の.べる|の.す\texpand|stretch|extend|lengthen|increase\t7\t8\t2\n伺\tシ\tうかが.う\tpay respects|visit|ask|inquire|question\t7\t8\t2\n似\tジ\tに.る|ひ.る\tbecoming|resemble|counterfeit|imitate|suitable\t7\t5\t3\n伽\tカ|ガ|キャ|ギャ\tとぎ\tnursing|attending|entertainer\t7\t9\t1\n佃\tテン|デン\tつくだ\tcultivated rice field\t7\t9\t\n但\tタン\tただ.し\thowever|but\t7\t8\t1\n位\tイ\tくらい|ぐらい\trank|grade|throne|crown|about\t7\t4\t3\n低\tテイ\tひく.い|ひく.める|ひく.まる\tlower|short|humble\t7\t4\t2\n住\tジュウ|ヂュウ|チュウ\tす.む|す.まう|-ず.まい\tdwell|reside|live|inhabit\t7\t3\t4\n佐\tサ\t\tassistant|help\t7\t4\t1\n佑\tユウ|ウ\tたす.ける\thelp|assist\t7\t9\t1\n体\tタイ|テイ\tからだ|かたち\tbody|substance|object|reality|counter for images\t7\t2\t4\n何\tカ\tなに|なん|なに-|なん-\twhat\t7\t2\t5\n余\tヨ\tあま.る|あま.り|あま.す|あんま.り\ttoo much|myself|surplus|other|remainder\t7\t5\t3\n佛\tブツ|フツ\tほとけ\tFrance\t7\t10\t\n作\tサク|サ\tつく.る|つく.り|-づく.り\tmake|production|prepare|build\t7\t2\t4\n佳\tカ\t\texcellent|beautiful|good|pleasing|skilled\t8\t8\t1\n併\tヘイ\tあわ.せる\tjoin|get together|unite|collective\t8\t8\t1\n使\tシ\tつか.う|つか.い|-つか.い|-づか.い\tuse|send on a mission|order|messenger|envoy\t8\t3\t4\n侃\tカン\tつよ.い\tstrong|just|righteous|peace-loving\t8\t9\t1\n來\tライ|タイ\tく.る|きた.る|きた.す|き.たす|き.たる\tcome|due|next|cause|become\t8\t10\t\n例\tレイ\tたと.える\texample|custom|usage|precedent\t8\t4\t3\n侍\tジ|シ\tさむらい|はべ.る\twaiter|samurai|wait upon|serve\t8\t8\t1\n侑\tユウ|ウ\tすす.める|たす.ける\turge to eat\t8\t9\t1\n供\tキョウ|ク|クウ|グ\tそな.える|とも|-ども\tsubmit|offer|present|serve (meal)|accompany\t8\t6\t3\n依\tイ|エ\tよ.る\treliant|depend on|consequently|therefore|due to\t8\t8\t2\n侠\tキョウ\tきゃん|おとこだて\ttomboy|chivalry\t8\t\t\n価\tカ|ケ\tあたい\tvalue|price\t8\t5\t1\n侮\tブ\tあなど.る|あなず.る\tscorn|despise|make light of|contempt\t8\t8\t1\n侯\tコウ\t\tmarquis|lord|daimyo\t9\t8\t1\n侵\tシン\tおか.す\tencroach|invade|raid|trespass|violate\t9\t8\t1\n侶\tリョ|ロ\tとも\tcompanion|follower\t9\t8\t\n便\tベン|ビン\tたよ.り\tconvenience|facility|excrement|feces|letter\t9\t4\t3\n係\tケイ\tかか.る|かかり|-がかり|かか.わる\tperson in charge|connection|duty|concern oneself\t9\t3\t3\n促\tソク\tうなが.す\tstimulate|urge|press|demand|incite\t9\t8\t1\n俄\tガ\tにわか\tsudden|abrupt|improvised\t9\t9\t\n俊\tシュン\t\tsagacious|genius|excellence\t9\t8\t1\n俐\tリ\tかしこ.い\tclever\t9\t9\t\n俗\tゾク\t\tvulgar|customs|manners|worldliness|mundane things\t9\t8\t1\n保\tホ|ホウ\tたも.つ\tprotect|guarantee|keep|preserve|sustain\t9\t5\t1\n俠\tキョウ|キャン\tおとこだて\tchivalrous person|chivalry|knight-errant|tomboy\t9\t9\t\n信\tシン\t\tfaith|truth|fidelity|trust\t9\t4\t3\n俣\t\tまた\tcrotch|thigh|groin|fork|junction\t9\t9\t\n修\tシュウ|シュ\tおさ.める|おさ.まる\tdiscipline|conduct oneself well|study|master\t10\t5\t1\n俱\tク\tともに\tall|together|accompany\t10\t9\t\n俳\tハイ\t\thaiku|actor\t10\t6\t1\n俵\tヒョウ\tたわら\tbag|bale|sack|counter for bags\t10\t5\t1\n俸\tホウ\t\tstipend|salary\t10\t8\t1\n俺\tエン\tおれ|われ\tI|myself\t10\t8\t\n倉\tソウ\tくら\tgodown|warehouse|storehouse|cellar|treasury\t10\t4\t1\n個\tコ|カ\t\tindividual|counter for articles\t10\t5\t2\n倍\tバイ\t\tdouble|twice|times|fold\t10\t3\t2\n倒\tトウ\tたお.れる|-だお.れ|たお.す|さかさま|さかさ|さかしま\toverthrow|fall|collapse|drop|break down\t10\t8\t3\n倖\tコウ\tしあわ.せ|さいわ.い\thappiness|luck\t10\t9\t1\n候\tコウ\tそうろう\tclimate|season|weather|wait for|expect\t10\t4\t3\n借\tシャク\tか.りる\tborrow|rent\t10\t4\t4\n倣\tホウ\tなら.う\temulate|imitate\t10\t8\t1\n値\tチ\tね|あたい\tprice|cost|value\t10\t6\t3\n倦\tケン\tあき.る|あぐ.む|あぐ.ねる|う.む|つか.れる\tlose interest in|tire of\t10\t9\t\n倫\tリン\t\tethics|companion\t10\t8\t1\n倭\tワ|イ\tやまと|したが.う\tYamato|ancient Japan\t10\t9\t1\n倶\tグ|ク\tとも.に\tboth|together|alike\t10\t\t\n倹\tケン\tつま.しい|つづまやか\tfrugal|economy|thrifty\t10\t8\t1\n偉\tイ\tえら.い\tadmirable|greatness|remarkable|conceited|famous\t12\t8\t3\n偏\tヘン\tかたよ.る\tpartial|side|left-side radical|inclining|biased\t11\t8\t1\n停\tテイ\tと.める|と.まる\thalt|stopping\t11\t4\t2\n健\tケン\tすこ.やか\thealthy|health|strength|persistence\t11\t4\t1\n偲\tサイ|シ\tしの.ぶ\trecollect|remember\t11\t9\t1\n側\tソク\tかわ|がわ|そば\tside|lean|oppose|regret\t11\t4\t3\n偵\tテイ\t\tspy\t11\t8\t1\n偶\tグウ\tたま\taccidentally|even number|couple|man & wife|same kind\t11\t8\t3\n偽\tギ|カ\tいつわ.る|にせ|いつわ.り\tfalsehood|lie|deceive|pretend|counterfeit\t11\t8\t1\n傀\tカイ\tおおき.い\tlarge\t12\t\t\n傍\tボウ\tかたわ.ら|わき|おか-|はた|そば\tbystander|side|besides|while|nearby\t12\t8\t1\n傑\tケツ\tすぐ.れる\tgreatness|excellence\t13\t8\t1\n傘\tサン\tかさ\tumbrella\t12\t8\t1\n備\tビ\tそな.える|そな.わる|つぶさ.に\tequip|provision|preparation\t12\t5\t3\n催\tサイ\tもよう.す|もよお.す\tsponsor|hold (a meeting)|give (a dinner)\t13\t8\t1\n傭\tヨウ|チョウ\tやと.う|あた.い|ひと.しい\temploy|hire\t13\t9\t\n傲\tゴウ\tおご.る|あなど.る\tbe proud\t13\t8\t\n傳\tテン|デン\tつた.わる|つた.える|つた.う|つて\tsummon|propagate|transmit\t13\t10\t\n債\tサイ\t\tbond|loan|debt\t13\t8\t1\n傷\tショウ\tきず|いた.む|いた.める\twound|hurt|injure|impair|pain\t13\t6\t1\n傾\tケイ\tかたむ.く|かたむ.ける|かたぶ.く|かた.げる|かし.げる\tlean|incline|tilt|trend|wane\t13\t8\t2\n僅\tキン|ゴン\tわず.か\ta wee bit\t13\t8\t\n働\tドウ\tはたら.く\twork|(kokuji)\t13\t4\t3\n像\tゾウ\t\tstatue|picture|image|figure|portrait\t14\t5\t2\n僕\tボク\tしもべ\tme|I (male)|servant|manservant\t14\t8\t1\n僚\tリョウ\t\tcolleague|official|companion\t14\t8\t1\n僞\tギ|カ\tいつわ.る|いつわ.り|にせ\tlie|falsehood|deceive|pretend\t14\t10\t\n僧\tソウ\t\tBuddhist priest|monk\t13\t8\t1\n價\tカ|ケ\tあたい\tprice|value\t15\t10\t\n儀\tギ\t\tceremony|rule|affair|case|a matter\t15\t8\t1\n億\tオク\t\thundred million|10**8\t15\t4\t2\n儉\tケン\tつま.しい|つづまやか\teconomy|thrifty\t15\t10\t\n儒\tジュ\t\tConfucian\t16\t8\t1\n償\tショウ\tつぐな.う\treparation|make up for|recompense|redeem\t17\t8\t1\n儡\tライ\t\tdefeat\t17\t\t\n優\tユウ|ウ\tやさ.しい|すぐ.れる|まさ.る\ttenderness|excel|surpass|actor|superiority\t17\t6\t3\n儲\tチョ\tもう.ける|もう.かる|もうけ|たくわ.える\tbe profitable|yield profit\t18\t9\t\n允\tイン\tじょう|まこと.に|ゆるす\tlicense|sincerity|permit\t4\t9\t1\n元\tゲン|ガン\tもと\tbeginning|former time|origin\t4\t2\t4\n兄\tケイ|キョウ\tあに\telder brother|big brother\t5\t2\t4\n充\tジュウ\tあ.てる|み.たす\tallot|fill\t6\t8\t1\n兆\tチョウ\tきざ.す|きざ.し\tportent|10**12|trillion|sign|omen\t6\t4\t2\n先\tセン\tさき|ま.ず\tbefore|ahead|previous|future|precedence\t6\t1\t5\n光\tコウ\tひか.る|ひかり\tray|light\t6\t2\t3\n克\tコク\tか.つ\tovercome|kindly|skillfully\t7\t8\t1\n免\tメン\tまぬか.れる|まぬが.れる\texcuse|dismissal\t8\t8\t1\n兎\tト|ツ\tうさぎ\trabbit|hare\t7\t9\t\n児\tジ|ニ|ゲイ\tこ|-こ|-っこ\tnewborn babe|child|young of animals\t7\t4\t2\n兒\tジ|ニ|ゲイ\tこ\tchild|young of animals\t8\t10\t\n党\tトウ\tなかま|むら\tparty|faction|clique\t10\t6\t2\n兜\tトウ|ト\tかぶと\thelmet|head piece\t11\t9\t\n入\tニュウ|ジュ\tい.る|-い.る|-い.り|い.れる|-い.れ|はい.る\tenter|insert\t2\t1\t5\n全\tゼン\tまった.く|すべ.て\twhole|entire|all|complete|fulfill\t6\t3\t3\n八\tハチ\tや|や.つ|やっ.つ|よう\teight|eight radical (no. 12)\t2\t1\t5\n公\tコウ|ク\tおおやけ\tpublic|prince|official|governmental\t4\t2\t4\n六\tロク|リク\tむ|む.つ|むっ.つ|むい\tsix\t4\t1\t5\n共\tキョウ\tとも|とも.に|-ども\ttogether|both|neither|all|and\t6\t4\t3\n兵\tヘイ|ヒョウ\tつわもの\tsoldier|private|troops|army|warfare\t7\t4\t2\n其\tキ|ギ|ゴ\tそれ|その\tthat\t8\t9\t\n具\tグ\tそな.える|つぶさ.に\ttool|utensil|means|possess|ingredients\t8\t3\t3\n典\tテン|デン\t\tcode|ceremony|law|rule\t8\t4\t1\n兼\tケン\tか.ねる|-か.ねる\tconcurrently|and|beforehand|in advance\t10\t8\t1\n内\tナイ|ダイ\tうち\tinside|within|between|among|house\t4\t2\t3\n円\tエン\tまる.い|まる|まど|まど.か|まろ.やか\tcircle|yen|round\t4\t1\t5\n冊\tサツ|サク\tふみ\ttome|counter for books|volume\t5\t6\t2\n再\tサイ|サ\tふたた.び\tagain|twice|second time\t6\t5\t2\n冒\tボウ\tおか.す\trisk|face|defy|dare|damage\t9\t8\t1\n冗\tジョウ\t\tsuperfluous|uselessness\t4\t8\t1\n写\tシャ|ジャ\tうつ.す|うつ.る|うつ-|うつ.し\tcopy|be photographed|describe\t5\t3\t4\n冠\tカン\tかんむり\tcrown|best|peerless\t9\t8\t1\n冥\tメイ|ミョウ\tくら.い\tdark\t10\t8\t\n冨\tフ|フウ\tと.む|とみ\tenrich|wealthy|abundant\t11\t10\t\n冬\tトウ\tふゆ\twinter\t5\t2\t4\n冴\tゴ|コ\tさ.える|こお.る|ひ.える\tbe clear|serene|cold|skilful\t7\t9\t1\n冶\tヤ\tい.る\tmelting|smelting\t7\t8\t1\n冷\tレイ\tつめ.たい|ひ.える|ひ.や|ひ.ややか|ひ.やす|ひ.やかす|さ.める|さ.ます\tcool|cold (beer, person)|chill\t7\t4\t3\n凄\tセイ|サイ\tさむ.い|すご.い|すさ.まじい\tuncanny|weird|threatening|horrible\t10\t8\t\n准\tジュン\t\tquasi-|semi-|associate\t10\t8\t1\n凉\tリョウ\tすず.しい|すず.む|すず.やか|うす.い|ひや.す|まことに\tnice and cool\t10\t10\t\n凌\tリョウ\tしの.ぐ\tendure|keep (rain)out|stave off|tide over|defy\t10\t9\t1\n凍\tトウ\tこお.る|こご.える|こご.る|い.てる|し.みる\tfrozen|congeal|refrigerate\t10\t8\t2\n凛\tリン\tきびし.い\tcold|strict|severe\t15\t9\t\n凜\tリン\tきびし.い\tcold|strict|severe\t15\t9\t1\n凝\tギョウ\tこ.る|こ.らす|こご.らす|こご.らせる|こご.る\tcongeal|freeze|stiff|be absorbed in\t16\t8\t1\n凡\tボン|ハン\tおよ.そ|おうよ.そ|すべ.て\tcommonplace|ordinary|mediocre\t3\t8\t1\n処\tショ\tところ|-こ|お.る\tdispose|manage|deal with|sentence|condemn\t5\t6\t3\n凧\t\tいかのぼり|たこ\tkite|(kokuji)\t5\t9\t\n凪\t\tなぎ|な.ぐ\tlull|calm|(kokuji)\t6\t9\t1\n凰\tコウ|オウ\tおおとり\tfemale phoenix bird\t11\t9\t\n凱\tガイ|カイ\tかちどき|やわらぐ\tvictory song\t12\t9\t1\n凶\tキョウ\t\tvillain|evil|bad luck|disaster\t4\t8\t1\n凸\tトツ\tでこ\tconvex|beetle brow|uneven\t5\t8\t1\n凹\tオウ\tくぼ.む|へこ.む|ぼこ\tconcave|hollow|sunken\t5\t8\t1\n出\tシュツ|スイ\tで.る|-で|だ.す|-だ.す|い.でる|い.だす\texit|leave|go out|come out|put out\t5\t1\t5\n函\tカン\tはこ|い.れる\tbox (archaic)\t8\t9\t\n刀\tトウ\tかたな|そり\tsword|saber|knife\t2\t2\t1\n刃\tジン|ニン\tは|やいば|き.る\tblade|sword|edge\t3\t8\t1\n分\tブン|フン|ブ\tわ.ける|わ.け|わ.かれる|わ.かる|わ.かつ\tpart|minute of time|segment|share|degree\t4\t2\t5\n切\tセツ|サイ\tき.る|-き.る|き.り|-き.り|-ぎ.り|き.れる|-き.れる|き.れ|-き.れ|-ぎ.れ\tcut|cutoff|be sharp\t4\t2\t4\n刈\tガイ|カイ\tか.る\treap|cut|clip|trim|prune\t4\t8\t1\n刊\tカン\t\tpublish|carve|engrave\t5\t5\t2\n刑\tケイ\t\tpunish|penalty|sentence|punishment\t6\t8\t1\n列\tレツ|レ\t\tfile|row|rank|tier|column\t6\t3\t3\n初\tショ\tはじ.め|はじ.めて|はつ|はつ-|うい-|-そ.める|-ぞ.め\tfirst time|beginning\t7\t4\t3\n判\tハン|バン\tわか.る\tjudgement|signature|stamp|seal\t7\t5\t3\n別\tベツ\tわか.れる|わ.ける\tseparate|branch off|diverge|fork|another\t7\t4\t4\n利\tリ\tき.く\tprofit|advantage|benefit\t7\t4\t3\n到\tトウ\tいた.る\tarrival|proceed|reach|attain|result in\t8\t8\t3\n制\tセイ\t\tsystem|law|rule\t8\t5\t3\n刷\tサツ\tす.る|-ず.り|-ずり|は.く\tprinting|print|brush\t8\t4\t2\n券\tケン\t\tticket\t8\t5\t2\n刹\tセチ|セツ|サツ\t\ttemple\t8\t8\t\n刺\tシ\tさ.す|さ.さる|さ.し|さし|とげ\tthorn|pierce|stab|prick|sting\t8\t8\t2\n刻\tコク\tきざ.む|きざ.み\tengrave|cut fine|chop|hash|mince\t8\t6\t3\n剃\tテイ\tまい|そ.る|す.る\tshave\t9\t\t\n則\tソク\tのっと.る\trule|follow|based on|model after\t9\t5\t2\n削\tサク\tけず.る|はつ.る|そ.ぐ\tplane|sharpen|whittle|pare|shave\t9\t8\t1\n前\tゼン\tまえ|-まえ\tin front|before\t9\t2\t5\n剖\tボウ\t\tdivide\t10\t8\t1\n剛\tゴウ\t\tsturdy|strength\t10\t8\t1\n剣\tケン\tつるぎ\tsabre|sword|blade|clock hand\t10\t8\t1\n剤\tザイ|スイ|セイ\tかる|けず.る\tdose|medicine|drug\t10\t8\t1\n剥\tハク|ホク\tへ.ぐ|へず.る|む.く|む.ける|は.がれる|は.ぐ|は.げる|は.がす\tcome off|peel|fade|discolor\t10\t8\t\n剩\tジョウ\tあまつさえ|あま.り|あま.る\tleftovers|residue|remains\t12\t10\t\n副\tフク\t\tvice-|assistant|aide|duplicate|copy\t11\t4\t2\n剰\tジョウ\tあまつさえ|あま.り|あま.る\tsurplus|besides\t11\t8\t1\n割\tカツ\tわ.る|わり|わ.り|わ.れる|さ.く\tproportion|comparatively|divide|cut|separate\t12\t6\t3\n創\tソウ|ショウ\tつく.る|はじ.める|きず|けず.しける\tgenesis|wound|injury|hurt|start\t12\t6\t1\n劇\tゲキ\t\tdrama|play\t15\t6\t2\n劉\tリュウ|ル\tころ.す\tweapon of war|logging axe|kill en masse|peeling (paint off a wall, etc)|sparse\t15\t9\t\n劍\tケン\tつるぎ\tsword\t15\t10\t\n力\tリョク|リキ|リイ\tちから\tpower|strength|strong|strain|bear up\t2\t1\t4\n功\tコウ|ク\tいさお\tachievement|merits|success|honor|credit\t5\t4\t1\n加\tカ\tくわ.える|くわ.わる\tadd|addition|increase|join|include\t5\t4\t3\n劣\tレツ\tおと.る\tinferiority|be inferior to|be worse\t6\t8\t1\n助\tジョ\tたす.ける|たす.かる|す.ける|すけ\thelp|rescue|assist\t7\t3\t3\n努\tド\tつと.める\ttoil|diligent|as much as possible\t7\t4\t3\n劫\tコウ|ゴウ|キョウ\tおびや.かす\tthreat|long ages\t7\t9\t\n励\tレイ\tはげ.む|はげ.ます\tencourage|be diligent|inspire\t7\t8\t1\n労\tロウ\tろう.する|いたわ.る|いた.ずき|ねぎら|つか.れる|ねぎら.う\tlabor|thank for|reward for|toil|trouble\t7\t4\t3\n効\tコウ\tき.く|ききめ|なら.う\tmerit|efficacy|efficiency|benefit\t8\t5\t2\n劾\tガイ\t\tcensure|criminal investigation\t8\t8\t1\n勁\tケイ\tつよ.い\tstrong\t9\t9\t1\n勃\tボツ|ホツ\tおこ.る|にわかに\tsuddenness|rise\t9\t8\t\n勅\tチョク\tいまし.める|みことのり\timperial order\t9\t8\t1\n勇\tユウ\tいさ.む\tcourage|cheer up|be in high spirits|bravery|heroism\t9\t4\t2\n勉\tベン\tつと.める\texertion|endeavour|encourage|strive|make effort\t10\t3\t4\n勒\tロク\tくつわ\thalter and bit\t11\t\t\n動\tドウ\tうご.く|うご.かす\tmove|motion|change|confusion|shift\t11\t3\t4\n勘\tカン\t\tintuition|perception|check|compare|sixth sense\t11\t8\t1\n務\tム\tつと.める\ttask|duties\t11\t5\t3\n勝\tショウ\tか.つ|-が.ち|まさ.る|すぐ.れる|かつ\tvictory|win|prevail|excel\t12\t3\t3\n募\tボ\tつの.る\trecruit|campaign|gather (contributions)|enlist|grow violent\t12\t8\t2\n勢\tセイ|ゼイ\tいきお.い|はずみ\tforces|energy|military strength\t13\t5\t2\n勤\tキン|ゴン\tつと.める|-づと.め|つと.まる|いそ.しむ\tdiligence|become employed|serve\t12\t6\t3\n勧\tカン|ケン\tすす.める\tpersuade|recommend|advise|encourage|offer\t13\t8\t1\n勲\tクン\tいさお\tmeritorious deed|merit\t15\t8\t1\n勳\tクン\tいさお\tmeritorious deed|merits|rank\t16\t10\t\n勺\tシャク\t\tladle|one tenth of a go|dip\t3\t9\t1\n勾\tコウ|ク\tかぎ|ま.がる\tbe bent|slope|capture\t4\t8\t\n勿\tモチ|ブツ|ボツ\tなか.れ|なし\tnot|must not|do not|be not\t4\t9\t\n匁\t\tもんめ|め\tmonme|3.75 grams|(kokuji)\t4\t9\t1\n匂\t\tにお.う|にお.い|にお.わせる\tfragrant|stink|glow|insinuate|(kokuji)\t4\t8\t\n包\tホウ\tつつ.む|くる.む\twrap|pack up|cover|conceal\t5\t4\t2\n化\tカ|ケ\tば.ける|ば.かす|ふ.ける|け.する\tchange|take the form of|influence|enchant|delude\t4\t3\t3\n北\tホク\tきた\tnorth\t5\t2\t5\n匠\tショウ\tたくみ\tartisan|workman|carpenter\t6\t8\t1\n匡\tキョウ|オウ\tすく.う|ただ.す\tcorrect|save|assist\t6\t9\t1\n匹\tヒツ\tひき\tequal|head|counter for small animals|roll of cloth\t4\t8\t2\n区\tク|オウ|コウ\t\tward|district\t4\t3\t2\n医\tイ\tい.やす|い.する|くすし\tdoctor|medicine\t7\t3\t4\n匿\tトク\tかくま.う\thide|shelter|shield\t10\t8\t1\n十\tジュウ|ジッ|ジュッ\tとお|と|そ\tten\t2\t1\t5\n千\tセン\tち\tthousand\t3\t1\t5\n升\tショウ\tます\tmeasuring box|1.8 liter\t4\t8\t1\n午\tゴ\tうま\tnoon|sign of the horse|11AM-1PM|seventh sign of Chinese zodiac\t4\t2\t5\n半\tハン\tなか.ば\thalf|middle|odd number|semi-|part-\t5\t2\t5\n卑\tヒ\tいや.しい|いや.しむ|いや.しめる\tlowly|base|vile|vulgar\t9\t8\t1\n卒\tソツ|シュツ\tそっ.する|お.える|お.わる|ついに|にわか\tgraduate|soldier|private|die\t8\t4\t2\n卓\tタク\t\teminent|table|desk|high\t8\t8\t1\n協\tキョウ\t\tco-|cooperation\t8\t4\t2\n南\tナン|ナ\tみなみ\tsouth\t9\t2\t5\n単\tタン\tひとえ\tsimple|one|single|merely\t9\t4\t3\n博\tハク|バク\t\tDr.|command|esteem|win acclaim|Ph.D.\t12\t4\t1\n卜\tボク\tうらな.う|うらない\tdivining|fortune-telling|divination or katakana to radical (no. 25)\t2\t9\t\n占\tセン\tし.める|うらな.う\tfortune-telling|divining|forecasting|occupy|hold\t5\t8\t2\n卯\tボウ|モウ\tう\tsign of the hare or rabbit|fourth sign of Chinese zodiac|5-7AM|east\t5\t9\t1\n印\tイン\tしるし|-じるし|しる.す\tstamp|seal|mark|imprint|symbol\t6\t4\t2\n危\tキ\tあぶ.ない|あや.うい|あや.ぶむ\tdangerous|fear|uneasy\t6\t6\t3\n即\tソク\tつ.く|つ.ける|すなわ.ち\tinstant|namely|as is|conform|agree\t7\t8\t1\n却\tキャク\tかえ.って|しりぞ.く|しりぞ.ける\tinstead|on the contrary|rather|step back|withdraw\t7\t8\t1\n卵\tラン\tたまご\tegg|ovum|spawn|roe\t7\t6\t2\n卷\tカン|ケン\tま.く|まき\tvolume|book|part\t8\t10\t\n卸\tシャ\tおろ.す|おろし|おろ.し\twholesale\t9\t8\t1\n卽\tソク|ショク\tつく|すなわち|もし\tpromptly\t9\t10\t\n卿\tケイ|キョウ\tきみ\tyou|lord|secretary|state minister\t12\t9\t\n厄\tヤク\t\tunlucky|misfortune|bad luck|disaster\t4\t8\t1\n厘\tリン\t\trin|1/10 sen|1/10 bu\t9\t8\t1\n厚\tコウ\tあつ.い|あか\tthick|heavy|rich|kind|cordial\t9\t5\t2\n原\tゲン\tはら\tmeadow|original|primitive|field|plain\t10\t2\t3\n厨\tシュウ|ズ|チュ|チュウ\tくりや\tkitchen\t12\t9\t\n厩\tキュウ\tうまや\tbarn|stable\t13\t9\t\n厳\tゲン|ゴン\tおごそ.か|きび.しい|いか.めしい|いつくし\tstern|strictness|severity|rigidity\t17\t6\t1\n去\tキョ|コ\tさ.る|-さ.る\tgone|past|quit|leave|elapse\t5\t3\t4\n参\tサン|シン\tまい.る|まい-|まじわる|みつ\tnonplussed|three (in documents)|going|coming|visiting\t8\t4\t3\n又\tユウ\tまた|また-|また.の-\tor again|furthermore|on the other hand\t2\t8\t1\n叉\tサ|シャ|サイ\tまた\tfork in road|crotch\t3\t9\t\n及\tキュウ\tおよ.ぶ|およ.び|および|およ.ぼす\treach out|exert|exercise|cause\t3\t8\t1\n友\tユウ\tとも\tfriend\t4\t2\t5\n双\tソウ\tふた|たぐい|ならぶ|ふたつ\tpair|set|comparison|counter for pairs\t4\t8\t2\n反\tハン|ホン|タン|ホ\tそ.る|そ.らす|かえ.す|かえ.る|-かえ.る\tanti-\t4\t3\t3\n収\tシュウ\tおさ.める|おさ.まる\tincome|obtain|reap|pay|supply\t5\t6\t3\n叔\tシュク\t\tuncle|youth\t8\t8\t1\n取\tシュ\tと.る|と.り|と.り-|とり|-ど.り\ttake|fetch|take up\t8\t3\t3\n受\tジュ\tう.ける|-う.け|う.かる\taccept|undergo|answer (phone)|take|get\t8\t3\t3\n叙\tジョ\tつい.ず|ついで\tconfer|relate|narrate|describe\t9\t8\t1\n叡\tエイ\tあき.らか\tintelligence|imperial\t16\t9\t1\n叢\tソウ|ス\tくさむら|むら.がる|むら\tplexus|clump of bushes|thicket\t18\t9\t\n口\tコウ|ク\tくち\tmouth\t3\t1\t4\n古\tコ\tふる.い|ふる-|-ふる.す\told\t5\t2\t4\n句\tク\t\tphrase|clause|sentence|passage|paragraph\t5\t5\t1\n叩\tコウ\tたた.く|はた.く|すぎ\tstrike|beat|kow tow|hit|thrash\t5\t\t\n只\tシ\tただ\tonly|free|in addition\t5\t9\t1\n叫\tキョウ\tさけ.ぶ\tshout|exclaim|yell\t6\t8\t2\n召\tショウ\tめ.す\tseduce|call|send for|wear|put on\t5\t8\t2\n可\tカ|コク\t-べ.き|-べ.し\tcan|passable|mustn't|should not|do not\t5\t5\t3\n台\tダイ|タイ\tうてな|われ|つかさ\tpedestal|a stand|counter for machines and vehicles\t5\t2\t4\n叱\tシツ|シチ\tしか.る\tscold|reprove\t5\t8\t\n史\tシ\t\thistory|chronicle\t5\t4\t2\n右\tウ|ユウ\tみぎ\tright\t5\t1\t5\n叶\tキョウ\tかな.える|かな.う\tgrant|answer\t5\t9\t1\n号\tゴウ\tさけ.ぶ|よびな\tnickname|number|item|title|pseudonym\t5\t3\t3\n司\tシ\tつかさど.る\tdirector|official|govt office|rule|administer\t5\t4\t1\n各\tカク\tおのおの\teach|every|either\t6\t4\t2\n合\tゴウ|ガッ|カッ\tあ.う|-あ.う|あ.い|あい-|-あ.い|-あい|あ.わす|あ.わせる|-あ.わせる\tfit|suit|join|0.1\t6\t2\t3\n吉\tキチ|キツ\tよし\tgood luck|joy|congratulations\t6\t8\t1\n吊\tチョウ\tつ.る|つる.す\tsuspend|hang|wear (sword)\t6\t\t\n同\tドウ\tおな.じ\tsame|agree|equal\t6\t2\t4\n名\tメイ|ミョウ\tな|-な\tname|noted|distinguished|reputation\t6\t1\t5\n后\tコウ|ゴ\tきさき\tempress|queen|after|behind|back\t6\t6\t1\n吏\tリ\t\tofficer|an official\t6\t8\t1\n吐\tト\tは.く|つ.く\tspit|vomit|belch|confess|tell (lies)\t6\t8\t1\n向\tコウ\tむ.く|む.い|-む.き|む.ける|-む.け|む.かう|む.かい|む.こう|む.こう-|むこ|むか.い\tyonder|facing|beyond|confront|defy\t6\t3\t3\n君\tクン\tきみ|-ぎみ\tmister|you|ruler|male name suffix\t7\t3\t3\n吞\tドン|トン|テン\tのむ\tswallow|absorb|annex|engulf\t7\t9\t\n吟\tギン\t\tversify|singing|recital\t7\t8\t1\n吠\tハイ|ベイ\tほえ.る|ほ.える\tbark|howl|cry\t7\t\t\n否\tヒ\tいな|いや\tnegate|no|noes|refuse|decline\t7\t6\t3\n含\tガン\tふく.む|ふく.める\tcontain|include|hold in the mouth|bear in mind|understand\t7\t8\t2\n吸\tキュウ\tす.う\tsuck|imbibe|inhale|sip\t6\t6\t3\n吹\tスイ\tふ.く\tblow|breathe|puff|emit|smoke\t7\t8\t3\n吻\tフン|ブン\tくちわき|くちさき\tproboscis\t7\t9\t\n吾\tゴ\tわれ|わが-|あ-\tI|my|our|one's own\t7\t9\t\n呂\tロ|リョ\tせぼね\tspine|backbone\t7\t8\t1\n呆\tホウ\tほけ.る|ぼ.ける|あき.れる|おろか\tbe amazed|disgusted|shocked\t7\t\t\n呈\tテイ\t\tdisplay|offer|present|send|exhibit\t7\t8\t1\n呉\tゴ\tく.れる|くれ\tgive|do something for|kingdom of Wu\t7\t8\t1\n告\tコク\tつ.げる\trevelation|tell|inform|announce\t7\t4\t3\n周\tシュウ\tまわ.り\tcircumference|circuit|lap\t8\t4\t2\n呪\tジュ|シュ|シュウ|ズ\tまじな.う|のろ.い|まじな.い|のろ.う\tspell|curse|charm|malediction\t8\t8\t\n味\tミ\tあじ|あじ.わう\tflavor|taste\t8\t3\t4\n呼\tコ\tよ.ぶ\tcall|call out to|invite\t8\t6\t3\n命\tメイ|ミョウ\tいのち\tfate|command|decree|destiny|life\t8\t3\t3\n咆\tホウ\tほ.える\tbark|roar|get angry\t8\t\t\n和\tワ|オ|カ\tやわ.らぐ|やわ.らげる|なご.む|なご.やか|あ.える\tharmony|Japanese style|peace|soften|Japan\t8\t3\t3\n咬\tコウ|ヨウ\tか.む\tbite|gnaw|chew|gear with|dash against\t9\t\t\n咲\tショウ\tさ.く|-ざき\tblossom|bloom\t9\t8\t2\n咳\tカイ|ガイ\tせ.く|しわぶ.く|せき|しわぶき\tcough|clear throat\t9\t\t\n咽\tイン|エン|エツ\tむせ.ぶ|むせ.る|のど|の.む\tthroat|choked|smothered|stuffy\t9\t8\t\n哀\tアイ\tあわ.れ|あわ.れむ|かな.しい\tpathetic|grief|sorrow|pathos|pity\t9\t8\t1\n品\tヒン|ホン\tしな\tgoods|refinement|dignity|article|counter for meal courses\t9\t3\t4\n哉\tサイ\tかな|や\thow|what|alas|question mark|exclamation mark\t9\t9\t1\n員\tイン\t\temployee|member|number|the one in charge\t10\t3\t4\n哨\tショウ\tみはり\tscout|sentinel\t10\t9\t\n哩\tリ\tまいる\tmile\t10\t9\t\n哮\tコウ\tた.ける|ほ.える\troar|howl|growl|bellow\t10\t\t\n哲\tテツ\tさとい|あきらか\tphilosophy|clear\t10\t8\t1\n哺\tホ\tはぐく.む|ふく.む\tnurse|suckle\t10\t8\t\n唄\tバイ\tうた|うた.う\tsong|ballad\t10\t8\t1\n唆\tサ\tそそ.る|そそのか.す\ttempt|seduce|instigate|promote\t10\t8\t1\n唇\tシン\tくちびる\tlips\t10\t8\t1\n唐\tトウ\tから\tT'ang|China|foreign\t10\t8\t\n唯\tユイ|イ\tただ\tsolely|only|merely|simply\t11\t8\t1\n唱\tショウ\tとな.える\tchant|recite|call upon|yell\t11\t4\t1\n唾\tダ|タ\tつば|つばき\tsaliva|sputum\t11\t8\t\n啄\tタク|ツク|トク\tついば.む|つつ.く\tpeck|pick up\t10\t9\t1\n商\tショウ\tあきな.う\tmake a deal|selling|dealing in|merchant\t11\t3\t3\n問\tモン\tと.う|と.い|とん\tquestion|ask|problem\t11\t3\t4\n啓\tケイ\tひら.く|さと.す\tdisclose|open|say\t11\t8\t1\n善\tゼン\tよ.い|い.い|よ.く|よし.とする\tvirtuous|good|goodness\t12\t6\t1\n喉\tコウ\tのど\tthroat|voice\t12\t8\t\n喋\tチョウ|トウ\tしゃべ.る|ついば.む\ttalk|chat|chatter\t12\t9\t\n喚\tカン\tわめ.く\tyell|cry|call|scream|summon\t12\t8\t1\n喜\tキ\tよろこ.ぶ|よろこ.ばす\trejoice|take pleasure in\t12\t4\t3\n喝\tカツ\t\thoarse|scold\t11\t8\t1\n喧\tケン\tやかま.しい|かまびす.しい\tnoisy|boisterous\t12\t9\t\n喩\tユ\tたと.える|さと.す\tmetaphor|compare\t12\t8\t\n喪\tソウ\tも\tmiss|mourning\t12\t8\t1\n喫\tキツ\tの.む\tconsume|eat|drink|smoke|receive (a blow)\t12\t8\t2\n喬\tキョウ\tたか.い\thigh|boasting\t12\t9\t1\n單\tタン\tひとえ\tone|single|simple\t12\t10\t\n喰\t\tく.う|く.らう\teat|drink|receive (a blow)|(kokuji)\t12\t9\t\n営\tエイ\tいとな.む|いとな.み\toccupation|camp|perform|build|conduct (business)\t12\t5\t2\n嗅\tキュウ\tか.ぐ\tsmell|sniff|scent\t13\t8\t\n嗣\tシ\t\their|succeed\t13\t8\t1\n嘆\tタン\tなげ.く|なげ.かわしい\tsigh|lament|moan|grieve|sigh of admiration\t13\t8\t1\n嘉\tカ\tよみ.する|よい\tapplaud|praise|esteem|happy|auspicious\t14\t9\t1\n嘔\tオウ|ク\tは.く|むかつ.く|うた.う\tvomit|nauseated\t14\t\t\n嘗\tショウ|ジョウ\tかつ.て|こころ.みる|な.める\tonce|before|formerly|ever|never\t14\t9\t\n嘘\tキョ|コ\tうそ|ふ.く\tlie|falsehood\t14\t\t\n嘩\tカ|ケ\tかまびす.しい\tnoisy\t13\t9\t\n嘱\tショク\tしょく.する|たの.む\tentrust|request|send a message\t15\t8\t1\n嘲\tチョウ|トウ\tあざけ.る\tridicule|insult\t15\t8\t\n噂\tソン\tうわさ\trumor|gossip|hearsay\t15\t9\t\n噌\tソウ|ショウ|ソ\tかまびす.しい\tboisterous\t15\t9\t\n噛\tコウ|ゴウ\tか.む|か.じる\tchew|bite|gnaw\t15\t\t\n器\tキ\tうつわ\tutensil|vessel|receptacle|implement|instrument\t15\t4\t1\n噴\tフン\tふ.く\terupt|spout|emit|flush out\t15\t8\t1\n嚇\tカク\tおど.す\tmenacing|dignity|majesty|threaten\t17\t8\t1\n嚢\tノウ|ドウ\tふくろ\tpouch|purse|bag\t18\t\t\n嚴\tゲン|ゴン\tおごそ.か|きび.しい|いか.めしい|いつくし\tstrictness|severity|rigidity\t20\t10\t\n囚\tシュウ\tとら.われる\tcaptured|criminal|arrest|catch\t5\t8\t1\n四\tシ\tよ|よ.つ|よっ.つ|よん\tfour\t5\t1\t5\n回\tカイ|エ\tまわ.る|-まわ.る|-まわ.り|まわ.す|-まわ.す|まわ.し-|-まわ.し|もとお.る|か.える\t-times|round|game|revolve|counter for occurrences\t6\t2\t3\n因\tイン\tよ.る|ちな.む\tcause|factor|be associated with|depend on|be limited to\t6\t5\t3\n団\tダン|トン\tかたまり|まる.い\tgroup|association\t6\t5\t2\n困\tコン\tこま.る\tquandary|become distressed|annoyed\t7\t6\t3\n囲\tイ\tかこ.む|かこ.う|かこ.い\tsurround|besiege|store|paling|enclosure\t7\t4\t2\n図\tズ|ト\tえ|はか.る\tmap|drawing|plan|extraordinary|audacious\t7\t2\t4\n固\tコ\tかた.める|かた.まる|かた.まり|かた.い\tharden|set|clot|curdle\t8\t4\t2\n国\tコク\tくに\tcountry\t8\t2\t5\n圃\tホ|フ\tはたけ|にわ\tgarden|field\t10\t9\t\n圈\tケン\tかこ.い\tsphere|circle|radius|range\t11\t10\t\n國\tコク\tくに\tcountry\t11\t10\t\n圏\tケン\tかこ.い\tsphere|circle|radius|range\t12\t8\t1\n園\tエン\tその\tpark|garden|yard|farm\t13\t2\t3\n圓\tエン\tまる.い|まる|まど|まど.か|まろ.やか\tyen|circle|round\t13\t10\t\n團\tダン|トン\tかたまり|まる.い\tassociation\t14\t10\t\n土\tド|ト\tつち\tsoil|earth|ground|Turkey\t3\t1\t5\n圧\tアツ|エン|オウ\tお.す|へ.す|おさ.える|お.さえる\tpressure|push|overwhelm|oppress|dominate\t5\t5\t2\n在\tザイ\tあ.る\texist|outskirts|suburbs|located in\t6\t5\t3\n圭\tケイ|ケ\t\tsquare jewel|corner|angle|edge\t6\t9\t1\n地\tチ|ジ\t\tground|earth\t6\t2\t4\n坂\tハン\tさか\tslope|incline|hill\t7\t3\t2\n均\tキン\tなら.す\tlevel|average\t7\t5\t2\n坊\tボウ|ボッ\t\tboy|priest's residence|priest\t7\t8\t\n坐\tザ|サ\tすわ.る|おわす|そぞろに|まします\tsit\t7\t9\t\n坑\tコウ\t\tpit|hole\t7\t8\t1\n坦\tタン\tたいら\tlevel|wide\t8\t9\t\n坪\tヘイ\tつぼ\ttwo-mat area|approx. thirty-six sq ft\t8\t8\t1\n垂\tスイ\tた.れる|た.らす|た.れ|-た.れ|なんなんと.す\tdroop|suspend|hang|slouch\t8\t6\t1\n型\tケイ\tかた|-がた\tmould|type|model\t9\t4\t2\n垢\tコウ|ク\tあか|はじ\tdirt|grime|earwax\t9\t\t\n垣\tエン\tかき\thedge|fence|wall\t9\t8\t1\n埋\tマイ\tう.める|う.まる|う.もれる|うず.める|うず.まる|い.ける\tbury|be filled up|embedded\t10\t8\t2\n城\tジョウ|セイ\tしろ\tcastle\t9\t6\t2\n埜\tヤ|ショ\tの\topen country|field|wilderness\t11\t10\t\n域\tイキ\t\trange|region|limits|stage|level\t11\t6\t2\n埴\tショク\tはに|へな\tclay\t11\t9\t\n執\tシツ|シュウ\tと.る\ttenacious|take hold|grasp|take to heart\t11\t8\t1\n培\tバイ\tつちか.う\tcultivate|foster\t11\t8\t1\n基\tキ\tもと|もとい\tfundamentals|radical (chem)|counter for machines|foundation\t11\t5\t1\n埼\tキ\tさき|さい|みさき\tcape|spit|promontory\t11\t4\t\n堀\tクツ\tほり\tditch|moat|canal\t11\t8\t1\n堂\tドウ\t\tpublic chamber|hall\t11\t4\t4\n堅\tケン\tかた.い|-がた.い\tstrict|hard|solid|tough|tight\t12\t8\t1\n堆\tタイ|ツイ\tうずたか.い\tpiled high\t11\t8\t\n堕\tダ\tお.ちる|くず.す|くず.れる\tdegenerate|descend to|lapse into\t11\t8\t1\n堤\tテイ\tつつみ\tdike|bank|embankment\t12\t8\t1\n堪\tカン|タン\tた.える|たま.る|こら.える|こた.える\twithstand|endure|support|resist\t12\t8\t1\n堯\tギョウ\tたか.い\thigh|far\t12\t9\t\n堰\tエン\tせき|せ.く\tdam|prevent|stop up\t12\t9\t\n報\tホウ\tむく.いる\treport|news|reward|retribution\t12\t5\t3\n場\tジョウ|チョウ\tば\tlocation|place\t12\t2\t4\n堵\tト\tかき\tfence|railing|enclosure\t12\t9\t\n堺\tカイ\tさかい\tworld\t12\t9\t\n塀\tヘイ|ベイ\t\tfence|wall|(kokuji)\t12\t8\t1\n塁\tルイ|ライ|スイ\tとりで\tbases|fort|rampart|walls|base(ball)\t12\t8\t1\n塊\tカイ|ケ\tかたまり|つちくれ\tclod|lump|chunk|clot|mass\t13\t8\t1\n塑\tソ\tでく\tmodel|molding\t13\t8\t1\n塔\tトウ\t\tpagoda|tower|steeple\t12\t8\t2\n塗\tト\tぬ.る|ぬ.り|まみ.れる\tpaint|plaster|daub|smear|coating\t13\t8\t2\n塙\tカク|コウ\tはなわ|かた.い\tprojecting tableland or mountain\t13\t9\t\n塚\tチョウ\tつか|-づか\thillock|mound\t12\t8\t1\n塞\tソク|サイ\tふさ.ぐ|とりで|み.ちる\tclose|shut|cover|block|obstruct\t13\t8\t\n塡\tテン|チン\tはま.る|うず.める|は.める|ふさ.ぐ\tfill in|fill up|make good\t13\t8\t\n塩\tエン\tしお\tsalt\t13\t4\t2\n填\tテン|チン\tは.まる|は.める|うず.める|しず.める|ふさ.ぐ\tfill in\t13\t\t\n塵\tチン|ジン\tちり|ごみ\tdust|trash|garbage\t14\t\t\n塾\tジュク\t\tcram school|private school\t14\t8\t1\n境\tキョウ|ケイ\tさかい\tboundary|border|region\t14\t5\t2\n墓\tボ\tはか\tgrave|tomb\t13\t5\t1\n増\tゾウ\tま.す|ま.し|ふ.える|ふ.やす\tincrease|add|augment|gain|promote\t14\t5\t3\n墜\tツイ\tお.ちる|お.つ\tcrash|fall (down)\t14\t8\t1\n增\tゾウ|ソウ\tます|ふえる|ふやす\tincrease|add to|augment\t15\t10\t\n墨\tボク\tすみ\tblack ink|India ink|ink stick|Mexico\t14\t8\t1\n墳\tフン\t\ttomb|mound\t15\t8\t1\n墾\tコン\tは.る|ひら.く\tground-breaking|open up farmland\t16\t8\t1\n壁\tヘキ\tかべ\twall|lining (stomach)|fence\t16\t8\t1\n壇\tダン|タン\t\tpodium|stage|rostrum|terrace\t16\t8\t1\n壊\tカイ|エ\tこわ.す|こわ.れる|やぶ.る\tdemolition|break|destroy\t16\t8\t1\n壌\tジョウ\tつち\tlot|earth|soil\t16\t8\t1\n壕\tコウ|ゴウ\tほり\ttrench|dugout|air raid shelter\t17\t9\t\n壘\tルイ|ライ|スイ\tとりで\tfort|rampart|walls|base(ball)\t18\t10\t\n壞\tカイ|エ\tこわ.す|こわ.れる|やぶ.る\tdemolition|break|destroy\t19\t10\t\n士\tシ\tさむらい\tgentleman|scholar|samurai|samurai radical (no. 33)\t3\t4\t1\n壬\tニン|ジン|イ\tみずのえ\t9th calendar sign\t4\t9\t\n壮\tソウ\tさかん\trobust|manhood|prosperity\t6\t8\t1\n壯\tソウ\tさかん\tbig|large|robust|name of tribe\t7\t10\t\n声\tセイ|ショウ\tこえ|こわ-\tvoice\t7\t2\t3\n壱\tイチ|イツ\tひとつ\tone (in documents)\t7\t8\t1\n売\tバイ\tう.る|う.れる\tsell\t7\t2\t4\n壺\tコ\tつぼ\tjar|pot\t12\t\t\n壽\tジュ|ス|シュウ\tことぶき|ことぶ.く|ことほ.ぐ\tlongevity|congratulations\t14\t10\t\n変\tヘン\tか.わる|か.わり|か.える\tunusual|change|strange\t9\t4\t3\n夏\tカ|ガ|ゲ\tなつ\tsummer\t10\t2\t4\n夕\tセキ\tゆう\tevening\t3\t1\t4\n外\tガイ|ゲ\tそと|ほか|はず.す|はず.れる|と-\toutside\t5\t2\t5\n多\tタ\tおお.い|まさ.に|まさ.る\tmany|frequent|much\t6\t2\t4\n夜\tヤ\tよ|よる\tnight|evening\t8\t2\t4\n夢\tム|ボウ\tゆめ|ゆめ.みる|くら.い\tdream|vision|illusion\t13\t5\t3\n大\tダイ|タイ\tおお-|おお.きい|-おお.いに\tlarge|big\t3\t1\t5\n天\tテン\tあまつ|あめ|あま-\theavens|sky|imperial\t4\t1\t5\n太\tタイ|タ\tふと.い|ふと.る\tplump|thick|big around\t4\t2\t3\n夫\tフ|フウ|ブ\tおっと|それ\thusband|man\t4\t4\t3\n央\tオウ\t\tcenter|middle\t5\t3\t2\n失\tシツ\tうしな.う|う.せる\tlose|error|fault|disadvantage|loss\t5\t4\t3\n夷\tイ\tえびす|えみし|ころ.す|たい.らげる\tbarbarian|savage|Ainu\t6\t9\t\n夾\tキョウ|コウ\tはさ.む\tinsert between\t7\t\t\n奄\tエン\tおお.う|たちまち\tcover|suffocate|obstruct\t8\t9\t\n奇\tキ\tく.しき|あや.しい|くし|めずら.しい\tstrange|strangeness|curiosity\t8\t8\t1\n奈\tナ|ナイ|ダイ\tいかん|からなし\tNara|what?\t8\t4\t1\n奉\tホウ|ブ\tたてまつ.る|まつ.る|ほう.ずる\tobservance|offer|present|dedicate\t8\t8\t1\n奎\tケイ|キ\t\tstar|god of literature\t9\t9\t1\n奏\tソウ\tかな.でる\tplay music|speak to a ruler|complete\t9\t6\t1\n契\tケイ\tちぎ.る\tpledge|promise|vow\t9\t8\t1\n奔\tホン\tはし.る\trun|bustle\t8\t8\t1\n套\tトウ\tかさ.ねる\taccumulate|big and long|hackneyed\t10\t9\t\n奥\tオウ\tおく|おく.まる|くま\theart|interior\t12\t8\t2\n奧\tオウ|オク\tおく.まる|くま\theart|interior\t13\t10\t\n奨\tショウ|ソウ\tすす.める\texhort|urge|encourage\t13\t8\t1\n奪\tダツ\tうば.う\trob|take by force|snatch away|dispossess|plunder\t14\t8\t1\n奬\tショウ|ソウ\tすす.める\tprize|reward|give award to\t14\t10\t\n奮\tフン\tふる.う\tstirred up|be invigorated|flourish\t16\t6\t1\n女\tジョ|ニョ|ニョウ\tおんな|め\twoman|female\t3\t1\t5\n奴\tド\tやつ|やっこ\tguy|slave|manservant|fellow\t5\t8\t1\n好\tコウ\tこの.む|す.く|よ.い|い.い\tfond|pleasing|like something\t6\t4\t3\n如\tジョ|ニョ\tごと.し\tlikeness|like|such as|as if|better\t6\t8\t1\n妃\tヒ\tきさき\tqueen|princess\t6\t8\t1\n妄\tモウ|ボウ\tみだ.りに\tdelusion|unnecessarily|without authority|reckless\t6\t8\t1\n妊\tニン|ジン\tはら.む|みごも.る\tpregnancy\t7\t8\t1\n妓\tギ|キ\tわざおぎ|うたいめ\tstretch|singing girl|geisha|prostitute\t7\t\t\n妖\tヨウ\tあや.しい|なま.めく|わざわ.い\tattractive|bewitching|calamity\t7\t8\t\n妙\tミョウ|ビョウ\tたえ\texquisite|strange|queer|mystery|miracle\t7\t8\t1\n妥\tダ\t\tgentle|peace|depravity\t7\t8\t1\n妨\tボウ\tさまた.げる\tdisturb|prevent|hamper|obstruct\t7\t8\t1\n妬\tト|ツ\tねた.む|そね.む|つも.る|ふさ.ぐ\tjealous|envy\t8\t8\t\n妹\tマイ\tいもうと\tyounger sister\t8\t2\t4\n妻\tサイ\tつま\twife|spouse\t8\t5\t3\n姉\tシ\tあね|はは\telder sister\t8\t2\t4\n始\tシ\tはじ.める|-はじ.める|はじ.まる\tcommence|begin\t8\t3\t4\n姐\tソ|シャ\tあね|ねえさん\telder sister|maidservant\t8\t\t\n姑\tコ\tしゅうとめ|しゅうと|おば|しばらく\tmother-in-law\t8\t\t\n姓\tセイ|ショウ\t\tsurname\t8\t8\t2\n委\tイ\tゆだ.ねる\tcommittee|entrust to|leave to|devote|discard\t8\t3\t2\n姥\tボ|モ\tうば\told woman\t9\t9\t\n姦\tカン|ケン\tかん.する|かしま.しい|みだら\twicked|mischief|seduce|rape|noisy\t9\t\t\n姪\tテツ|チツ|ジチ|イツ|イチ\tめい|おい\tniece\t9\t9\t\n姫\tキ\tひめ|ひめ-\tprincess\t10\t8\t1\n姻\tイン\t\tmatrimony|marry\t9\t8\t1\n姿\tシ\tすがた\tfigure|form|shape\t9\t6\t1\n威\tイ\tおど.す|おど.し|おど.かす\tintimidate|dignity|majesty|menace|threaten\t9\t8\t1\n娃\tア|アイ|ワ\tうつく.しい\tbeautiful\t9\t9\t\n娘\tジョウ\tむすめ|こ\tdaughter|girl\t10\t8\t3\n娠\tシン\t\twith child|pregnancy\t10\t8\t1\n娩\tベン\t\tbear (children)\t10\t9\t\n娯\tゴ\t\trecreation|pleasure\t10\t8\t1\n娼\tショウ\tあそびめ\tprostitute\t11\t\t\n婁\tル|ロウ\tつな.ぐ|ひ.く\tfrequently|tie\t11\t\t\n婆\tバ\tばば|ばあ\told woman|grandma|wet nurse\t11\t8\t1\n婚\tコン\t\tmarriage\t11\t8\t3\n婢\tヒ\tはしため\tmaidservant\t11\t\t\n婦\tフ\tよめ\tlady|woman|wife|bride\t11\t5\t3\n婿\tセイ\tむこ\tbridegroom|son-in-law\t12\t8\t1\n媒\tバイ\tなこうど\tmediator|go-between\t12\t8\t1\n媚\tビ\tこ.びる\tflatter|humor|flirt\t12\t\t\n媛\tエン\tひめ\tbeautiful woman|princess\t12\t4\t1\n嫁\tカ\tよめ|とつ.ぐ|い.く|ゆ.く\tmarry into|bride\t13\t8\t1\n嫉\tシツ\tそね.む|ねた.む|にく.む\tjealous|envy\t13\t8\t\n嫌\tケン|ゲン\tきら.う|きら.い|いや\tdislike|detest|hate\t13\t8\t1\n嫡\tチャク|テキ\t\tlegitimate wife|direct descent (non-bastard)\t14\t8\t1\n嬉\tキ\tうれ.しい|たの.しむ\tglad|pleased|rejoice\t15\t9\t1\n嬢\tジョウ\tむすめ\tlass|girl|Miss|daughter\t16\t8\t1\n嬪\tヒン\tひめ\tbride|marriage\t17\t\t\n孃\tジョウ\tむすめ\tgirl|Miss|daughter\t20\t10\t\n子\tシ|ス|ツ\tこ|-こ|ね\tchild|sign of the rat|11PM-1AM|first sign of Chinese zodiac\t3\t1\t5\n孔\tコウ|ク\tあな\tcavity|hole|slit|very|great\t4\t8\t1\n字\tジ\tあざ|あざな|-な\tcharacter|letter|word|section of village\t6\t1\t4\n存\tソン|ゾン\tながら.える|あ.る|たも.つ|と.う\texist|suppose|be aware of|believe|feel\t6\t6\t3\n孜\tシ\tつと.める\tindustriousness\t7\t9\t\n孝\tコウ|キョウ\t\tfilial piety|child's respect\t7\t6\t1\n孟\tモウ|ボウ|ミョウ\tかしら\tchief|beginning\t8\t9\t1\n季\tキ\t\tseasons\t8\t4\t2\n孤\tコ\t\torphan|alone\t9\t8\t1\n学\tガク\tまな.ぶ\tstudy|learning|science\t8\t1\t5\n孫\tソン\tまご\tgrandchild|descendants\t10\t4\t2\n宅\tタク\t\thome|house|residence|our house|my husband\t6\t6\t3\n宇\tウ\t\teaves|roof|house|heaven\t6\t6\t2\n守\tシュ|ス\tまも.る|まも.り|もり|-もり|かみ\tguard|protect|defend|obey\t6\t3\t3\n安\tアン\tやす.い|やす.まる|やす|やす.らか\trelax|cheap|low|quiet|rested\t6\t3\t4\n宋\tソウ\t\tdwell|Sung dynasty\t7\t9\t\n完\tカン\t\tperfect|completion|end\t7\t4\t3\n宍\tニク|ジク\tしし\tmuscles|meat\t7\t\t\n宏\tコウ\tひろ.い\twide|large\t7\t9\t1\n宕\tトウ\tすぎる\tcave\t8\t9\t\n宗\tシュウ|ソウ\tむね\treligion|sect|denomination|main point|origin\t8\t6\t1\n官\tカン\t\tbureaucrat|the government|organ\t8\t4\t3\n宙\tチュウ\t\tmid-air|air|space|sky|memorization\t8\t6\t1\n定\tテイ|ジョウ\tさだ.める|さだ.まる|さだ.か\tdetermine|fix|establish|decide\t8\t3\t3\n宛\tエン\tあ.てる|-あて|-づつ|あたか.も\taddress|just like|fortunately\t8\t8\t\n宜\tギ\tよろ.しい|よろ.しく\tbest regards|good\t8\t8\t1\n宝\tホウ\tたから\ttreasure|wealth|valuables\t8\t6\t2\n実\tジツ|シツ\tみ|みの.る|まこと|みの|みち.る\treality|truth|seed|fruit|nut\t8\t3\t3\n客\tキャク|カク\t\tguest|visitor|customer|client\t9\t3\t3\n宣\tセン\tのたま.う\tproclaim|say|announce\t9\t6\t1\n室\tシツ\tむろ\troom|apartment|chamber|greenhouse|cellar\t9\t2\t4\n宥\tユウ\tなだ.める|ゆる.す\tsoothe|calm|pacify\t9\t9\t1\n宮\tキュウ|グウ|ク|クウ\tみや\tShinto shrine|constellations|palace|princess\t10\t3\t1\n宰\tサイ\t\tsuperintend|manager|rule\t10\t8\t1\n害\tガイ\t\tharm|injury\t10\t4\t3\n宴\tエン\tうたげ\tbanquet|feast|party\t10\t8\t1\n宵\tショウ\tよい\twee hours|evening|early night\t10\t8\t1\n家\tカ|ケ\tいえ|や|うち\thouse|home|family|professional|expert\t10\t2\t4\n容\tヨウ\tい.れる\tcontain|form|looks\t10\t5\t3\n宿\tシュク\tやど|やど.る|やど.す\tinn|lodging|relay station|dwell|lodge\t11\t3\t3\n寂\tジャク|セキ\tさび|さび.しい|さび.れる|さみ.しい\tloneliness|quietly|mellow|mature|death of a priest\t11\t8\t1\n寄\tキ\tよ.る|-よ.り|よ.せる\tdraw near|stop in|bring near|gather|collect\t11\t5\t3\n寅\tイン\tとら\tsign of the tiger|3-5AM|third sign of Chinese zodiac\t11\t9\t1\n密\tミツ\tひそ.か\tsecrecy|density (pop)|minuteness|carefulness\t11\t6\t1\n富\tフ|フウ\tと.む|とみ\twealth|enrich|abundant\t12\t5\t3\n寒\tカン\tさむ.い\tcold\t12\t3\t3\n寓\tグウ|グ|ドウ\tぐう.する|かこつ.ける|よ.せる|よ.る|かりずまい\ttemporary abode|imply|suggest\t12\t9\t\n寛\tカン\tくつろ.ぐ|ひろ.い|ゆる.やか\ttolerant|leniency|generosity|relax|feel at home\t13\t8\t1\n寝\tシン\tね.る|ね.かす|い.ぬ|みたまや|や.める\tlie down|sleep|rest|bed|remain unsold\t13\t8\t3\n察\tサツ\t\tguess|presume|surmise|judge|understand\t14\t4\t3\n寡\tカ\t\twidow|minority|few\t14\t8\t1\n寢\tシン\tね.る|ね.かす|い.ぬ|みたまや|や.める\tsleep|rest|bed chamber\t14\t10\t\n實\tジツ|シツ\tみ|みの.る|まこと.に|みの.り|みち.る\ttruth|reality\t14\t10\t\n寧\tネイ\tむし.ろ\trather|preferably|peaceful|quiet|tranquility\t14\t8\t1\n審\tシン\tつまび.らか|つぶさ.に\thearing|judge|trial\t15\t8\t1\n寬\tカン\tひろい|ゆるやか|くつろぐ\tbroad|wide|spacious|vast\t15\t10\t\n寮\tリョウ\t\tdormitory|hostel|villa|tea pavillion\t15\t8\t1\n寵\tチョウ\tめぐ.み|めぐ.む\taffection|love|patronage\t19\t9\t\n寸\tスン\t\tmeasurement|tenth of a shaku|a little|small\t3\t6\t1\n寺\tジ\tてら\tBuddhist temple\t6\t2\t2\n対\tタイ|ツイ\tあいて|こた.える|そろ.い|つれあ.い|なら.ぶ|むか.う\tvis-a-vis|opposite|even|equal|versus\t7\t3\t3\n寿\tジュ|ス|シュウ\tことぶき|ことぶ.く|ことほ.ぐ\tlongevity|congratulations|one's natural life\t7\t8\t\n封\tフウ|ホウ\t\tseal|closing\t9\t8\t2\n専\tセン\tもっぱ.ら\tspecialty|exclusive|mainly|solely\t9\t6\t2\n射\tシャ\tい.る|さ.す|う.つ\tshoot|shine into|onto|archery\t10\t6\t1\n将\tショウ|ソウ\tまさ.に|はた|まさ|ひきい.る|もって\tleader|commander|general|admiral|or\t10\t6\t2\n將\tショウ|ソウ\tまさ.に|はた|ひきい.る|もって\tcommander|general|admiral\t11\t10\t\n專\tセン\tもっぱ.ら\tspecialty|exclusive|mainly|solely\t11\t10\t\n尉\tイ|ジョウ\t\tmilitary officer|jailer|old man|rank\t11\t8\t1\n尊\tソン\tたっと.い|とうと.い|たっと.ぶ|とうと.ぶ\trevered|valuable|precious|noble|exalted\t12\t6\t2\n尋\tジン\tたず.ねる|ひろ\tinquire|fathom|look for\t12\t8\t1\n導\tドウ\tみちび.く\tguidance|leading|conduct|usher\t15\t5\t2\n小\tショウ\tちい.さい|こ-|お-|さ-\tlittle|small\t3\t1\t5\n少\tショウ\tすく.ない|すこ.し\tfew|little\t4\t2\t4\n尖\tセン\tとが.る|さき|するど.い\tbe pointed|sharp|taper|displeased|angry\t6\t9\t\n尚\tショウ\tなお\testeem|furthermore|still|yet\t8\t8\t1\n尤\tユウ\tもっと.も|とが.める\treasonable|just|natural|superb|outstanding\t4\t9\t\n尭\tギョウ\tたか.い\thigh|far\t8\t9\t1\n就\tシュウ|ジュ\tつ.く|つ.ける\tconcerning|settle|take position|depart|study\t12\t6\t1\n尺\tシャク\t\tshaku|Japanese foot|measure|scale|rule\t4\t6\t1\n尻\tコウ\tしり\tbuttocks|hips|butt|rear\t5\t8\t\n尼\tニ\tあま\tnun\t5\t8\t1\n尽\tジン|サン\tつ.きる|つ.くす|つ.かす|-づ.く|-ず.く|ことごと.く\texhaust|use up|run out of|deplete|befriend\t6\t8\t1\n尾\tビ\tお\ttail|end|counter for fish|lower slope of mountain\t7\t8\t1\n尿\tニョウ\tゆばり|いばり|しと\turine\t7\t8\t1\n局\tキョク\tつぼね\tbureau|board|office|affair|conclusion\t7\t3\t3\n屁\tヒ\tへ|おなら\tfart|passing gas\t7\t\t\n居\tキョ|コ\tい.る|-い|お.る\treside|to be|exist|live with\t8\t5\t3\n屈\tクツ\tかが.む|かが.める\tyield|bend|flinch|submit\t8\t8\t1\n届\tカイ\tとど.ける|-とど.け|とど.く\tdeliver|reach|arrive|report|notify\t8\t6\t2\n屋\tオク\tや\troof|house|shop|dealer|seller\t9\t3\t4\n屍\tシ\tしかばね\tcorpse\t9\t\t\n屑\tセツ\tくず|いさぎよ.い\trubbish|junk|trash|waste|scraps\t10\t9\t\n展\tテン\t\tunfold|expand\t10\t6\t1\n属\tゾク|ショク\tさかん|つく|やから\tbelong|genus|subordinate official|affiliated\t12\t5\t1\n屠\tト|チョ\tほふ.る\tslaughter|butcher|slay\t12\t\t\n層\tソウ\t\tstratum|social class|layer|story|floor\t14\t6\t2\n履\tリ\tは.く\tperform|complete|footgear|shoes|boots\t15\t8\t1\n屯\tトン\tたむろ\tbarracks|police station|camp|ton\t4\t8\t1\n山\tサン|セン\tやま\tmountain\t3\t1\t5\n岐\tキ|ギ\t\tbranch off|fork in road|scene|arena|theater\t7\t4\t1\n岡\tコウ\tおか\tmount|hill|knoll\t8\t4\t1\n岩\tガン\tいわ\tboulder|rock|cliff\t8\t2\t2\n岬\tコウ\tみさき\theadland|cape|spit|promontory\t8\t8\t1\n岳\tガク\tたけ\tpoint|peak|mountain\t8\t8\t1\n岸\tガン\tきし\tbeach\t8\t3\t2\n峙\tジ\tそばだ.つ\ttower|soar\t9\t\t\n峠\t\tとうげ\tmountain peak|mountain pass|climax|crest|(kokuji)\t9\t8\t1\n峡\tキョウ|コウ\tはざま\tgorge|ravine\t9\t8\t1\n峨\tガ\tけわ.しい\thigh mountain\t10\t9\t\n峯\tホウ\tみね|ね\tpeak|summit\t10\t10\t\n峰\tホウ\tみね|ね\tsummit|peak\t10\t8\t1\n島\tトウ\tしま\tisland\t10\t3\t2\n峻\tシュン\tけわ.しい|たか.い\thigh|steep\t10\t9\t1\n峽\tキョウ|コウ\tはざま\tgorge|strait|ravine|isthmus\t10\t10\t\n崇\tスウ\tあが.める\tadore|respect|revere|worship\t11\t8\t1\n崎\tキ\tさき|さい|みさき\tpromontory|cape|spit\t11\t4\t1\n崖\tガイ|ゲ|ギ\tがけ|きし|はて\tcliff|bluff|precipice\t11\t8\t\n崚\tリョウ\t\tmountains towering in a row\t11\t9\t1\n崩\tホウ\tくず.れる|-くず.れ|くず.す\tcrumble|die|demolish|level\t11\t8\t1\n嵐\tラン\tあらし\tstorm|tempest\t12\t8\t1\n嵩\tスウ|シュウ\tかさ|かさ.む|たか.い\tbe aggravated|grow worse|grow bulky|swell\t13\t9\t1\n嵯\tサ|シ\t\tsteep|craggy|rugged\t13\t9\t1\n嶋\tトウ\tしま\tisland\t14\t10\t\n嶺\tレイ|リョウ\tみね\tpeak|summit\t17\t9\t1\n巌\tガン\tいわ|いわお|けわ.しい\trock|crag|boulder\t20\t9\t1\n巖\tガン\tいわ|いわお|けわ.しい\trock|crag|boulder\t23\t9\t\n川\tセン\tかわ\tstream|river|river or three-stroke river radical (no. 47)\t3\t1\t5\n州\tシュウ|ス\tす\tstate|province\t6\t3\t2\n巡\tジュン\tめぐ.る|めぐ.り\tpatrol|go around|circumference\t5\t8\t1\n巣\tソウ\tす|す.くう\tnest|rookery|hive|cobweb|den\t11\t4\t1\n工\tコウ|ク|グ\t\tcraft|construction|katakana e radical (no. 48)\t3\t2\t4\n左\tサ|シャ\tひだり\tleft\t5\t1\t5\n巧\tコウ\tたく.み|たく.む|うま.い\tadroit|skilled|ingenuity\t5\t8\t1\n巨\tキョ\t\tgigantic|big|large|great\t4\t8\t2\n巫\tフ\tみこ|かんなぎ\tsorcerer|medium|shrine maiden\t7\t9\t\n差\tサ\tさ.す|さ.し\tdistinction|difference|variation|discrepancy|margin\t10\t4\t3\n己\tコ|キ\tおのれ|つちのと|な\tself\t3\t6\t1\n已\tイ\tや.む|すで.に|のみ|はなはだ\tstop|halt|previously|already|long ago\t3\t9\t\n巳\tシ\tみ\tsign of the snake or serpent|9-11AM|sixth sign of Chinese zodiac\t3\t9\t1\n巴\tハ\tともえ|うずまき\tcomma-design\t4\t9\t1\n巷\tコウ\tちまた\tfork in road|scene|arena|theater\t9\t9\t\n巻\tカン|ケン\tま.く|まき|ま.き\tscroll|volume|book|part|roll up\t9\t6\t2\n巽\tソン\tたつみ\tsoutheast\t12\t9\t1\n巾\tキン|フク\tおお.い|ちきり|きれ\ttowel|hanging scroll|width|cloth radical (no. 50)\t3\t8\t\n市\tシ\tいち\tmarket|city|town\t5\t2\t3\n布\tフ|ホ\tぬの|し.く|きれ\tlinen|cloth|spread|distribute\t5\t5\t2\n帆\tハン\tほ\tsail\t6\t8\t1\n希\tキ|ケ\tまれ|こいねが.う\thope|beg|request|pray|beseech\t7\t4\t2\n帖\tチョウ|ジョウ\tかきもの\tquire (of paper)|bundle of seaweed|counter for screens|notebook\t8\t9\t\n帝\tテイ\tみかど\tsovereign|the emperor|god|creator\t9\t8\t1\n帥\tスイ\t\tcommander|leading troops|governor\t9\t8\t1\n師\tシ\tいくさ\texpert|teacher|master|model|exemplar\t10\t5\t3\n席\tセキ\tむしろ\tseat|mat|occasion|place\t10\t4\t3\n帯\tタイ\tお.びる|おび\tsash|belt|obi|zone|region\t10\t4\t2\n帰\tキ\tかえ.る|かえ.す|おく.る|とつ.ぐ\thomecoming|arrive at|lead to|result in\t10\t2\t4\n帳\tチョウ\tとばり\tnotebook|account book|album|curtain|veil\t11\t3\t1\n帶\tタイ\tお.びる|おび\tbelt|girdle|band|strap|zone\t11\t10\t\n常\tジョウ\tつね|とこ-\tusual|ordinary|normal|common|regular\t11\t5\t3\n帽\tボウ|モウ\tずきん|おお.う\tcap|headgear\t12\t8\t2\n幅\tフク\tはば\thanging scroll|width\t12\t8\t2\n幌\tコウ\tほろ|とばり\tcanopy|awning|hood|curtain\t13\t9\t\n幕\tマク|バク\tとばり\tcurtain|bunting|act of play\t13\t6\t1\n幡\tマン|ハン|バン|ホン\tはた\tflag\t15\t9\t\n幣\tヘイ\tぬさ\tcash|bad habit|humble prefix|gift|Shinto offerings of cloth\t15\t8\t1\n干\tカン\tほ.す|ほ.し-|-ぼ.し|ひ.る\tdry|parch|ebb|recede|interfere\t3\t6\t2\n平\tヘイ|ビョウ|ヒョウ\tたい.ら|たい.らげる|ひら\teven|flat|peace\t5\t3\t3\n年\tネン\tとし\tyear|counter for years\t6\t1\t5\n幸\tコウ\tさいわ.い|さち|しあわ.せ\thappiness|blessing|fortune\t8\t3\t3\n幹\tカン\tみき\ttree trunk|main part|talent|capability\t13\t5\t1\n幻\tゲン\tまぼろし\tphantasm|vision|dream|illusion|apparition\t4\t8\t1\n幼\tヨウ\tおさな.い\tinfancy|childhood\t5\t6\t2\n幽\tユウ\tふか.い|かす.か|くら.い|しろ.い\tseclude|confine to a room|deep|profound|secluded\t9\t8\t1\n幾\tキ\tいく-|いく.つ|いく.ら\thow many|how much|how far|how long|some\t12\t8\t3\n庁\tチョウ|テイ\tやくしょ\tgovernment office\t5\t6\t2\n広\tコウ\tひろ.い|ひろ.まる|ひろ.める|ひろ.がる|ひろ.げる\twide|broad|spacious\t5\t2\t4\n庄\tショウ|ソ|ソウ|ホウ\t\tlevel|in the country|manor|village|hamlet\t6\t9\t1\n庇\tヒ\tひさし|おお.う|かば.う\tprotect|shield|defend|eaves|canopy\t7\t9\t\n床\tショウ\tとこ|ゆか\tbed|counter for beds|floor|padding|tatami\t7\t8\t2\n序\tジョ\tつい.で|ついで\tpreface|beginning|order|precedence|occasion\t7\t5\t1\n底\tテイ\tそこ\tbottom|sole|depth|bottom price|base\t8\t4\t2\n店\tテン\tみせ|たな\tstore|shop\t8\t2\t4\n庚\tコウ\tかのえ\t7th|7th calendar sign\t8\t9\t\n府\tフ\t\tborough|urban prefecture|govt office|representative body|storehouse\t8\t4\t2\n度\tド|ト|タク\tたび|-た.い\tdegrees|occurrence|time|counter for occurrences|consider\t9\t3\t4\n座\tザ\tすわ.る\tsquat|seat|cushion|gathering|sit\t10\t6\t3\n庫\tコ|ク\tくら\twarehouse|storehouse\t10\t3\t2\n庭\tテイ\tにわ\tcourtyard|garden|yard\t10\t3\t3\n庵\tアン\tいおり|いお\thermitage|retreat\t11\t9\t\n庶\tショ\t\tcommoner|all|bastard\t11\t8\t1\n康\tコウ\t\tease|peace\t11\t4\t1\n庸\tヨウ\t\tcommonplace|ordinary|employment\t11\t8\t1\n廃\tハイ\tすた.れる|すた.る\tabolish|obsolete|cessation|discarding|abandon\t12\t8\t1\n廉\tレン\t\tbargain|reason|charge|suspicion|point\t13\t8\t1\n廊\tロウ\t\tcorridor|hall|tower\t11\t8\t1\n廟\tビョウ|ミョウ\tたまや|みたまや|やしろ\tmausoleum|shrine|palace\t15\t9\t\n廣\tコウ\tひろ.い|ひろ.まる|ひろ.める|ひろ.がる|ひろ.げる\tbroad|wide|spacious\t15\t10\t\n廳\tチョウ|テイ\tやくしょ\thall|central room\t25\t10\t\n延\tエン\tの.びる|の.べる|の.べ|の.ばす\tprolong|stretching\t7\t6\t2\n廷\tテイ\t\tcourts|imperial court|government office\t7\t8\t1\n建\tケン|コン\tた.てる|た.て|-だ.て|た.つ\tbuild\t9\t4\t4\n廻\tカイ|エ\tまわ.る|まわ.す|もとお.る|めぐ.る|めぐ.らす\tround|game|revolve|go around|circumference\t9\t9\t\n廿\tジュウ|ニュウ\tにじゅう\ttwenty\t4\t9\t\n弁\tベン|ヘン\tかんむり|わきま.える|わ.ける|はなびら|あらそ.う\tvalve|petal|braid|speech|dialect\t5\t5\t1\n弄\tロウ|ル\tいじく.る|ろう.する|いじ.る|ひねく.る|たわむ.れる|もてあそ.ぶ\tplay with|tamper|trifle with\t7\t8\t\n弈\tエキ|ヤク\t\tChinese chess\t9\t\t\n弊\tヘイ\t\tabuse|evil|vice|breakage\t15\t8\t1\n式\tシキ\t\tstyle|ceremony|rite|function|method\t6\t3\t3\n弐\tニ|ジ\tふた.つ|そえ\tII|two|second\t6\t8\t1\n弓\tキュウ\tゆみ\tbow|bow (archery, violin)\t3\t2\t1\n弔\tチョウ\tとむら.う|とぶら.う\tcondolences|mourning|funeral\t4\t8\t1\n引\tイン\tひ.く|ひ.ける\tpull|tug|jerk|admit|install\t4\t2\t3\n弘\tコウ|グ\tひろ.い\tvast|broad|wide\t5\t9\t1\n弛\tチ|シ\tたる.む|たる.める|たゆ.む|ゆる.む|ゆる.み\tslacken|relax\t6\t9\t\n弟\tテイ|ダイ|デ\tおとうと\tyounger brother|faithful service to elders\t7\t2\t4\n弥\tミ|ビ\tや|いや|いよ.いよ|わた.る\tall the more|increasingly\t8\t8\t1\n弦\tゲン\tつる\tbowstring|chord|hypotenuse\t8\t8\t1\n弧\tコ\t\tarc|arch|bow\t9\t8\t1\n弱\tジャク\tよわ.い|よわ.る|よわ.まる|よわ.める\tweak|frail\t10\t2\t2\n張\tチョウ\tは.る|-は.り|-ば.り\tlengthen|counter for bows & stringed instruments|stretch|spread|put up (tent)\t11\t5\t1\n強\tキョウ|ゴウ\tつよ.い|つよ.まる|つよ.める|し.いる|こわ.い\tstrong\t11\t2\t4\n弾\tダン|タン\tひ.く|-ひ.き|はず.む|たま|はじ.く|はじ.ける|ただ.す|はじ.きゆみ\tbullet|twang|flip|snap\t12\t8\t1\n彈\tダン|タン\tひ.く|はず.む|たま|はじ.く|はじ.ける|ただ.す\tbullet|twang|flip|snap\t15\t10\t\n彌\tミ|ビ\tいや|や|あまねし|いよいよ|とおい|ひさし|ひさ.しい|わた.る\textensive|full|fill|complete\t17\t10\t\n当\tトウ\tあ.たる|あ.たり|あ.てる|あ.て|まさ.に|まさ.にべし\thit|right|appropriate|himself\t6\t2\t3\n彗\tスイ|エ|ケイ|セイ\tほうき\tcomet\t11\t9\t1\n彙\tイ\tはりねずみ\tsame kind|collect|classify|category|hedgehog\t13\t8\t\n形\tケイ|ギョウ\tかた|-がた|かたち|なり\tshape|form|style\t7\t2\t3\n彦\tゲン\tひこ\tlad|boy (ancient)\t9\t9\t1\n彩\tサイ\tいろど.る\tcoloring|paint|makeup\t11\t8\t1\n彪\tヒョウ|ヒュウ\tあや\tspotted|mottled|patterned|small tiger\t11\t9\t1\n彫\tチョウ\tほ.る|-ぼ.り\tcarve|engrave|chisel\t11\t8\t1\n彬\tヒン|フン\tうるわ.しい|あき.らか\trefined|gentle\t11\t9\t1\n彰\tショウ\t\tpatent|clear\t14\t8\t1\n影\tエイ\tかげ\tshadow|silhouette|phantom\t15\t8\t1\n役\tヤク|エキ\t\tduty|war|campaign|drafted labor|office\t7\t3\t3\n彼\tヒ\tかれ|かの|か.の\the|that|the\t8\t8\t3\n往\tオウ\tい.く|いにしえ|さき.に|ゆ.く\tjourney|travel|chase away|let go|going\t8\t5\t1\n征\tセイ\t\tsubjugate|attack the rebellious|collect taxes\t8\t8\t1\n径\tケイ\tみち|こみち|さしわたし|ただちに\tdiameter|path|method\t8\t4\t1\n待\tタイ\tま.つ|-ま.ち\twait|depend on\t9\t3\t4\n律\tリツ|リチ|レツ\t\trhythm|law|regulation|gauge|control\t9\t6\t2\n後\tゴ|コウ\tのち|うし.ろ|うしろ|あと|おく.れる\tbehind|back|later\t9\t2\t5\n徐\tジョ\tおもむ.ろに\tgradually|slowly|deliberately|gently\t10\t8\t1\n徒\tト\tいたずら|あだ\ton foot|junior|emptiness|vanity|futility\t10\t4\t3\n従\tジュウ|ショウ|ジュ\tしたが.う|したが.える|より\taccompany|obey|submit to|comply|follow\t10\t6\t1\n得\tトク\tえ.る|う.る\tgain|get|find|earn|acquire\t11\t4\t3\n從\tジュウ|ショウ|ジュ\tしたが.う|したが.える|より\tfrom|by|since|whence|through\t11\t10\t\n徠\tライ\tきた.す|きた.る|く.る\tinduce|encourage to come\t11\t9\t\n御\tギョ|ゴ\tおん-|お-|み-\thonorable|manipulate|govern\t12\t8\t3\n復\tフク\tまた\trestore|return to|revert|resume\t12\t5\t2\n循\tジュン\t\tsequential|follow\t12\t8\t1\n微\tビ\tかす.か\tdelicate|minuteness|insignificance\t13\t8\t1\n徳\tトク\t\tbenevolence|virtue|goodness|commanding respect\t14\t5\t1\n徴\tチョウ|チ\tしるし\tindications|sign|omen|symptom|collect\t14\t8\t1\n徵\tチョウ|チ\tしるし|めす\tsummon|recruit|musical note\t15\t10\t\n德\tトク\tおしえ\tethics|morality|virtue\t15\t10\t\n徹\tテツ\t\tpenetrate|clear|pierce|strike home|sit up (all night)\t15\t8\t1\n徽\tキ\tしるし\tgood|beautiful|badge\t17\t9\t\n心\tシン\tこころ|-ごころ\theart|mind|spirit|heart radical (no. 61)\t4\t2\t4\n必\tヒツ\tかなら.ず\tinvariably|certain|inevitable\t5\t4\t3\n忌\tキ\tい.む|い.み|い.まわしい\tmourning|abhor|detestable|death anniversary\t7\t8\t1\n忍\tニン\tしの.ぶ|しの.ばせる\tendure|bear|put up with|conceal|secrete\t7\t8\t1\n志\tシ\tシリング|こころざ.す|こころざし\tintention|plan|resolve|aspire|motive\t7\t5\t1\n忘\tボウ\tわす.れる\tforget\t7\t6\t3\n忙\tボウ|モウ\tいそが.しい|せわ.しい|おそ.れる|うれえるさま\tbusy|occupied|restless\t6\t8\t3\n応\tオウ|ヨウ|-ノウ\tあた.る|まさに|こた.える\tapply|answer|yes|OK|reply\t7\t5\t1\n忠\tチュウ\t\tloyalty|fidelity|faithfulness\t8\t6\t1\n快\tカイ\tこころよ.い\tcheerful|pleasant|agreeable|comfortable\t7\t5\t2\n念\tネン\t\twish|sense|idea|thought|feeling\t8\t4\t3\n忽\tコツ\tたちま.ち|ゆるが.せ\tin a moment|instantly|all of a sudden|neglect|disregard\t8\t9\t\n怒\tド|ヌ\tいか.る|おこ.る\tangry|be offended\t9\t8\t3\n怖\tフ|ホ\tこわ.い|こわ.がる|お.じる|おそ.れる\tdreadful|be frightened|fearful\t8\t8\t3\n怜\tレイ|レン|リョウ\tあわ.れむ|さと.い\twise\t8\t9\t1\n思\tシ\tおも.う|おもえら.く|おぼ.す\tthink\t9\t2\t4\n怠\tタイ\tおこた.る|なま.ける\tneglect|laziness\t9\t8\t1\n急\tキュウ\tいそ.ぐ|いそ.ぎ|せ.く\thurry|emergency|sudden|steep\t9\t3\t4\n性\tセイ|ショウ\tさが\tsex|gender|nature\t8\t5\t3\n怨\tエン|オン|ウン\tうら.む|うらみ|うら.めしい\tgrudge|show resentment|be jealous\t9\t8\t\n怪\tカイ|ケ\tあや.しい|あや.しむ\tsuspicious|mystery|apparition\t8\t8\t1\n怯\tキョウ|コウ\tひる.む|おびえ.る|おじる|おび.える|おそ.れる\tcowardice|wince|flinch|hesitate|waver\t8\t\t\n恆\tコウ\tつね.に\tconstant|regular|persistent\t9\t10\t\n恋\tレン\tこ.う|こい|こい.しい\tromance|in love|yearn for|miss|darling\t10\t8\t2\n恐\tキョウ\tおそ.れる|おそ.る|おそ.ろしい|こわ.い|こわ.がる\tfear|dread|awe\t10\t8\t3\n恒\tコウ\tつね|つねに\tconstancy|always\t9\t8\t1\n恕\tジョ|ショ\tゆる.す\texcuse|tolerate|forgive\t10\t9\t1\n恢\tカイ|ケ\tひろ.い\twide|large|enlarge\t9\t9\t\n恣\tシ\tほしいまま\tselfish|arbitrary\t10\t8\t\n恥\tチ\tは.じる|はじ|は.じらう|は.ずかしい\tshame|dishonor\t10\t8\t3\n恨\tコン\tうら.む|うら.めしい\tregret|bear a grudge|resentment|malice|hatred\t9\t8\t1\n恩\tオン\t\tgrace|kindness|goodness|favor|mercy\t10\t5\t1\n恬\tテン\tやすら.く|やす.い\tcomposure\t9\t\t\n恭\tキョウ\tうやうや.しい\trespect|reverent\t10\t8\t1\n息\tソク\tいき\tbreath|respiration|son|interest (on money)\t10\t3\t3\n恰\tコウ|カッ|チョウ|キョウ\tあたか.も\tjust as|as though|fortunately\t9\t9\t\n恵\tケイ|エ\tめぐ.む|めぐ.み\tfavor|blessing|grace|kindness\t10\t8\t1\n悉\tシツ|シチ\tつ.きる|ことごと|ことごと.く|つ.くす|つぶさ.に\tall|entirely|altogether|completely|use up\t11\t9\t\n悌\tテイ|ダイ\t\tserving our elders\t10\t9\t1\n悔\tカイ\tく.いる|く.やむ|くや.しい\trepent|regret\t9\t8\t1\n悟\tゴ\tさと.る\tenlightenment|perceive|discern|realize|understand\t10\t8\t1\n悠\tユウ\t\tpermanence|distant|long time|leisure\t11\t8\t1\n患\tカン\tわずら.う\tafflicted|disease|suffer from|be ill\t11\t8\t2\n悦\tエツ\tよろこ.ぶ|よろこ.ばす\tecstasy|joy|rapture\t10\t8\t1\n悩\tノウ\tなや.む|なや.ます|なや.ましい|なやみ\ttrouble|worry|in pain|distress|illness\t10\t8\t2\n悪\tアク|オ\tわる.い|わる-|あ.し|にく.い|-にく.い|ああ|いずくに|いずくんぞ|にく.む\tbad|vice|rascal|false|evil\t11\t3\t4\n悲\tヒ\tかな.しい|かな.しむ\tgrieve|sad|deplore|regret\t12\t3\t3\n悼\tトウ\tいた.む\tlament|grieve over\t11\t8\t1\n情\tジョウ|セイ\tなさ.け\tfeelings|emotion|passion|sympathy|circumstances\t11\t5\t3\n惇\tシュン|ジュン|トン\tあつ.い\tsincere|kind|considerate\t11\t9\t1\n惑\tワク\tまど.う\tbeguile|delusion|perplexity\t12\t8\t1\n惚\tコツ\tほけ.る|ぼ.ける|ほ.れる\tfall in love with|admire|grow senile\t11\t9\t\n惜\tセキ\tお.しい|お.しむ\tpity|be sparing of|frugal|stingy|regret\t11\t8\t1\n惟\tイ|ユイ\tおも.んみる|これ|おも.うに\tconsider|reflect|think\t11\t9\t1\n惠\tケイ|エ\tめぐ.む|めぐ.み\tblessing|grace|favor|kindness\t12\t10\t\n惡\tアク|オ\tわる.い|あ.し|にく.い|ああ|いずくに|いずくんぞ|にく.む\tbad|evil\t12\t10\t\n惣\tソウ\tすべ.て\tall\t12\t9\t1\n惧\tク|グ\tおそ.れる\tfear|be afraid of|dread\t11\t8\t\n惨\tサン|ザン\tみじ.め|いた.む|むご.い\twretched|disaster|cruelty|harsh\t11\t8\t1\n惰\tダ\t\tlazy|laziness\t12\t8\t1\n想\tソウ|ソ\tおも.う\tconcept|think|idea|thought\t13\t3\t3\n惹\tジャク|ジャ\tひ.く\tattract|captivate\t13\t9\t\n惺\tセイ\tさと.る\trealize\t12\t9\t\n愁\tシュウ\tうれ.える|うれ.い\tdistress|grieve|lament|be anxious\t13\t8\t1\n愉\tユ\tたの.しい|たの.しむ\tpleasure|happy|rejoice\t12\t8\t1\n意\tイ\t\tidea|mind|heart|taste|thought\t13\t3\t4\n愚\tグ\tおろ.か\tfoolish|folly|absurdity|stupid\t13\t8\t1\n愛\tアイ\tいと.しい|かな.しい|め.でる|お.しむ|まな\tlove|affection|favourite\t13\t4\t3\n感\tカン\t\temotion|feeling|sensation\t13\t3\t3\n愼\tシン\tつつし.む|つつし.み\tcare|chastity\t13\t10\t\n慄\tリツ\tふる.える|おそ.れる|おのの.く\tfear\t13\t8\t\n慈\tジ\tいつく.しむ\tmercy\t13\t8\t1\n態\tタイ\tわざ.と\tattitude|condition|figure|appearance|voice (of verbs)\t14\t5\t1\n慌\tコウ\tあわ.てる|あわ.ただしい\tdisconcerted|be confused|lose one's head\t12\t8\t\n慎\tシン\tつつし.む|つつ.ましい|つつし|つつし.み\thumility|be careful|discreet|prudent\t13\t8\t1\n慕\tボ\tした.う\tpining|yearn for|love dearly|adore\t14\t8\t1\n慢\tマン\t\tridicule|laziness\t14\t8\t1\n慣\tカン\tな.れる|な.らす\taccustomed|get used to|become experienced\t14\t5\t3\n慧\tケイ|エ\tさとい\twise\t15\t9\t1\n慨\tガイ\t\true|be sad|sigh|lament\t13\t8\t1\n慮\tリョ\tおもんぱく.る|おもんぱか.る\tprudence|thought|concern|consider|deliberate\t15\t8\t1\n慰\tイ\tなぐさ.める|なぐさ.む\tconsolation|amusement|seduce|cheer|make sport of\t15\t8\t1\n慶\tケイ\tよろこ.び\tjubilation|congratulate|rejoice|be happy\t15\t8\t1\n憂\tユウ\tうれ.える|うれ.い|う.い|う.き\tmelancholy|grieve|lament|be anxious|sad\t15\t8\t1\n憎\tゾウ\tにく.む|にく.い|にく.らしい|にく.しみ\thate|detest\t14\t8\t2\n憐\tレン\tあわ.れむ|あわ.れ\tpity|have mercy|sympathise|compassion\t15\t9\t\n憑\tヒョウ\tつ.く|つか.れる|よ.る|たの.む\tdepend|rely|evidence|proof|according to\t16\t\t\n憤\tフン\tいきどお.る\taroused|resent|be indignant|anger\t15\t8\t1\n憧\tショウ|トウ|ドウ\tあこが.れる\tyearn after|long for|aspire to|admire|adore\t15\t8\t1\n憩\tケイ\tいこ.い|いこ.う\trecess|rest|relax|repose\t16\t8\t1\n憬\tケイ\tあこが.れる\tyearn for|aspire to|admire\t15\t8\t\n憲\tケン\t\tconstitution|law\t16\t6\t1\n憶\tオク\t\trecollection|think|remember\t16\t8\t1\n憾\tカン\tうら.む\tremorse|regret|be sorry\t16\t8\t1\n懇\tコン\tねんご.ろ\tsociable|kind|courteous|hospitable|cordial\t17\t8\t1\n應\tオウ|ヨウ\tあた.る|まさに|こた.える\tanswer|yes|OK|reply|accept\t17\t10\t\n懐\tカイ|エ\tふところ|なつ.かしい|なつ.かしむ|なつ.く|なつ.ける|なず.ける|いだ.く|おも.う\tpocket|feelings|heart|yearn|miss someone\t16\t8\t1\n懲\tチョウ\tこ.りる|こ.らす|こ.らしめる\tpenal|chastise|punish|discipline\t18\t8\t1\n懷\tカイ|エ\tふところ|なつ.かしい|なつ.かしむ|なつ.く|なつ.ける|いだ.く|おも.う\tpocket|feelings|heart|yearn|miss someone\t19\t10\t\n懸\tケン|ケ\tか.ける|か.かる\tstate of suspension|hang|depend|consult|distant\t20\t8\t1\n懺\tザン|サン\tくい.る\tregret|repent|confess sins\t20\t\t\n戊\tボ|ボウ\tつちのえ\t5th calendar sign\t5\t9\t\n成\tセイ|ジョウ\tな.る|な.す|-な.す\tturn into|become|get|grow|elapse\t6\t4\t3\n我\tガ\tわれ|わ|わ.が-|わが-\tego|I|selfish|our|oneself\t7\t6\t1\n戒\tカイ\tいまし.める\tcommandment\t7\t8\t1\n或\tワク|コク|イキ\tあ.る|あるい|あるいは\tsome|one|or|possibly|a certain\t8\t9\t\n戚\tソク|セキ\tいた.む|うれ.える|みうち\tgrieve|relatives\t11\t8\t\n戟\tゲキ\tほこ\thalbert|arms\t12\t9\t\n戦\tセン\tいくさ|たたか.う|おのの.く|そよ.ぐ|わなな.く\twar|battle|match\t13\t4\t3\n戯\tギ|ゲ\tたわむ.れる|ざ.れる|じゃ.れる\tfrolic|play|sport\t15\t8\t1\n戰\tセン\tいくさ|たたか.う|おのの.く|そよぐ\twar|fighting|battle\t16\t10\t\n戲\tギ|ゲ\tたわむ.れる|たわむ.れ\tplay|frolic|sport\t17\t10\t\n戴\tタイ\tいただ.く\tbe crowned with|live under (a ruler)|receive\t18\t8\t\n戸\tコ\tと\tdoor|counter for houses|door radical (no. 63)\t4\t2\t2\n戻\tレイ\tもど.す|もど.る\tre-|return|revert|resume|restore\t7\t8\t3\n房\tボウ\tふさ\ttassel|tuft|fringe|bunch|lock (hair)\t8\t8\t1\n所\tショ\tところ|-ところ|どころ|とこ\tplace|extent\t8\t3\t3\n扇\tセン\tおうぎ\tfan|folding fan\t10\t8\t1\n扉\tヒ\tとびら\tfront door|title page|front page\t12\t8\t1\n手\tシュ|ズ\tて|て-|-て|た-\thand\t4\t1\t4\n才\tサイ\t\tgenius|years old|cubic shaku\t3\t2\t3\n打\tダ|ダース\tう.つ|う.ち-|ぶ.つ\tstrike|hit|knock|pound|dozen\t5\t3\t3\n払\tフツ|ヒツ|ホツ\tはら.う|-はら.い|-ばら.い\tpay|clear out|prune|banish|dispose of\t5\t8\t3\n托\tタク\tたく.する|たの.む\trequesting|entrusting with|pretend|hint\t6\t9\t\n扮\tフン|ハン|ヘン\tふん.する|やつ.す|よそお.う\timpersonate|dress up|disguise|thin shingles\t7\t\t\n扱\tソウ|キュウ\tあつか.い|あつか.う|あつか.る|こ.く\thandle|entertain|thresh|strip\t6\t8\t1\n扶\tフ\tたす.ける\taid|help|assist\t7\t8\t1\n批\tヒ\t\tcriticism|strike\t7\t6\t1\n承\tショウ|ジョウ\tうけたまわ.る|う.ける\tacquiesce|hear|listen to|be informed|receive\t8\t5\t2\n技\tギ\tわざ\tskill|art|craft|ability|feat\t7\t5\t2\n抄\tショウ\t\textract|selection|summary|copy|spread thin\t7\t8\t1\n把\tハ|ワ\t\tgrasp|faggot|bunch|counter for bundles\t7\t8\t1\n抑\tヨク\tおさ.える\trepress|well|now|in the first place|push\t7\t8\t1\n投\tトウ\tな.げる|-な.げ\tthrow|discard|abandon|launch into|join\t7\t3\t3\n抗\tコウ\tあらが.う\tconfront|resist|defy|oppose\t7\t8\t1\n折\tセツ|シャク\tお.る|おり|お.り|-お.り|お.れる\tfold|break|fracture|bend|yield\t7\t4\t3\n抜\tバツ|ハツ|ハイ\tぬ.く|-ぬ.く|ぬ.き|ぬ.ける|ぬ.かす|ぬ.かる\tslip out|extract|pull out|pilfer|quote\t7\t8\t3\n択\tタク\tえら.ぶ\tchoose|select|elect|prefer\t7\t8\t1\n披\tヒ\t\texpose|open\t8\t8\t1\n抱\tホウ\tだ.く|いだ.く|かか.える\tembrace|hug|hold in arms\t8\t8\t3\n抵\tテイ\t\tresist|reach|touch\t8\t8\t1\n抹\tマツ\t\trub|paint|erase\t8\t8\t1\n押\tオウ\tお.す|お.し-|お.っ-|お.さえる|おさ.える\tpush|stop|check|subdue|attach\t8\t8\t3\n抽\tチュウ\tひき-\tpluck|pull|extract|excel\t8\t8\t1\n拂\tヒツ|フツ|ホツ\tはら.う\tclear out|sweep away\t8\t10\t\n担\tタン\tかつ.ぐ|にな.う\tshouldering|carry|raise|bear\t8\t6\t2\n拉\tラツ|ラ|ロウ\tらっ.する|ひし.ぐ|くだ.く\tLatin|kidnap|crush\t8\t8\t\n拍\tハク|ヒョウ\t\tclap|beat (music)\t8\t8\t1\n拐\tカイ\t\tkidnap|falsify\t8\t8\t1\n拒\tキョ|ゴ\tこば.む\trepel|refuse|reject|decline\t8\t8\t1\n拓\tタク\tひら.く\tclear (the land)|open|break up (land)\t8\t8\t1\n拔\tバツ|ハイ\tぬ.く|ぬ.ける|ぬ.かす|ぬ.かる\textract|pull out|pilfer|quote|remove\t8\t10\t\n拘\tコウ\tかか.わる\tarrest|seize|concerned|adhere to|despite\t8\t8\t1\n拙\tセツ\tつたな.い\tbungling|clumsy|unskillful\t8\t8\t1\n招\tショウ\tまね.く\tbeckon|invite|summon|engage\t8\t5\t3\n拜\tハイ\tおが.む|おろが.む\tworship|adore|pray to\t9\t10\t\n拝\tハイ\tおが.む|おろが.む\tworship|adore|pray to\t8\t6\t2\n拠\tキョ|コ\tよ.る\tfoothold|based on|follow|therefore\t8\t8\t1\n拡\tカク|コウ\tひろ.がる|ひろ.げる|ひろ.める\tbroaden|extend|expand|enlarge\t8\t6\t1\n括\tカツ\tくく.る\tfasten|tie up|arrest|constrict\t9\t8\t1\n拭\tショク|シキ\tぬぐ.う|ふ.く\twipe|mop|swab\t9\t8\t\n拳\tケン|ゲン\tこぶし\tfist\t10\t8\t1\n拶\tサツ\tせま.る\tbe imminent|draw close\t9\t8\t\n拷\tゴウ\t\ttorture|beat\t9\t8\t1\n拾\tシュウ|ジュウ\tひろ.う\tpick up|gather|find|go on foot|ten\t9\t3\t2\n持\tジ\tも.つ|-も.ち|も.てる\thold|have\t9\t3\t4\n指\tシ\tゆび|さ.す|-さ.し\tfinger|point to|indicate|put into|play (chess)\t9\t3\t3\n按\tアン\tおさ.える|しら.べる\thold|consider|investigate\t9\t9\t\n挑\tチョウ\tいど.む\tchallenge|contend for|make love to\t9\t8\t1\n挙\tキョ\tあ.げる|あ.がる|こぞ.る\traise|plan|project|behavior|actions\t10\t4\t1\n挟\tキョウ|ショウ\tはさ.む|はさ.まる|わきばさ.む|さしはさ.む\tpinch|between\t9\t8\t2\n挨\tアイ\tひら.く\tapproach|draw near|push open\t10\t8\t\n挫\tザ|サ\tくじ.く|くじ.ける\tcrush|break|sprain|discourage\t11\t8\t\n振\tシン\tふ.る|ふ.れる|ふ.るう\tshake|wave|wag|swing\t10\t8\t1\n挺\tチョウ|テイ\tぬ.く\tbravely volunteer|counter for guns, inksticks, palanquins, rickshaws\t10\t9\t\n挽\tバン\tひ.く\tsaw|turn (lathe)|grind\t10\t9\t\n挿\tソウ\tさ.す|はさ.む\tinsert|put in|graft|wear (sword)\t10\t8\t1\n捉\tソク|サク\tとら.える\tcatch|capture\t10\t8\t\n捕\tホ\tと.らえる|と.らわれる|と.る|とら.える|とら.われる|つか.まえる|つか.まる\tcatch|capture\t10\t8\t3\n捗\tチョク|ホ\tはかど.る\tmake progress\t11\t8\t\n捜\tソウ|シュ|シュウ\tさが.す\tsearch|look for|locate\t10\t8\t2\n捧\tホウ\tささ.げる\tlift up|give|offer|consecrate|sacrifice\t11\t9\t\n捨\tシャ\tす.てる\tdiscard|throw away|abandon|resign|reject\t11\t6\t2\n据\tキョ\tす.える|す.わる\tset|lay a foundation|install|equip|squat down\t11\t8\t1\n捲\tケン\tま.く|ま.くる|まく.る|めく.る|まく.れる\troll|wind|coil|turn pages|roll up sleeves\t11\t9\t\n捷\tショウ|ソウ\tはや.い\tvictory|fast\t11\t9\t1\n捺\tナツ|ダツ\tさ.す|お.す\tpress|print|affix a seal|stamp\t11\t9\t1\n捻\tネン|ジョウ\tね.じる|ねじ.る|ひね.くる|ひね.る\ttwirl|twist|play with\t11\t8\t\n掃\tソウ|シュ\tは.く\tsweep|brush\t11\t8\t2\n授\tジュ\tさず.ける|さず.かる\timpart|instruct|grant|confer\t11\t5\t1\n掌\tショウ\tてのひら|たなごころ\tmanipulate|rule|administer|conduct|palm of hand\t12\t8\t1\n排\tハイ\t\trepudiate|exclude|expel|reject|line up\t11\t8\t1\n掘\tクツ\tほ.る\tdig|delve|excavate\t11\t8\t2\n掛\tカイ|ケイ\tか.ける|-か.ける|か.け|-か.け|-が.け|か.かる|-か.かる|-が.かる|か.かり|-が.かり|かかり|-がかり\thang|suspend|depend|arrive at|tax\t11\t8\t3\n掟\tトウ|チョウ|ジョウ|テイ\tおきて\tlaw|commandments|regulations\t11\t\t\n掠\tリャク|リョウ\tかす.める|かす.る|かす.れる\tpillage|rob|graze|skim|sweep over\t11\t9\t\n採\tサイ\tと.る\tpick|take|fetch|take up\t11\t5\t2\n探\tタン\tさぐ.る|さが.す\tgrope|search|look for\t11\t6\t3\n接\tセツ|ショウ\tつ.ぐ\ttouch|contact|adjoin|piece together\t11\t5\t2\n控\tコウ\tひか.える|ひか.え\twithdraw|draw in|hold back|refrain from|be moderate\t11\t8\t1\n推\tスイ\tお.す\tconjecture|infer|guess|suppose|support\t11\t6\t1\n措\tソ\tお.く\tset aside|give up|suspend|discontinue|lay aside\t11\t8\t1\n掬\tキク|コク\tきく.す|むす.ぶ|すく.う|たなごころ\tscoop up water with the hand\t11\t9\t\n掲\tケイ\tかか.げる\tput up (a notice)|put up|hoist|display|hang out\t11\t8\t1\n掴\tカク\tつか.む|つか.まえる|つか.まる\tcatch|seize|grasp|hold|arrest\t11\t\t\n揃\tセン\tそろ.える|そろ.う|そろ.い|き.る\tbe complete|uniform|all present\t12\t9\t\n揉\tジュウ\tも.む|も.める\trub|massage|shampoo|debate vigorously|train\t12\t\t\n描\tビョウ\tえが.く|か.く\tsketch|compose|write|draw|paint\t11\t8\t1\n提\tテイ|チョウ|ダイ\tさ.げる\tpropose|take along|carry in hand\t12\t5\t1\n揚\tヨウ\tあ.げる|-あ.げ|あ.がる\traise|elevate|hoist|praise|extol\t12\t8\t1\n換\tカン\tか.える|-か.える|か.わる\tinterchange|period|change|convert|replace\t12\t8\t2\n握\tアク\tにぎ.る\tgrip|hold|mould sushi|bribe\t12\t8\t1\n揭\tケイ|ケツ\tかかげる\traise|lift up|surname\t12\t10\t\n揮\tキ\tふる.う\tbrandish|wave|wag|swing|shake\t12\t6\t1\n援\tエン\t\tabet|help|save\t12\t8\t1\n揺\tヨウ\tゆ.れる|ゆ.る|ゆ.らぐ|ゆ.るぐ|ゆ.する|ゆ.さぶる|ゆ.すぶる|うご.く\tswing|shake|sway|rock|tremble\t12\t8\t1\n損\tソン\tそこ.なう|そこな.う|-そこ.なう|そこ.ねる|-そこ.ねる\tdamage|loss|disadvantage|hurt|injure\t13\t5\t2\n搖\tヨウ\tゆ.れる|ゆ.らぐ|ゆ.るぐ|ゆ.する|ゆ.さぶる|ゆ.すぶる|うご.く\twag|swing|wave|shake|scull\t13\t10\t\n搜\tソウ|シュ|シュウ\tさが.す\tsearch|seek|investigate\t13\t10\t\n搬\tハン\t\tconveyor|carry|transport\t13\t8\t1\n搭\tトウ\t\tboard|load (a vehicle)|ride\t12\t8\t1\n携\tケイ\tたずさ.える|たずさ.わる\tportable|carry (in hand)|armed with|bring along\t13\t8\t1\n搾\tサク\tしぼ.る\tsqueeze\t13\t8\t1\n摂\tセツ|ショウ\tおさ.める|かね.る|と.る\tvicarious|surrogate|act in addition to|take in|absorb\t13\t8\t1\n摑\tカク\tつか.む|つか.まえる|つか.まる\tbox one's ears|slap\t14\t9\t\n摘\tテキ\tつ.む\tpinch|pick|pluck|trim|clip\t14\t8\t1\n摩\tマ\tま.する|さす.る|す.る\tchafe|rub|polish|grind|scrape\t15\t8\t1\n摯\tシ\tいた.る\tgift|seriousness\t15\t8\t\n摺\tショウ|シュウ|ロウ\tす.る|ひだ\trub|fold|print (on cloth)\t14\t9\t\n撃\tゲキ\tう.つ\tbeat|attack|defeat|conquer\t15\t8\t1\n撒\tサン|サツ\tま.く\tscatter|sprinkle|give them the slip\t15\t9\t\n撞\tドウ|トウ|シュ\tつ.く\tthrust|pierce|stab|prick\t15\t9\t\n撤\tテツ\t\tremove|withdraw|disarm|dismantle|reject\t15\t8\t1\n撫\tブ|フ\tな.でる\tstroke|pat|smooth down\t15\t9\t\n播\tハ|バン|ハン\tま.く\tplant|sow\t15\t9\t\n撮\tサツ\tと.る|つま.む|-ど.り\tsnapshot|take pictures\t15\t8\t1\n撰\tサン|セン\tせん.する|えら.む|えら.ぶ\tcomposing|editing|compiling|selecting\t15\t9\t\n撲\tボク\t\tslap|strike|hit|beat|tell\t15\t8\t1\n擁\tヨウ\t\thug|embrace|possess|protect|lead\t16\t8\t1\n擊\tゲキ\tう.つ\tstrike|hit|beat|attack|fight\t17\t10\t\n操\tソウ|サン\tみさお|あやつ.る\tmaneuver|manipulate|operate|steer|chastity\t16\t6\t1\n擢\tテキ|タク\tぬ.く|ぬき.んでる\texcel in|surpass|pull out|select\t17\t9\t\n擦\tサツ\tす.る|す.れる|-ず.れ|こす.る|こす.れる\tgrate|rub|scratch|scrape|chafe\t17\t8\t1\n擬\tギ\tまが.い|もど.き\tmimic|aim (a gun) at|nominate|imitate\t17\t8\t1\n攘\tジョウ\tぬす.む|はら.う\tchase away|steal\t20\t\t\n攝\tセツ|ショウ\tおさ.める|かね.る|と.る\tsurrogate|act in addition to\t21\t10\t\n支\tシ\tささ.える|つか.える|か.う\tbranch|support|sustain|branch radical (no. 65)\t4\t5\t3\n收\tシュウ\tおさ.める|おさ.まる\tincome\t6\t10\t\n改\tカイ\tあらた.める|あらた.まる\treformation|change|modify|mend|renew\t7\t4\t2\n攻\tコウ\tせ.める\taggression|attack|criticize|polish\t7\t8\t1\n放\tホウ\tはな.す|-っぱな.し|はな.つ|はな.れる|こ.く|ほう.る\tset free|release|fire|shoot|emit\t8\t3\t3\n政\tセイ|ショウ\tまつりごと|まん\tpolitics|government\t9\t5\t3\n故\tコ\tゆえ|ふる.い|もと\thappenstance|especially|intentionally|reason|cause\t9\t5\t1\n敍\tジョ\tつい.ず|ついで\texpress|state|relate|narrate\t11\t10\t\n敏\tビン\tさとい\tcleverness|agile|alert\t10\t8\t1\n救\tキュウ\tすく.う\tsalvation|save|help|rescue|reclaim\t11\t4\t1\n敗\tハイ\tやぶ.れる\tfailure|defeat|reversal\t11\t4\t3\n教\tキョウ\tおし.える|おそ.わる\tteach|faith|doctrine\t11\t2\t4\n敢\tカン\tあ.えて|あ.えない|あ.えず\tdaring|brave|bold|sad|tragic\t12\t8\t1\n散\tサン\tち.る|ち.らす|-ち.らす|ち.らかす|ち.らかる|ち.らばる|ばら|ばら.ける\tscatter|disperse|spend|squander\t12\t4\t3\n敦\tトン|タイ|ダン|チョウ\tあつ.い\tindustry|kindliness\t12\t9\t1\n敬\tケイ|キョウ\tうやま.う\tawe|respect|honor|revere\t12\t6\t2\n数\tスウ|ス|サク|ソク|シュ\tかず|かぞ.える|しばしば|せ.める|わずらわ.しい\tnumber|strength|fate|law|figures\t13\t2\t3\n整\tセイ\tととの.える|ととの.う\torganize|arranging|tune|tone|meter\t16\t3\t1\n敵\tテキ\tかたき|あだ|かな.う\tenemy|foe|opponent\t15\t5\t1\n敷\tフ\tし.く|-し.き\tspread|pave|sit|promulgate\t15\t8\t1\n文\tブン|モン\tふみ|あや\tsentence|literature|style|art|decoration\t4\t1\t4\n斉\tセイ|サイ\tそろ.う|ひと.しい|ひと.しく|あたる|はやい\tadjusted|alike|equal|similar variety of\t8\t8\t1\n斎\tサイ\tとき|つつし.む|ものいみ|い.む|いわ.う|いつ.く\tpurification|Buddhist food|room|worship|avoid\t11\t8\t1\n斐\tヒ|イ\t\tbeautiful|patterned\t12\t9\t1\n斑\tハン\tふ|まだら\tspot|blemish|speck|patches\t12\t8\t\n斗\tト|トウ\t\tBig Dipper|ten sho (vol)|sake dipper|dots and cross radical (no. 68)\t4\t8\t1\n料\tリョウ\t\tfee|materials\t10\t4\t4\n斜\tシャ\tなな.め|はす\tdiagonal|slanting|oblique\t11\t8\t1\n斡\tアツ|カン|ワツ\tめぐ.る|めぐ.らす\tgo around|rule|administer\t14\t9\t\n斤\tキン\t\taxe|1.32 lb|catty|counter for loaves of bread|axe radical (no. 69)\t4\t8\t1\n斥\tセキ\tしりぞ.ける\treject|retreat|recede|withdraw|repel\t5\t8\t1\n斧\tフ\tおの\tax|hatchet\t8\t9\t\n斬\tザン|サン|セン|ゼン\tき.る\tbeheading|kill|murder\t11\t8\t\n断\tダン\tた.つ|ことわ.る|さだ.める\tseverance|decline|refuse|apologize|warn\t11\t5\t3\n斯\tシ\tか|こう|か.く|この|これ|ここに\tthis|thus|such|verbal pause\t12\t9\t\n新\tシン\tあたら.しい|あら.た|あら-|にい-\tnew\t13\t2\t4\n方\tホウ\tかた|-かた|-がた\tdirection|person|alternative\t4\t2\t4\n於\tオ|ヨ\tおい.て|お.ける|ああ|より\tat|in|on|as for\t8\t9\t1\n施\tシ|セ\tほどこ.す\tgive|bestow|perform|alms\t9\t8\t1\n旅\tリョ\tたび\ttrip|travel\t10\t3\t4\n旋\tセン\tめ.ぐる|いばり\trotation|go around\t11\t8\t1\n族\tゾク\t\ttribe|family\t11\t3\t4\n旗\tキ\tはた\tnational flag|banner|standard\t14\t4\t1\n既\tキ\tすで.に\tpreviously|already|long ago\t10\t8\t1\n日\tニチ|ジツ\tひ|-び|-か\tday|sun|Japan|counter for days\t4\t1\t5\n旦\tタン|ダン\tあき.らか|あきら|ただし|あさ|あした\tdaybreak|dawn|morning\t5\t8\t1\n旧\tキュウ\tふる.い|もと\told times|old things|old friend|former|ex-\t5\t5\t2\n旨\tシ\tむね|うま.い\tdelicious|relish|show a liking for|purport|will\t6\t8\t1\n早\tソウ|サッ\tはや.い|はや|はや-|はや.まる|はや.める|さ-\tearly|fast\t6\t1\t4\n旬\tジュン|シュン\t\tdecameron|ten-day period|season (for specific products)\t6\t8\t1\n旭\tキョク\tあさひ\trising sun|morning sun\t6\t9\t1\n旺\tオウ|キョウ|ゴウ\tかがや.き|うつくし.い|さかん\tflourishing|successful|beautiful|vigorous\t8\t8\t1\n昂\tコウ|ゴウ\tあ.がる|たか.い|たか.ぶる\trise\t8\t9\t1\n昆\tコン\t\tdescendants|elder brother|insect\t8\t8\t1\n昇\tショウ\tのぼ.る\trise up\t8\t8\t2\n昊\tコウ\tそら\tsky|big\t8\t9\t\n昌\tショウ\tさかん\tprosperous|bright|clear\t8\t9\t1\n明\tメイ|ミョウ|ミン\tあ.かり|あか.るい|あか.るむ|あか.らむ|あき.らか|あ.ける|-あ.け|あ.く|あ.くる|あ.かす\tbright|light\t8\t2\t4\n昏\tコン\tくら.い|くれ\tdark|evening|dusk\t8\t9\t\n易\tエキ|イ\tやさ.しい|やす.い\teasy|ready to|simple|fortune-telling|divination\t8\t5\t3\n昔\tセキ|シャク\tむかし\tonce upon a time|antiquity|old times\t8\t3\t3\n星\tセイ|ショウ\tほし|-ぼし\tstar|spot|dot|mark\t9\t2\t2\n映\tエイ\tうつ.る|うつ.す|は.える|-ば.え\treflect|reflection|projection\t9\t6\t4\n春\tシュン\tはる\tspringtime|spring (season)\t9\t2\t4\n昧\tマイ|バイ\tくら.い|むさぼ.る\tdark|foolish\t9\t8\t\n昨\tサク\t\tyesterday|previous\t9\t4\t3\n昭\tショウ\t\tshining|bright\t9\t3\t1\n是\tゼ|シ\tこれ|この|ここ\tjust so|this|right|justice\t9\t8\t1\n昴\tコウ|ボウ\tすばる\tthe Pleiades\t9\t9\t1\n昼\tチュウ\tひる\tdaytime|noon\t9\t2\t4\n時\tジ\tとき|-どき\ttime|hour\t10\t2\t5\n晃\tコウ\tあきらか\tclear\t10\t9\t1\n晄\tコウ\tあきらか\tclear\t10\t9\t\n晋\tシン\tすす.む\tadvance\t10\t9\t1\n晏\tアン\tおそ.い\tlate|quiet|sets (sun)\t10\t9\t1\n晒\tサイ|シ\tさら.す|さらし\tbleach|refine|expose|air\t10\t9\t\n晚\tバン\tくれ|おそい\tnight|evening|late\t11\t10\t\n晝\tチュウ\tひる\tdaytime|daylight\t11\t10\t\n晟\tセイ|ジョウ\tあきらか\tclear\t11\t9\t1\n晦\tカイ\tつごもり|くら.い|みそか|くら.む\tdark|disappear\t11\t9\t\n晨\tシン\tあした|とき|あさ\tmorning|early\t11\t9\t1\n晩\tバン\t\tnightfall|night\t12\t6\t3\n普\tフ\tあまね.く|あまねし\tuniversal|wide(ly)|generally|Prussia\t12\t8\t2\n景\tケイ\t\tscenery|view\t12\t4\t3\n晴\tセイ\tは.れる|は.れ|は.れ-|-ば.れ|は.らす\tclear up\t12\t2\t3\n晶\tショウ\t\tsparkle|clear|crystal\t12\t8\t1\n智\tチ\t\twisdom|intellect|reason\t12\t9\t1\n暁\tギョウ|キョウ\tあかつき|さと.る\tdaybreak|dawn|in the event\t12\t8\t1\n暇\tカ\tひま|いとま\tspare time|rest|leisure|time|leave of absence\t13\t8\t1\n暉\tキ\tかが.やく\tshine|light\t13\t9\t1\n暑\tショ\tあつ.い\tsultry|hot|summer heat\t12\t3\t1\n暖\tダン|ノン\tあたた.か|あたた.かい|あたた.まる|あたた.める\twarmth\t13\t6\t1\n暗\tアン\tくら.い|くら.む|くれ.る\tdarkness|disappear|shade|informal|grow dark\t13\t3\t3\n暢\tチョウ\tのび.る\tstretch\t14\t9\t1\n暦\tレキ|リャク\tこよみ\tcalendar|almanac\t14\t8\t1\n暫\tザン\tしばら.く\ttemporarily|a while|moment|long time\t15\t8\t1\n暮\tボ\tく.れる|く.らす\tevening|twilight|season's end|livelihood|make a living\t14\t6\t3\n暴\tボウ|バク\tあば.く|あば.れる\toutburst|rave|fret|force|violence\t15\t5\t2\n曆\tレキ\tこよみ\tcalendar|era\t16\t10\t\n曇\tドン\tくも.る\tcloudy weather|cloud up\t16\t8\t2\n曉\tキョウ|ギョウ\tあかつき|さと.る\tdawn|daybreak|clear|explicit\t16\t10\t\n曖\tアイ\tくら.い\tdark|not clear\t17\t8\t\n曙\tショ\tあけぼの\tdawn|daybreak\t17\t9\t1\n曜\tヨウ\t\tweekday\t18\t2\t4\n曝\tバク|ホク|ボク\tさら.す\tbleach|refine|expose|air\t19\t9\t\n曲\tキョク\tま.がる|ま.げる|くま\tbend|music|melody|composition|pleasure\t6\t3\t3\n曳\tエイ\tひ.く\tpull|tug|jerk|admit|install\t7\t9\t\n更\tコウ\tさら|さら.に|ふ.ける|ふ.かす\tgrow late|night watch|sit up late|of course|renew\t7\t8\t3\n書\tショ\tか.く|-が.き|-がき\twrite\t10\t2\t5\n曹\tソウ|ゾウ\t\toffice|official|comrade|fellow\t11\t8\t1\n曽\tソウ|ソ|ゾウ\tかつ|かつて|すなわち\tformerly|once|before|ever|never\t11\t8\t\n曾\tソウ|ソ|ゾウ\tかつ.て|か.って|すなわち\tonce|before|formerly|ever|never\t12\t10\t\n替\tタイ\tか.える|か.え-|か.わる\texchange|spare|substitute|per-\t12\t8\t2\n最\tサイ|シュ\tもっと.も|つま\tutmost|most|extreme\t12\t4\t3\n月\tゲツ|ガツ\tつき\tmonth|moon\t4\t1\t5\n有\tユウ|ウ\tあ.る\tpossess|have|exist|happen|occur\t6\t3\t4\n朋\tホウ\tとも\tcompanion|friend\t8\t9\t1\n服\tフク\t\tclothing|admit|obey|discharge\t8\t3\t4\n朔\tサク\tついたち\tconjunction (astronomy)|first day of month|north\t10\t9\t1\n朕\tチン\t\tmajestic plural|imperial we\t10\t8\t1\n朗\tロウ\tほが.らか|あき.らか\tmelodious|clear|bright|serene|cheerful\t10\t6\t1\n望\tボウ|モウ\tのぞ.む|もち\tambition|full moon|hope|desire|aspire to\t11\t4\t3\n朝\tチョウ\tあさ\tmorning|dynasty|regime|epoch|period\t12\t2\t4\n期\tキ|ゴ\t\tperiod|time|date|term\t12\t3\t3\n朧\tロウ\tおぼろ\thaziness|dreaminess|gloom\t20\t\t\n木\tボク|モク\tき|こ-\ttree|wood\t4\t1\t5\n未\tミ|ビ\tいま.だ|ま.だ|ひつじ\tun-|not yet|hitherto|still|even now\t5\t4\t3\n末\tマツ|バツ\tすえ|うら|うれ\tend|close|tip|powder|posterity\t5\t4\t3\n本\tホン\tもと\tbook|present|main|origin|true\t5\t1\t5\n札\tサツ\tふだ\ttag|paper money|counter for bonds|placard|bid\t5\t4\t2\n朱\tシュ\tあけ\tvermilion|cinnabar|scarlet|red|bloody\t6\t8\t1\n朴\tボク\tほう|ほお|えのき\tcrude|simple|plain|docile\t6\t8\t1\n机\tキ\tつくえ\tdesk|table\t6\t6\t2\n朽\tキュウ\tく.ちる\tdecay|rot|remain in seclusion\t6\t8\t1\n杉\tサン\tすぎ\tcedar|cryptomeria\t7\t8\t1\n李\tリ\tすもも\tplum\t7\t9\t1\n杏\tキョウ|アン|コウ\tあんず\tapricot\t7\t9\t1\n材\tザイ\t\tlumber|log|timber|wood|materials\t7\t4\t2\n村\tソン\tむら\tvillage|town\t7\t1\t2\n杖\tジョウ\tつえ\tstaff|cane\t7\t9\t\n杜\tト|トウ|ズ\tもり|ふさ.ぐ|やまなし\twoods|grove\t7\t9\t1\n束\tソク\tたば|たば.ねる|つか|つか.ねる\tbundle|sheaf|ream|tie in bundles|govern\t7\t4\t3\n条\tジョウ|チョウ|デキ\tえだ|すじ\tarticle|clause|counter for articles, clauses, paragraphs, etc.|twig|item\t7\t5\t1\n来\tライ|タイ\tく.る|きた.る|きた.す|き.たす|き.たる|き|こ\tcome|due|next|cause|become\t7\t2\t5\n杭\tコウ\tくい\tstake|post|picket\t8\t9\t\n杯\tハイ\tさかずき\tcounter for cupfuls|wine glass|glass|toast\t8\t8\t3\n東\tトウ\tひがし\teast\t8\t2\t5\n杵\tショ|ソ\tきね\twooden pestle\t8\t9\t\n杷\tハ\tつか\tkind of rake|loquat\t8\t9\t\n松\tショウ\tまつ\tpine tree\t8\t4\t1\n板\tハン|バン\tいた\tplank|board|plate|stage\t8\t3\t2\n枇\tビ|ヒ\t\tloquat|spoon\t8\t9\t\n析\tセキ\t\tchop|divide|tear|analyze\t8\t8\t1\n枕\tチン|シン\tまくら\tpillow\t8\t8\t\n林\tリン\tはやし\tgrove|forest\t8\t1\t2\n枚\tマイ|バイ\t\tsheet of...|counter for flat thin objects or sheets\t8\t6\t2\n果\tカ\tは.たす|はた.す|-は.たす|は.てる|-は.てる|は.て\tfruit|reward|carry out|achieve|complete\t8\t4\t3\n枝\tシ\tえだ\tbough|branch|twig|limb|counter for branches\t8\t5\t2\n枠\t\tわく\tframe|framework|spindle|spool|bounding-box\t8\t8\t1\n枢\tスウ|シュ\tとぼそ|からくり\thinge|pivot|door\t8\t8\t1\n枯\tコ\tか.れる|か.らす\twither|die|dry up|be seasoned\t9\t8\t2\n架\tカ\tか.ける|か.かる\terect|frame|mount|support|shelf\t9\t8\t1\n柄\tヘイ\tがら|え|つか\tdesign|pattern|build|nature|character\t9\t8\t1\n柊\tシュ|シュウ\tひいらぎ\tholly\t9\t9\t1\n柏\tハク|ヒャク|ビャク\tかしわ\toak|cypress\t9\t9\t\n某\tボウ\tそれがし|なにがし\tso-and-so|one|a certain|that person\t9\t8\t1\n柑\tコン|カン\t\tcitrus|orange\t9\t9\t\n染\tセン\tそ.める|そ.まる|し.みる|し.み\tdye|color|paint|stain|print\t9\t6\t1\n柔\tジュウ|ニュウ\tやわ.らか|やわ.らかい|やわ|やわ.ら\ttender|weakness|gentleness|softness\t9\t8\t2\n柘\tシャ|ジャク\tそ|つげ|やまぐわ\twild mulberry\t9\t9\t\n柚\tユ|ユウ|ジク\tゆず\tcitron\t9\t9\t1\n柱\tチュウ\tはしら\tpillar|post|cylinder|support\t9\t3\t2\n柳\tリュウ\tやなぎ\twillow\t9\t8\t1\n柴\tサイ|シ\tしば\tbrush|firewood\t10\t9\t\n柵\tサク|サン\tしがら.む|しがらみ|とりで|やらい\tstockade|fence|weir|entwine around\t9\t8\t\n査\tサ\t\tinvestigate\t9\t5\t2\n柾\t\tまさ|まさめ|まさき\tstraight grain|spindle tree|(kokuji)\t9\t9\t1\n柿\tシ\tかき\tpersimmon\t9\t8\t\n栃\t\tとち\thorse chestnut|(kokuji)\t9\t4\t\n栄\tエイ|ヨウ\tさか.える|は.え|-ば.え|は.える|え\tflourish|prosperity|honor|glory|splendor\t9\t4\t2\n栓\tセン\t\tplug|bolt|cork|bung|stopper\t10\t8\t1\n栖\tセイ\tす.む\tnest|rookery|hive|cobweb|den\t10\t9\t\n栗\tリツ|リ\tくり|おののく\tchestnut\t10\t9\t1\n栞\tカン\tしおり\tbookmark|guidebook\t10\t9\t1\n校\tコウ|キョウ\t\texam|school|printing|proof|correction\t10\t1\t5\n株\tシュ\tかぶ\tstocks|stump|shares|stock|counter for small plants\t10\t6\t1\n核\tカク\t\tnucleus|core|kernel\t10\t8\t1\n根\tコン\tね|-ね\troot|radical|head (pimple)\t10\t3\t2\n格\tカク|コウ|キャク|ゴウ\t\tstatus|rank|capacity|character|case (law, grammar)\t10\t5\t3\n栽\tサイ\t\tplantation|planting\t10\t8\t1\n桁\tコウ\tけた\tbeam|girder|spar|unit or column (accounting)\t10\t8\t\n桂\tケイ\tかつら\tJapanese Judas-tree|cinnamon tree\t10\t9\t1\n桃\tトウ\tもも\tpeach\t10\t8\t1\n案\tアン\tつくえ\tplan|suggestion|draft|ponder|fear\t10\t4\t1\n桐\tトウ|ドウ\tきり\tpaulownia\t10\t9\t1\n桑\tソウ\tくわ\tmulberry\t10\t8\t1\n桔\tキツ|ケツ\t\tused in plant names\t10\t9\t\n桜\tオウ|ヨウ\tさくら\tcherry\t10\t5\t1\n桟\tサン|セン\tかけはし\tscaffold|cleat|frame|jetty|bolt (door)\t10\t8\t1\n桧\tカイ\tひのき|ひ\tJapanese cypress\t10\t9\t\n桶\tヨウ|トウ\tおけ\ttub|bucket\t11\t9\t\n梁\tリョウ\tはり|うつばり|うちばり|やな|はし\tweir|fish trap|beam|girder\t11\t9\t\n梅\tバイ\tうめ\tplum\t10\t4\t1\n梓\tシ\tあずさ\tcatalpa tree|woodblock printing\t11\t9\t1\n梗\tコウ|キョウ\tふさぐ|やまにれ|おおむね\tfor the most part|close up|flower stem\t11\t8\t\n梛\tダ|ナ\tなぎ\ttype of tall evergreen tree\t11\t9\t\n條\tジョウ|チョウ|デキ\tえだ|すじ\tarticle|counter for articles, clauses, paragraphs, etc.|twig|ray of light\t11\t10\t\n梟\tキョウ\tふくろう\towl|expose\t11\t\t\n梢\tショウ\tこずえ|くすのき\ttreetops|twig\t11\t9\t1\n梧\tゴ\tあおぎり\tChinese parasol tree|phoenix tree\t11\t9\t1\n梨\tリ\tなし\tpear tree\t11\t4\t1\n梯\tテイ|タイ\tはしご\tladder|stairs|insatiable drinking\t11\t9\t\n械\tカイ\tかせ\tcontraption|fetter|machine|instrument\t11\t4\t2\n梶\tビ\tかじ|こずえ\tsculling oar\t11\t9\t\n棄\tキ\tす.てる\tabandon|throw away|discard|resign|reject\t13\t8\t1\n棋\tキ\tご\tchess piece|Japanese chess|shogi\t12\t8\t1\n棒\tボウ\t\trod|stick|cane|pole|club\t12\t6\t2\n棗\tソウ\tなつめ\tjujube\t12\t\t\n棘\tキョク\tいばら|とげ\tthorn|splinter|spine|biting words|briers\t12\t\t\n棚\tホウ\tたな|-だな\tshelf|ledge|rack|mount|mantle\t12\t8\t1\n棟\tトウ\tむね|むな-\tridgepole|ridge\t12\t8\t1\n森\tシン\tもり\tforest|woods\t12\t1\t2\n棲\tセイ\tす.む\tlive|dwell\t12\t9\t\n棺\tカン\t\tcoffin|casket\t12\t8\t1\n椀\tワン\tはち\twooden or lacquered bowl\t12\t9\t\n椅\tイ\t\tchair\t12\t8\t\n椋\tリョウ\tむく\ttype of deciduous tree|grey starling\t12\t9\t1\n植\tショク\tう.える|う.わる\tplant\t12\t3\t2\n椎\tツイ|スイ\tつち|う.つ\tchinquapin|mallet|spine\t12\t8\t1\n椒\tショウ\tはじかみ\tJapanese pepper tree\t12\t\t\n椛\t\tかば|もみじ\tautumn foliage|birch|maple|(kokuji)\t11\t9\t\n検\tケン\tしら.べる\texamination|investigate\t12\t5\t1\n椰\tヤ\tやし\tcoconut tree\t13\t9\t1\n椿\tチン|チュン\tつばき\tcamellia\t13\t9\t1\n楊\tヨウ\tやなぎ\twillow\t13\t9\t1\n楓\tフウ\tかえで\tmaple\t13\t9\t1\n楕\tダ|タ\t\tellipse\t13\t9\t\n楚\tソ|ショ\tいばら|しもと|すわえ\twhip|cane\t13\t9\t\n楠\tナン|ダン|ゼン|ネン\tくす|くすのき\tcamphor tree\t13\t9\t1\n楢\tシュウ|ユウ\tなら\toak\t13\t9\t\n業\tギョウ|ゴウ\tわざ\tbusiness|vocation|arts|performance\t13\t3\t4\n楯\tジュン\tたて\tshield|buckler|pretext\t13\t9\t\n極\tキョク|ゴク\tきわ.める|きわ.まる|きわ.まり|きわ.み|き.める|-ぎ.め|き.まる\tpoles|settlement|conclusion|end|highest rank\t13\t4\t2\n楷\tカイ\t\tsquare character style|correctness\t13\t8\t\n楼\tロウ\tたかどの\twatchtower|lookout|high building\t13\t8\t1\n楽\tガク|ラク|ゴウ\tたの.しい|たの.しむ|この.む\tmusic|comfort|ease\t13\t2\t4\n概\tガイ\tおおむ.ね\toutline|condition|approximation|generally\t14\t8\t1\n榊\t\tさかき\tsacred Shinto tree|(kokuji)\t14\t9\t\n榎\tカ\tえのき\tlotus tree|nettle tree|hackberry\t14\t9\t\n榛\tシン|ハン\tはしばみ|はり\thazelnut|filbert\t14\t9\t1\n榮\tエイ|ヨウ\tさか.える|は.える|え\tflourish|prosperity|honour|glory|splendour\t14\t10\t\n榴\tル|リュウ|リョウ\tざくろ\tpomegranate\t14\t\t\n槇\tテン|シン\tまき|こずえ\ttwig|Chinese black pine\t14\t9\t\n構\tコウ\tかま.える|かま.う\tposture|build|pretend\t14\t5\t3\n槌\tツイ\tつち\thammer|mallet\t14\t9\t\n槍\tソウ|ショウ\tやり\tspear|lance|javelin\t14\t9\t\n様\tヨウ|ショウ\tさま|さん\tEsq.|way|manner|situation|polite suffix\t14\t3\t3\n槙\tテン|シン\tまき|こずえ\ttwig|ornamental evergreen\t14\t9\t1\n槻\tキ\tつき\tZelkova tree\t15\t9\t1\n槽\tソウ\tふね\tvat|tub|tank\t15\t8\t1\n樂\tガク|ラク|ゴウ\tたの.しい|たの.しむ|この.む\tmusic|comfort\t15\t10\t\n樋\tトウ\tひ|とい\twater pipe|gutter|downspout|conduit\t15\t9\t\n標\tヒョウ\tしるべ|しるし\tsignpost|seal|mark|stamp|imprint\t15\t4\t1\n樟\tショウ\tくす\tcamphor\t15\t9\t\n模\tモ|ボ\t\timitation|copy|mock\t14\t6\t1\n樣\tヨウ|ショウ\tさま\tEsq.|way|manner|situation|polite suffix\t15\t10\t\n権\tケン|ゴン\tおもり|かり|はか.る\tauthority|power|rights\t15\t6\t3\n横\tオウ\tよこ\tsideways|side|horizontal|width|woof\t15\t3\t3\n樫\t\tかし\tevergreen oak|(kokuji)\t16\t9\t\n樹\tジュ\tき\ttimber|trees|wood|establish|set up\t16\t6\t1\n樺\tカ\tかば|かんば\tbirch|dark red\t14\t9\t1\n樽\tソン\tたる\tbarrel|cask|keg\t16\t9\t\n橋\tキョウ\tはし\tbridge\t16\t3\t2\n橘\tキツ\tたちばな\tmandarin orange\t16\t9\t1\n橙\tトウ\tだいだい\tbitter orange\t16\t9\t\n機\tキ\tはた\tloom|mechanism|machine|airplane|opportunity\t16\t4\t3\n橫\tオウ|コウ\tよこ|よこたわる|よこたえる\tacross|horizontal|lateral\t16\t10\t\n檀\tダン|タン\tまゆみ\tcedar|sandlewood|spindle tree\t17\t9\t1\n檎\tキン|ゴン|ゴ\t\tapple\t17\t9\t\n檜\tカイ\tひのき|ひ\tJapanese cypress\t17\t9\t\n檢\tケン\tしら.べる\tcheck|examine\t17\t10\t\n檻\tカン\tおり|おばしま|てすり\tpen|corral|cell|jail\t19\t\t\n櫂\tトウ|タク\tかい|かじ\toar|scull|paddle\t18\t9\t\n櫓\tロ\tやぐら|おおだて\toar|tower\t19\t9\t\n櫛\tシツ\tくし|くしけず.る\tcomb\t19\t9\t\n櫻\tオウ|ヨウ\tさくら\tcherry\t21\t10\t\n欄\tラン\tてすり\tcolumn|handrail|blank|space\t20\t8\t1\n欠\tケツ|ケン\tか.ける|か.く\tlack|gap|fail|yawning radical (no. 76)\t4\t4\t3\n次\tジ|シ\tつ.ぐ|つぎ\tnext|order|sequence\t6\t3\t3\n欣\tキン|ゴン|コン\tよろこ.ぶ|よろこ.び\ttake pleasure in|rejoice\t8\t9\t1\n欧\tオウ\tうた.う|は.く\tEurope\t8\t8\t2\n欲\tヨク\tほっ.する|ほ.しい\tlonging|covetousness|greed|passion|desire\t11\t6\t3\n欺\tギ\tあざむ.く\tdeceit|cheat|delude\t12\t8\t1\n欽\tキン|コン\tつつし.む\trespect|revere|long for\t12\t9\t1\n款\tカン\t\tgoodwill|article|section|friendship|collusion\t12\t8\t1\n歌\tカ\tうた|うた.う\tsong|sing\t14\t2\t4\n歎\tタン\tなげ.く|なげ.き\tgrief|lamentation\t15\t9\t\n歓\tカン\tよろこ.ぶ\tdelight|joy\t15\t8\t1\n止\tシ\tと.まる|-ど.まり|と.める|-と.める|-ど.め|とど.める|とど.め|とど.まる|や.める|や.む|-や.む|よ.す|-さ.す|-さ.し\tstop|halt\t4\t2\t4\n正\tセイ|ショウ\tただ.しい|ただ.す|まさ|まさ.に\tcorrect|justice|righteous|10**40\t5\t1\t4\n此\tシ\tこれ|この|ここ\tthis|current|next|coming|last\t6\t9\t\n步\tホ|ブ|フ\tあるく|あゆむ|あゆみ\tstep|pace|walk|stroll\t7\t10\t\n武\tブ|ム\tたけ|たけ.し\twarrior|military|chivalry|arms\t8\t5\t2\n歩\tホ|ブ|フ\tある.く|あゆ.む\twalk|counter for steps\t8\t2\t4\n歪\tワイ|エ\tいが.む|いびつ|ひず.む|ゆが.む\twarp|bend|strained|distort\t9\t\t\n歯\tシ\tよわい|は|よわ.い|よわい.する\ttooth|cog\t12\t3\t3\n歳\tサイ|セイ\tとし|とせ|よわい\tyear-end|age|occasion|opportunity\t13\t8\t3\n歴\tレキ|レッキ\t\tcurriculum|continuation|passage of time\t14\t4\t2\n死\tシ\tし.ぬ|し.に-\tdeath|die\t6\t3\t4\n殆\tタイ|サイ\tほとほと|ほとん.ど|あやうい\talmost|quite|really\t9\t9\t\n殉\tジュン\t\tmartyrdom|follow by resigning\t10\t8\t1\n殊\tシュ\tこと\tparticularly|especially|exceptionally\t10\t8\t1\n残\tザン|サン\tのこ.る|のこ.す|そこな.う|のこ.り\tremainder|leftover|balance\t10\t4\t3\n殖\tショク\tふ.える|ふ.やす\taugment|increase|multiply|raise\t12\t8\t1\n殲\tセン\tつく.す|ほろぼ.す\tmassacre\t21\t\t\n殴\tオウ\tなぐ.る\tassault|hit|beat|thrash\t8\t8\t1\n段\tダン|タン\t\tgrade|steps|stairs\t9\t6\t3\n殺\tサツ|サイ|セツ\tころ.す|-ごろ.し|そ.ぐ\tkill|murder|butcher|slice off|split\t10\t4\t3\n殻\tカク|コク|バイ\tから|がら\thusk|nut shell\t11\t8\t1\n殿\tデン|テン\tとの|-どの\tMr.|hall|mansion|palace|temple\t13\t8\t2\n毀\tキ\tこぼ.つ|こわ.す|こぼ.れる|こわ.れる|そし.る|やぶ.る\tbreak|destroy|censure|be chipped|be scratched\t13\t8\t\n毅\tキ|ギ\tつよ.い\tstrong\t15\t9\t1\n母\tボ\tはは|も\tmother\t5\t2\t5\n毎\tマイ\tごと|-ごと.に\tevery\t6\t2\t5\n每\tマイ|バイ\tつね\tevery|each\t7\t10\t\n毒\tドク\t\tpoison|virus|venom|germ|harm\t8\t4\t2\n比\tヒ\tくら.べる\tcompare|race|ratio|Philippines\t4\t5\t2\n毘\tヒ|ビ\tたす.ける\thelp|assist\t9\t9\t\n毛\tモウ\tけ\tfur|hair|feather|down\t4\t2\t2\n毬\tキュウ\tいが|まり\tburr|ball\t11\t9\t1\n氏\tシ\tうじ|-うじ\tfamily name|surname|clan\t4\t4\t1\n民\tミン\tたみ\tpeople|nation|subjects\t5\t4\t3\n気\tキ|ケ\tき\tspirit|mind|air|atmosphere|mood\t6\t1\t5\n氣\tキ|ケ\tいき\tspirit|mind|air|atmosphere|mood\t10\t10\t\n水\tスイ\tみず|みず-\twater\t4\t1\t5\n氷\tヒョウ\tこおり|ひ|こお.る\ticicle|ice|hail|freeze|congeal\t5\t3\t2\n永\tエイ\tなが.い\teternity|long|lengthy\t5\t5\t2\n氾\tハン\tひろ.がる\tspread out|wide\t5\t8\t\n汀\tテイ\tみぎわ|なぎさ\twater's edge|shore|bank\t5\t9\t\n汁\tジュウ\tしる|-しる|つゆ\tsoup|juice|broth|sap|gravy\t5\t8\t1\n求\tキュウ|グ\tもと.める\trequest|want|wish for|require|demand\t7\t4\t3\n汎\tハン|ブ|フウ|ホウ|ホン\tただよ.う|ひろ.い\tpan-\t6\t8\t\n汐\tセキ\tしお|うしお|せい\teventide|tide|salt water|opportunity\t6\t9\t1\n汗\tカン\tあせ\tsweat|perspire\t6\t8\t2\n汚\tオ\tけが.す|けが.れる|けが.らわしい|よご.す|よご.れる|きたな.い\tdirty|pollute|disgrace|rape|defile\t6\t8\t2\n汝\tジョ\tなんじ|なれ|い|うぬ|いまし|し|しゃ|な|なむち|まし|みまし\tyou|thou\t6\t9\t\n江\tコウ\tえ\tcreek|inlet|bay\t6\t8\t1\n池\tチ\tいけ\tpond|cistern|pool|reservoir\t6\t2\t2\n汰\tタ|タイ\tおご.る|にご.る|よな.げる\twashing|sieving|filtering|weeding out|luxury\t7\t8\t1\n汲\tキュウ\tく.む\tdraw (water)|ladle|scoop|pump\t6\t9\t\n決\tケツ\tき.める|-ぎ.め|き.まる|さ.く\tdecide|fix|agree upon|appoint\t7\t3\t3\n汽\tキ\t\tvapor|steam\t7\t2\t1\n沃\tヨウ|ヨク|オク\tそそ.ぐ\tfertility\t7\t8\t\n沈\tチン|ジン\tしず.む|しず.める\tsink|be submerged|subside|be depressed|aloes\t7\t8\t2\n沌\tトン\tくら.い\tprimeval chaos\t7\t9\t\n沓\tトウ\tくつ\tshoes|boots\t8\t9\t\n沖\tチュウ\tおき|おきつ|ちゅう.する|わく\topen sea|offing|rise high into sky\t7\t4\t1\n沙\tサ|シャ\tすな|よなげる\tsand\t7\t8\t1\n没\tボツ|モツ\tおぼ.れる|しず.む|ない\tdrown|sink|hide|fall into|disappear\t7\t8\t1\n沢\tタク\tさわ|うるお.い|うるお.す|つや\tswamp|marsh|brilliance|grace\t7\t8\t1\n沫\tマツ|バツ\tあわ|しぶき|つばき\tsplash|suds\t8\t9\t\n河\tカ\tかわ\triver\t8\t5\t2\n沸\tフツ\tわ.く|わ.かす\tseethe|boil|ferment|uproar|breed\t8\t8\t2\n油\tユ|ユウ\tあぶら\toil|fat\t8\t3\t2\n治\tジ|チ\tおさ.める|おさ.まる|なお.る|なお.す\treign|be at peace|calm down|subdue|quell\t8\t4\t3\n沼\tショウ\tぬま\tmarsh|lake|bog|swamp|pond\t8\t8\t1\n沿\tエン\tそ.う|-ぞ.い\trun alongside|follow along|run along|lie along\t8\t6\t1\n況\tキョウ\tまし.て|いわ.んや|おもむき\tcondition|situation\t8\t8\t2\n泉\tセン\tいずみ\tspring|fountain\t9\t6\t2\n泊\tハク\tと.まる|と.める\tovernight stay|put up at|ride at anchor\t8\t8\t2\n泌\tヒツ|ヒ\t\tooze|flow|soak in|penetrate|secrete\t8\t8\t1\n法\tホウ|ハッ|ホッ|フラン\tのり\tmethod|law|rule|principle|model\t8\t4\t3\n泡\tホウ\tあわ\tbubbles|foam|suds|froth\t8\t8\t1\n波\tハ\tなみ\twaves|billows|Poland\t8\t3\t2\n泣\tキュウ\tな.く\tcry|weep|moan\t8\t4\t1\n泥\tデイ|ナイ|デ|ニ\tどろ|なず.む\tmud|mire|adhere to|be attached to\t8\t8\t2\n注\tチュウ\tそそ.ぐ|さ.す|つ.ぐ\tpour|irrigate|shed (tears)|flow into|concentrate on\t8\t3\t4\n泰\tタイ\t\tpeaceful|calm|peace|easy|Thailand\t10\t8\t1\n泳\tエイ\tおよ.ぐ\tswim\t8\t3\t3\n洋\tヨウ\t\tocean|sea|foreign|Western style\t9\t3\t4\n洗\tセン\tあら.う\twash|inquire into|probe\t9\t6\t3\n洛\tラク\t\tKyoto|the capital\t9\t9\t\n洞\tドウ\tほら\tden|cave|excavation\t9\t8\t1\n津\tシン\tつ\thaven|port|harbor|ferry\t9\t8\t1\n洪\tコウ\t\tdeluge|flood|vast\t9\t8\t1\n洲\tシュウ|ス\tしま\tcontinent|sandbar|island|country\t9\t9\t1\n洵\tジュン|シュン\tの.ぶ|まこと.に\talike|truth\t9\t9\t1\n洸\tコウ\t\tsparkling water\t9\t9\t1\n活\tカツ\tい.きる|い.かす|い.ける\tlively|resuscitation|being helped|living\t9\t2\t3\n派\tハ\t\tfaction|group|party|clique|sect\t9\t6\t1\n流\tリュウ|ル\tなが.れる|なが.れ|なが.す|-なが.す\tcurrent|a sink|flow|forfeit\t10\t3\t3\n浄\tジョウ|セイ\tきよ.める|きよ.い\tclean|purify|cleanse|exorcise|Manchu Dynasty\t9\t8\t1\n浅\tセン\tあさ.い\tshallow|superficial|frivolous|wretched|shameful\t9\t4\t2\n浜\tヒン\tはま\tseacoast|beach|seashore\t10\t8\t1\n浦\tホ\tうら\tbay|creek|inlet|gulf|beach\t10\t8\t1\n浩\tコウ\tおおき.い|ひろ.い\twide expanse|abundance|vigorous\t10\t9\t1\n浪\tロウ\t\twandering|waves|billows|reckless|unrestrained\t10\t8\t1\n浬\tリ\tかいり|のっと\tknot|nautical mile\t10\t9\t\n浮\tフ\tう.く|う.かれる|う.かぶ|う.かべる\tfloating|float|rise to surface\t10\t8\t3\n浴\tヨク\tあ.びる|あ.びせる\tbathe|be favored with|bask in\t10\t4\t2\n海\tカイ\tうみ\tsea|ocean\t9\t2\t4\n浸\tシン\tひた.す|ひた.る|つ.かる\timmersed|soak|dip|steep|moisten\t10\t8\t1\n消\tショウ\tき.える|け.す\textinguish|blow out|turn off|neutralize|cancel\t10\t3\t3\n涉\tショウ\tわたる|かかわる\tford stream|wade across\t10\t10\t\n涙\tルイ|レイ\tなみだ\ttears|sympathy\t10\t8\t2\n涯\tガイ\tはて\thorizon|shore|limit|bound\t11\t8\t1\n液\tエキ\t\tfluid|liquid|juice|sap|secretion\t11\t5\t2\n涼\tリョウ\tすず.しい|すず.む|すず.やか|うす.い|ひや.す|まことに\trefreshing|nice and cool\t11\t8\t2\n淀\tテン|デン\tよど.む\tpool|eddy\t11\t9\t\n淋\tリン\tさび.しい|さみ.しい\tlonely|deserted\t11\t9\t\n淑\tシュク\tしと.やか\tgraceful|gentle|pure\t11\t8\t1\n淚\tルイ|レイ\tなみだ\ttears|weep|cry\t11\t10\t\n淡\tタン\tあわ.い\tthin|faint|pale|fleeting\t11\t8\t1\n淨\tジョウ|セイ\tきよ.める|きよ.い\tpure|clean|unspoiled\t11\t10\t\n淫\tイン\tひた.す|ほしいまま|みだ.ら|みだ.れる|みだり\tlewdness|licentiousness\t11\t8\t\n深\tシン\tふか.い|-ぶか.い|ふか.まる|ふか.める|み-\tdeep|heighten|intensify|strengthen\t11\t3\t3\n淳\tジュン|シュン\tあつ.い\tpure\t11\t9\t1\n淵\tエン|カク|コウ\tふち|かた.い|はなわ\tabyss|edge|deep pool|the depths\t12\t9\t\n混\tコン\tま.じる|-ま.じり|ま.ざる|ま.ぜる|こ.む\tmix|blend|confuse\t11\t5\t2\n添\tテン\tそ.える|そ.う\tannexed|accompany|marry|suit|meet\t11\t8\t1\n清\tセイ|ショウ|シン\tきよ.い|きよ.まる|きよ.める\tpure|purify|cleanse|exorcise|Manchu dynasty\t11\t4\t2\n渇\tカツ\tかわ.く\tthirst|dry up|parch\t11\t8\t1\n済\tサイ|セイ\tす.む|-ず.み|-ずみ|す.まない|す.ます|-す.ます|すく.う|な.す|わたし|わた.る\tsettle (debt|etc.)|relieve (burden)|finish|come to an end\t11\t6\t3\n渉\tショウ\tわた.る\tford|go cross|transit|ferry|import\t11\t8\t1\n渋\tジュウ|シュウ\tしぶ|しぶ.い|しぶ.る\tastringent|hesitate|reluctant|have diarrhea\t11\t8\t1\n渓\tケイ\tたに|たにがわ\tmountain stream|valley\t11\t8\t1\n渕\tエン|カク|コウ\tふち|かた.い|はなわ\tedge\t11\t\t\n渚\tショ\tなぎさ\tstrand|beach|shore\t11\t9\t1\n減\tゲン\tへ.る|へ.らす\tdwindle|decrease|reduce|decline|curtail\t12\t5\t2\n渡\tト\tわた.る|-わた.る|わた.す\ttransit|ford|ferry|cross|import\t12\t8\t3\n渥\tアク\tあつ.い|うるお.う\tkindness|moisten\t12\t9\t1\n渦\tカ\tうず\twhirlpool|eddy|vortex\t12\t8\t1\n温\tオン\tあたた.か|あたた.かい|あたた.まる|あたた.める|ぬく\twarm\t12\t3\t2\n測\tソク\tはか.る\tfathom|plan|scheme|measure\t12\t5\t2\n港\tコウ\tみなと\tharbor\t12\t3\t3\n渴\tカツ\tかわく|かわき\tthirsty|parched|yearn|pine\t12\t10\t\n湊\tソウ\tみなと|あつ.まる\tport|harbor\t12\t9\t\n湖\tコ\tみずうみ\tlake\t12\t3\t2\n湘\tショウ\t\tname of Chinese river|the Sagami river\t12\t9\t\n湛\tタン|チン|ジン|セン\tしず.む|たた.える\tfill|wear (a smile)|clear|pure|dense\t12\t9\t\n湧\tユウ|ヨウ|ユ\tわ.く\tboil|ferment|seethe|uproar|breed\t12\t8\t1\n湯\tトウ\tゆ\thot water|bath|hot spring\t12\t3\t2\n湾\tワン\tいりえ\tgulf|bay|inlet\t12\t8\t2\n湿\tシツ|シュウ\tしめ.る|しめ.す|うるお.う|うるお.す\tdamp|wet|moist\t12\t8\t2\n満\tマン|バン\tみ.ちる|み.つ|み.たす\tfull|fullness|enough|satisfy\t12\t4\t3\n源\tゲン\tみなもと\tsource|origin\t13\t6\t1\n準\tジュン\tじゅん.じる|じゅん.ずる|なぞら.える|のり|ひと.しい|みずもり\tsemi-|correspond to|proportionate to|conform|imitate\t13\t5\t2\n溜\tリュウ\tた.まる|たま.る|た.める|したた.る|たまり|ため\tcollect|gather|be in arrears\t13\t9\t\n溝\tコウ\tみぞ\tgutter|ditch|sewer|drain|10**32\t13\t8\t1\n溢\tイツ\tこぼ.れる|あふ.れる|み.ちる\toverflow|inundate|spill\t13\t9\t\n溫\tオン|ウン\tあたたか|あたためる\tlukewarm|warm|tepid|mild\t13\t10\t\n溶\tヨウ\tと.ける|と.かす|と.く\tmelt|dissolve|thaw\t13\t8\t2\n溺\tデキ|ジョウ|ニョウ\tいばり|おぼ.れる\tdrown|indulge\t13\t8\t\n滅\tメツ\tほろ.びる|ほろ.ぶ|ほろ.ぼす\tdestroy|ruin|overthrow|perish\t13\t8\t1\n滉\tコウ\tひろ.い\tdeep and broad (water)\t13\t9\t1\n滋\tジ|シ\t\tnourishing|more & more|be luxuriant|planting|turbidity\t12\t4\t1\n滑\tカツ|コツ\tすべ.る|なめ.らか\tslippery|slide|slip|fail exam\t13\t8\t1\n滝\tロウ|ソウ\tたき\twaterfall|rapids|cascade\t13\t8\t1\n滞\tタイ|テイ\tとどこお.る\tstagnate|be delayed|overdue|arrears\t13\t8\t1\n滯\tタイ|テイ\tとどこお.る\tblock up|obstruct|stagnant\t14\t10\t\n滴\tテキ\tしずく|したた.る\tdrip|drop\t14\t8\t2\n漁\tギョ|リョウ\tあさ.る\tfishing|fishery\t14\t4\t2\n漂\tヒョウ\tただよ.う\tdrift|float (on liquid)\t14\t8\t1\n漆\tシツ\tうるし\tlacquer|varnish|seven\t14\t8\t1\n漏\tロウ\tも.る|も.れる|も.らす\tleak|escape|time\t14\t8\t1\n演\tエン\t\tperformance|act|play|render|stage\t14\t5\t3\n漕\tソウ\tこ.ぐ|はこ.ぶ\trowing|scull|paddle\t14\t9\t\n漠\tバク\t\tvague|obscure|desert|wide\t13\t8\t1\n漢\tカン\t\tSino-|China\t13\t3\t4\n漣\tレン|ラン\tさざなみ\tripples\t14\t9\t\n漫\tマン\tみだり.に|そぞ.ろ\tcartoon|involuntarily|unrestrained|in spite of oneself|corrupt\t14\t8\t1\n漬\tシ\tつ.ける|つ.かる|-づ.け|-づけ\tpickling|soak|moisten|steep\t14\t8\t1\n漱\tソウ|シュウ|ス\tくちすす.ぐ|くちそそ.ぐ|うがい|すす.ぐ\tgargle|rinse mouth\t14\t9\t1\n漸\tゼン\tようや.く|やや|ようよ.う|すす.む\tsteadily|gradually advancing|finally|barely\t14\t8\t1\n潔\tケツ\tいさぎよ.い\tundefiled|pure|clean|righteous|gallant\t15\t5\t1\n潜\tセン\tひそ.む|もぐ.る|かく.れる|くぐ.る|ひそ.める\tsubmerge|conceal|hide|lower (voice)|hush\t15\t8\t1\n潟\tセキ\tかた|-がた\tlagoon\t15\t4\t1\n潤\tジュン\tうるお.う|うるお.す|うる.む\twet|be watered|profit by|receive benefits|favor\t15\t8\t1\n潮\tチョウ\tしお|うしお\ttide|salt water|opportunity\t15\t6\t1\n潰\tカイ|エ\tつぶ.す|つぶ.れる|つい.える\tcrush|smash|break|dissipate\t15\t8\t\n澁\tジュウ|シュウ\tしぶ|しぶ.い|しぶ.る\tastringent|harsh|uneven|rough\t15\t10\t\n澄\tチョウ\tす.む|す.ます|-す.ます\tlucidity|be clear|clear|clarify|settle\t15\t8\t1\n澤\tタク\tさわ|うるお.い|うるお.す|つや\tswamp\t16\t\t\n澪\tレイ\tみお\twater route|shipping channel\t16\t9\t1\n激\tゲキ\tはげ.しい\tviolent|get excited|enraged|chafe|incite\t16\t6\t1\n濁\tダク|ジョク\tにご.る|にご.す\tvoiced|uncleanness|wrong|nigori|impurity\t16\t8\t1\n濃\tノウ\tこ.い\tconcentrated|thick|dark|undiluted\t16\t8\t2\n濕\tシツ|シュウ\tしめ.る|しめ.す|うるお.う|うるお.す\twet|moist|humid|damp|an illness\t17\t10\t\n濡\tジュ|ニュ\tぬれ.る|ぬら.す|ぬ.れる|ぬ.らす|うるお.い|うるお.う|うるお.す\tget wet|damp|make love\t17\t9\t\n濫\tラン\tみだ.りに|みだ.りがましい\texcessive|overflow|spread out\t18\t8\t1\n濬\tシュン\tさら.う\tdeep|dredge\t17\t\t\n濯\tタク\tすす.ぐ|ゆす.ぐ\tlaundry|wash|pour on|rinse\t17\t8\t2\n濱\tヒン\tはま\tbeach|sea coast|river bank\t17\t\t\n瀕\tヒン\tほとり\tshore|brink|verge\t19\t9\t\n瀧\tロウ|ソウ\tたき\twaterfall|rapids|cascade\t19\t10\t\n瀨\tライ\tせ\tswift current|rapids\t19\t10\t\n瀬\tライ\tせ\trapids|current|torrent|shallows|shoal\t19\t8\t1\n灘\tタン|ダン\tなだ|せ\topen sea\t22\t9\t\n火\tカ\tひ|-び|ほ-\tfire\t4\t1\t5\n灯\tトウ\tひ|ほ-|ともしび|とも.す|あかり\tlamp|a light|light|counter for lights\t6\t4\t2\n灰\tカイ\tはい\tashes|puckery juice|cremate\t6\t6\t2\n灸\tキュウ|ク\tやいと\tmoxa cautery|chastisement\t7\t9\t\n灼\tシャク\tあらた|やく\tmiraculous\t7\t9\t\n災\tサイ\tわざわ.い\tdisaster|calamity|woe|curse|evil\t7\t5\t1\n炉\tロ\tいろり\thearth|furnace|kiln|reactor\t8\t8\t1\n炊\tスイ\tた.く|-だ.き\tcook|boil\t8\t8\t1\n炎\tエン\tほのお\tinflammation|flame|blaze\t8\t8\t1\n炒\tソウ|ショウ\tい.る|いた.める\tbroil|parch|roast|fry\t8\t\t\n炭\tタン\tすみ\tcharcoal|coal\t9\t3\t2\n点\tテン\tつ.ける|つ.く|た.てる|さ.す|とぼ.す|とも.す|ぼち\tspot|point|mark|speck|decimal point\t9\t2\t3\n為\tイ\tため|な.る|な.す|す.る|たり|つく.る|なり\tdo|change|make|benefit|welfare\t9\t8\t1\n烈\tレツ\tはげ.しい\tardent|violent|vehement|furious|severe\t10\t8\t1\n烏\tウ|オ\tからす|いずくんぞ|なんぞ\tcrow|raven\t10\t9\t\n焚\tフン|ホン|ハン\tた.く|や.く|やきがり\tburn|kindle|build a fire|boil|cook\t12\t9\t\n無\tム|ブ\tな.い\tnothingness|none|ain't|nothing|nil\t12\t4\t2\n焦\tショウ\tこ.げる|こ.がす|こ.がれる|あせ.る|じ.れる|じ.らす\tchar|hurry|impatient|irritate|burn\t12\t8\t1\n焰\tエン\tほのお\tflame|blaze|glowing|blazing\t12\t9\t\n然\tゼン|ネン\tしか|しか.り|しか.し|さ\tsort of thing|so|if so|in that case|well\t12\t4\t3\n焼\tショウ\tや.く|や.き|や.き-|-や.き|や.ける\tbake|burning\t12\t4\t2\n煉\tレン\tね.る\trefine metals|kneading over fire\t13\t9\t\n煌\tコウ\tきらめ.く|きら.めく|かがや.く\tglitter|gleam|twinkle\t13\t9\t\n煎\tセン\tせん.じる|い.る|に.る\tbroil|parch|roast|boil\t13\t8\t\n煙\tエン\tけむ.る|けむり|けむ.い\tsmoke\t13\t8\t3\n煤\tバイ|マイ\tすす\tsoot|smoke dried\t13\t9\t\n照\tショウ\tて.る|て.らす|て.れる\tilluminate|shine|compare|bashful\t13\t4\t2\n煩\tハン|ボン\tわずら.う|わずら.わす|うるさ.がる|うるさ.い\tanxiety|trouble|worry|pain|ill\t13\t8\t1\n煮\tシャ\tに.る|-に|に.える|に.やす\tboil|cook\t12\t8\t1\n熊\tユウ\tくま\tbear\t14\t4\t1\n熙\tキ\tたのし.む|ひか.る|ひろ.い|よろこ.ぶ|かわ.く|あきらか|ひろ.める|ひろ.まる\tbright|sunny|prosperous|merry\t15\t9\t1\n熟\tジュク\tう.れる\tmellow|ripen|mature|acquire skill\t15\t6\t1\n熱\tネツ\tあつ.い\theat|temperature|fever|mania|passion\t15\t4\t3\n燃\tネン\tも.える|も.やす|も.す\tburn|blaze|glow\t16\t5\t2\n燈\tトウ\tひ|ほ-|ともしび|とも.す|あかり\tlamp|light|counter for lights\t16\t10\t\n燎\tリョウ\tかがりび\tburn|bonfire\t16\t9\t1\n燐\tリン\t\tphosphorus\t16\t\t\n燒\tショウ\tや.く|や.ける\tburn|bake|heat|roast\t16\t10\t\n燕\tエン\tつばめ|つばくら|つばくろ\tswallow (bird)\t16\t9\t\n燥\tソウ\tはしゃ.ぐ\tparch|dry up\t17\t8\t2\n燦\tサン\tさん.たる|あき.らか|きらめ.く|きら.めく\tbrilliant\t17\t9\t1\n燭\tソク|ショク\tともしび\tlight|candlepower\t17\t9\t\n燿\tヨウ\tかがや.く|ひかり\tshine\t18\t9\t1\n爆\tバク\tは.ぜる\tbomb|burst open|pop|split\t19\t8\t2\n爪\tソウ\tつめ|つま-\tclaw|nail|talon\t4\t8\t\n爬\tハ\tか.く|は.う\tscratch|crawl\t8\t\t\n爭\tソウ\tあらそ.う|いか.でか\tto dispute|fight|contend|strive\t8\t10\t\n爲\tイ\tため|な.る|な.す|す.る|たり|つく.る|なり\tchange|be of use|reach to|do|try\t12\t10\t\n爵\tシャク\t\tbaron|peerage|court rank\t17\t8\t1\n父\tフ\tちち\tfather\t4\t2\t5\n爺\tヤ\tじい|じじい|おやじ|じじ|ちち\told man|grampa\t13\t\t\n爽\tソウ\tあき.らか|さわ.やか|たがう\trefreshing|bracing|resonant|sweet|clear\t11\t8\t1\n爾\tジ|ニ\tなんじ|しかり|その|のみ|おれ|しか\tyou|thou|second person\t14\t9\t1\n片\tヘン\tかた-|かた\tone-sided|leaf|sheet|right-side kata radical (no. 91)\t4\t6\t2\n版\tハン\t\tprinting block|printing plate|edition|impression|label\t8\t5\t2\n牌\tハイ\tぱい|ふだ\tlabel|signboard|medal|mahjong tiles\t12\t\t\n牒\tチョウ|ジョウ\tふだ\tlabel|genealogy|circular\t13\t9\t\n牙\tガ|ゲ\tきば|は\ttusk|fang|tusk radical (no. 92)\t4\t8\t\n牛\tギュウ\tうし\tcow\t4\t2\t4\n牟\tボウ|ム\t\tpupil (eye)|moo (cow sound)\t6\t9\t\n牡\tボ|ボウ\tおす|お-|おん-\tmale\t7\t9\t\n牢\tロウ\tかた.い|ひとや\tprison|jail|hardness\t7\t\t\n牧\tボク\tまき\tbreed|care for|shepherd|feed|pasture\t8\t4\t1\n物\tブツ|モツ\tもの|もの-\tthing|object|matter\t8\t3\t4\n牲\tセイ\t\tanimal sacrifice|offering\t9\t8\t1\n特\tトク\t\tspecial\t10\t4\t4\n牽\tケン\tひ.く\tpull|tug|drag|lead by hand\t11\t9\t\n犀\tサイ|セイ\t\trhinocerous\t11\t9\t\n犠\tギ|キ\tいけにえ\tsacrifice\t17\t8\t1\n犬\tケン\tいぬ|いぬ-\tdog\t4\t1\t4\n犯\tハン|ボン\tおか.す\tcrime|sin|offense\t5\t5\t3\n状\tジョウ\t\tstatus quo|conditions|circumstances|form|appearance\t7\t5\t3\n狀\tジョウ\t\tform|appearance|shape|official\t8\t10\t\n狂\tキョウ\tくる.う|くる.おしい|くるお.しい\tlunatic|insane|crazy|confuse\t7\t8\t1\n狐\tコ\tきつね\tfox\t9\t\t\n狗\tク|コウ\tいぬ\tpuppy|dog\t8\t\t\n狙\tソ|ショ\tねら.う|ねら.い\taim at|sight|shadow|stalk\t8\t8\t1\n狡\tコウ|キョウ\tずる.い|こす.い|わるがしこ.い\tcunning|sly|crafty|miserly|mean\t9\t\t\n狩\tシュ\tか.る|か.り|-が.り\thunt|raid|gather\t9\t8\t1\n独\tドク|トク\tひと.り\tsingle|alone|spontaneously|Germany\t9\t5\t1\n狭\tキョウ|コウ\tせま.い|せば.める|せば.まる|さ\tcramped|narrow|contract|tight\t9\t8\t1\n狸\tリ|ライ\tたぬき\ttanuki|raccoon\t10\t\t\n狹\tキョウ|コウ\tせま.い|せば.める|せば.まる|さ\tnarrow|contract|reduce|tight|limited\t10\t10\t\n狼\tロウ\tおおかみ\twolf\t10\t9\t\n猛\tモウ\t\tfierce|rave|rush|become furious|wildness\t11\t8\t1\n猟\tリョウ\tかり|か.る\tgame-hunting|shooting|game|bag\t11\t8\t1\n猪\tチョ\tい|いのしし\tboar\t11\t9\t1\n猫\tビョウ\tねこ\tcat\t11\t8\t3\n献\tケン|コン\tたてまつ.る\toffering|counter for drinks|present|offer\t13\t8\t1\n猶\tユウ|ユ\tなお\tfurthermore|still|yet\t12\t8\t1\n猿\tエン\tさる\tmonkey\t13\t8\t1\n獄\tゴク\t\tprison|jail\t14\t8\t1\n獅\tシ\tしし\tlion\t13\t9\t\n獣\tジュウ\tけもの|けだもの\tanimal|beast\t16\t8\t1\n獲\tカク\tえ.る\tseize|get|find|earn|acquire\t16\t8\t1\n獸\tジュウ\tけもの|けだもの\tbeast|animal|bestial\t19\t10\t\n玄\tゲン\tくろ|くろ.い\tmysterious|occultness|black|deep|profound\t5\t8\t1\n率\tソツ|リツ|シュツ\tひき.いる\tratio|rate|proportion|%|factor\t11\t5\t1\n玉\tギョク\tたま|たま-|-だま\tjewel|ball\t5\t1\t2\n王\tオウ|-ノウ\t\tking|rule|magnate\t4\t1\t3\n玖\tキュウ|ク\t\tbeautiful black jewel|nine\t7\t9\t1\n玩\tガン\tもちあそ.ぶ|もてあそ.ぶ\tplay|take pleasure in|trifle with|make sport of\t8\t8\t\n玲\tレイ\t\tsound of jewels\t9\t9\t1\n珀\tハク\t\tamber\t9\t9\t\n珂\tカ\t\tjewel\t9\t9\t\n珈\tカ\tかみかざり\tornamental hairpin\t9\t9\t\n珊\tサン\tセンチ|さんち\tcoral|centimeter\t8\t9\t\n珍\tチン\tめずら.しい|たから\trare|curious|strange\t9\t8\t2\n珠\tシュ\tたま\tpearl|gem|jewel\t10\t8\t1\n班\tハン\t\tsquad|corps|unit|group\t10\t6\t1\n現\tゲン\tあらわ.れる|あらわ.す|うつつ|うつ.つ\tpresent|existing|actual\t11\t5\t3\n球\tキュウ\tたま\tball|sphere\t11\t3\t3\n理\tリ\tことわり\tlogic|arrangement|reason|justice|truth\t11\t2\t4\n琉\tリュウ|ル\t\tprecious stone|gem|lapis lazuli\t11\t9\t1\n琢\tタク\tみが.く\tpolish\t11\t9\t1\n琥\tコ\t\tjewelled utensil\t12\t9\t\n琲\tハイ\tつらぬく\tstring of many pearls\t12\t\t\n琳\tリン\t\tjewel|tinkling of jewelry\t12\t9\t1\n琴\tキン|ゴン\tこと\tharp|koto\t12\t8\t1\n琵\tビ|ヒ\t\tglissando on strings|lute\t12\t9\t\n琶\tハ|ベ|ワ\t\tlute\t12\t9\t\n瑚\tコ|ゴ\t\tancestral offering receptacle|coral\t13\t9\t1\n瑛\tエイ\t\tsparkle of jewelry|crystal\t12\t9\t1\n瑞\tズイ|スイ\tみず-|しるし\tcongratulations\t13\t9\t1\n瑠\tル|リュウ\t\tlapis lazuli\t14\t8\t1\n瑳\tサ\tみが.く\tpolish|brilliant white luster of a gem|artful smile\t14\t9\t1\n瑶\tヨウ\tたま\tbeautiful as a jewel\t13\t9\t1\n璃\tリ\t\tglassy|lapis lazuli\t15\t8\t1\n璧\tヘキ\tたま\tsphere|ball\t18\t8\t\n環\tカン\tわ\tring|circle|link|wheel\t17\t8\t1\n璽\tジ\t\temperor's seal\t19\t8\t\n瓊\tケイ\tたま\tred jewel|beautiful jewel\t18\t\t\n瓜\tカ|ケ\tうり\tmelon\t5\t9\t\n瓢\tヒョウ\tひさご|ふくべ\tgourd\t17\t9\t\n瓦\tガ\tかわら|ぐらむ\ttile|gram\t5\t8\t\n瓶\tビン\tかめ|へい\tbottle|vial|jar|jug|vat\t11\t8\t2\n甘\tカン\tあま.い|あま.える|あま.やかす|うま.い\tsweet|coax|pamper|be content|sugary\t5\t8\t2\n甚\tジン\tはなは.だ|はなは.だしい\ttremendously|very|great|exceedingly\t9\t8\t1\n生\tセイ|ショウ\tい.きる|い.かす|い.ける|う.まれる|うま.れる|う.まれ|うまれ|う.む|お.う|は.える|は.やす|き|なま|なま-|な.る|な.す|む.す|-う\tlife|genuine|birth\t5\t1\t5\n産\tサン\tう.む|う.まれる|うぶ-|む.す\tproducts|bear|give birth|yield|childbirth\t11\t4\t3\n甥\tセイ|ソウ|ショウ\tおい|むこ\tnephew\t13\t9\t\n用\tヨウ\tもち.いる\tutilize|business|service|use|employ\t5\t2\t4\n甫\tホ|フ\tはじ.めて\tfor the first time|not until\t7\t9\t1\n田\tデン\tた\trice field|rice paddy\t5\t1\t4\n由\tユ|ユウ|ユイ\tよし|よ.る\twherefore|a reason\t5\t3\t3\n甲\tコウ|カン\tきのえ\tarmor|high (voice)|A grade|first class|former\t5\t8\t1\n申\tシン\tもう.す|もう.し-|さる\thave the honor to|sign of the monkey|3-5PM|ninth sign of Chinese zodiac\t5\t3\t3\n男\tダン|ナン\tおとこ|お\tmale\t7\t1\t5\n町\tチョウ\tまち\ttown|village|block|street\t7\t1\t4\n画\tガ|カク|エ|カイ\tえが.く|かく.する|かぎ.る|はかりごと|はか.る\tbrush-stroke|picture\t8\t2\t4\n界\tカイ\t\tworld|boundary\t9\t3\t4\n畏\tイ\tおそ.れる|かしこま.る|かしこ|かしこ.し\tfear|majestic|graciously|be apprehensive\t9\t8\t\n畑\t\tはた|はたけ|-ばたけ\tfarm|field|garden|one's specialty|(kokuji)\t9\t3\t\n畔\tハン\tあぜ|くろ|ほとり\tpaddy ridge|levee\t10\t8\t1\n留\tリュウ|ル\tと.める|と.まる|とど.める|とど.まる|るうぶる\tdetain|fasten|halt|stop\t10\t5\t3\n畜\tチク\t\tlivestock|domestic fowl and animals\t10\t8\t2\n畝\tボウ|ホ|モ|ム\tせ|うね\tfurrow|thirty tsubo|ridge|rib\t10\t8\t1\n畠\t\tはたけ|はた\tfield|farm|garden|(kokuji)\t10\t9\t\n畢\tヒツ\tおわ.る|あみ|おわ.り|ことごとく\tthe end|finish\t10\t9\t\n略\tリャク\tほぼ|はぶ.く|おか.す|おさ.める|はかりごと|はか.る\tabbreviation|omission|outline|shorten|capture\t11\t5\t2\n番\tバン\tつが.い\tturn|number in a series\t12\t2\t3\n異\tイ\tこと|こと.なる|け\tuncommon|different|queerness|strangeness|wonderful\t11\t6\t1\n畳\tジョウ|チョウ\tたた.む|たたみ|かさ.なる\ttatami mat|counter for tatami mats|fold|shut up|do away with\t12\t8\t2\n畿\tキ\tみやこ\tcapital|suburbs of capital\t15\t8\t\n疊\tジョウ|チョウ\tたた.む|たたみ|かさ.なる|かさ.ねる\ttatami|counter for tatami mats|fold|shut up|do away with\t22\t10\t\n疋\tヒキ|ショ|ソ|ヒツ\tあし\thead|counter for animals\t5\t9\t\n疎\tソ|ショ\tうと.い|うと.む|まば.ら\talienate|rough|neglect|shun|sparse\t12\t8\t1\n疏\tソ|ショ\tあら.い|うと.い|うと.む|とお.る|とお.す|まばら\tpass through|note|commentary|estrangement|sparseness\t12\t9\t\n疑\tギ\tうたが.う\tdoubt|distrust|be suspicious|question\t14\t6\t3\n疫\tエキ|ヤク\t\tepidemic\t9\t8\t1\n疲\tヒ\tつか.れる|-づか.れ|つか.らす\texhausted|tire|weary\t10\t8\t3\n疹\tシン|チン\tはしか\tmeasles|sickness\t10\t\t\n疾\tシツ\tはや.い\trapidly\t10\t8\t1\n病\tビョウ|ヘイ\tや.む|-や.み|やまい\till|sick\t10\t3\t4\n症\tショウ\t\tsymptoms|illness\t10\t8\t1\n痔\tヂ|ジ\tしもがさ\tpiles|hemorrhoids\t11\t\t\n痕\tコン\tあと\tmark|foot print\t11\t8\t\n痘\tトウ\t\tpox|smallpox\t12\t8\t1\n痛\tツウ\tいた.い|いた.む|いた.ましい|いた.める\tpain|hurt|damage|bruise\t12\t6\t3\n痢\tリ\t\tdiarrhea\t12\t8\t1\n痩\tソウ|チュウ|シュウ|シュ\tや.せる\tget thin\t12\t8\t\n痴\tチ\tし.れる|おろか\tstupid|foolish\t13\t8\t1\n痺\tヒ\tしび.れる\tpalsy|become numb|paralysed\t13\t\t\n瘍\tヨウ\tかさ\tswelling|boil|tumor\t14\t8\t\n瘤\tリュウ|ル\tこぶ\tlump|swelling\t15\t\t\n瘦\tソウ|チュウ|シュウ|チュ\tやせ.る\tthin|emaciated|lean|meager\t15\t10\t\n療\tリョウ\t\theal|cure\t17\t8\t2\n癌\tガン\t\tcancer|cancerous evil\t17\t\t\n癒\tユ\tい.える|いや.す|い.やす\thealing|cure|quench (thirst)|wreak\t18\t8\t1\n癖\tヘキ\tくせ|くせ.に\tmannerism|habit|vice|trait|fault\t18\t8\t1\n発\tハツ|ホツ\tた.つ|あば.く|おこ.る|つか.わす|はな.つ\tdeparture|discharge|publish|emit|start from\t9\t3\t4\n登\tトウ|ト|ドウ|ショウ|チョウ\tのぼ.る|あ.がる\tascend|climb up\t12\t3\t3\n白\tハク|ビャク\tしろ|しら-|しろ.い\twhite\t5\t1\t5\n百\tヒャク|ビャク\tもも\thundred\t6\t1\t5\n的\tテキ\tまと\tbull's eye|mark|target|object|adjective ending\t8\t4\t4\n皆\tカイ\tみな|みんな\tall|everything\t9\t8\t3\n皇\tコウ|オウ\t\temperor\t9\t6\t1\n皐\tコウ\tさつき\tswamp|shore\t11\t9\t1\n皓\tコウ\tしろ.い|ひか.る\twhite|clear\t12\t9\t1\n皮\tヒ\tかわ\tpelt|skin|hide|leather|skin radical (no. 107)\t5\t3\t2\n皿\tベイ\tさら\tdish|a helping|plate\t5\t3\t2\n盃\tハイ\tさかずき\tglass|cup\t9\t10\t\n盆\tボン\t\tbasin|lantern festival|tray\t9\t8\t1\n益\tエキ|ヤク\tま.す\tbenefit|gain|profit|advantage\t10\t5\t1\n盗\tトウ\tぬす.む|ぬす.み\tsteal|rob|pilfer\t11\t8\t3\n盛\tセイ|ジョウ\tも.る|さか.る|さか.ん\tboom|prosper|copulate\t11\t6\t1\n盜\tトウ\tぬす.む\tthief|to steal\t12\t10\t\n盟\tメイ\t\talliance|oath\t13\t6\t1\n盡\tジン|サン\tつ.くす|つ.きる|つ.かす|さかづき|ことごと.く\texhaust|use up|run out of|deplete|befriend\t14\t10\t\n監\tカン\t\toversee|official|govt office|rule|administer\t15\t8\t1\n盤\tバン\t\ttray|shallow bowl|platter|tub|board\t15\t8\t1\n目\tモク|ボク\tめ|-め|ま-\teye|class|look|insight|experience\t5\t1\t4\n盲\tモウ\tめくら\tblind|blind man|ignoramus\t8\t8\t1\n直\tチョク|ジキ|ジカ\tただ.ちに|なお.す|-なお.す|なお.る|なお.き|す.ぐ\tstraightaway|honesty|frankness|fix|repair\t8\t2\t3\n相\tソウ|ショウ\tあい-\tinter-|mutual|together|each other|minister of state\t9\t3\t3\n盾\tジュン\tたて\tshield|escutcheon|pretext\t9\t8\t1\n省\tセイ|ショウ\tかえり.みる|はぶ.く\tfocus|government ministry|conserve\t9\t4\t2\n眉\tビ|ミ\tまゆ\teyebrow\t9\t8\t1\n看\tカン\tみ.る\twatch over|see\t9\t6\t1\n県\tケン\tか.ける\tprefecture\t9\t3\t2\n眞\tシン\tま|まこと\ttruth|reality|Buddhist sect\t10\t10\t\n真\tシン\tま|ま-|まこと\ttrue|reality|Buddhist sect\t10\t3\t4\n眠\tミン\tねむ.る|ねむ.い\tsleep|die|sleepy\t10\t8\t3\n眸\tボウ|ム\tひとみ\tpupil of the eye\t11\t9\t1\n眺\tチョウ\tなが.める\tstare|watch|look at|see|scrutinize\t11\t8\t1\n眼\tガン|ゲン\tまなこ|め\teyeball\t11\t5\t1\n着\tチャク|ジャク\tき.る|き.せる|つ.く|つ.ける\tdon|arrive|wear|counter for suits of clothing\t12\t3\t4\n睡\tスイ\tねむ.る|ねむ.い\tdrowsy|sleep|die\t13\t8\t1\n督\tトク\t\tcoach|command|urge|lead|supervise\t13\t8\t1\n睦\tボク|モク\tむつ.まじい|むつ.む|むつ.ぶ\tintimate|friendly|harmonious\t13\t8\t1\n瞑\tメイ|ベン|ミョウ|ミン|メン\tめい.する|つぶ.る|つむ.る|くら.い\tsleep|dark|close eyes\t15\t\t\n瞥\tベツ|ヘツ\t\tglance at\t17\t9\t\n瞬\tシュン\tまたた.く|まじろ.ぐ\twink|blink|twinkle\t18\t8\t1\n瞭\tリョウ\tあきらか\tclear\t17\t8\t1\n瞳\tドウ|トウ\tひとみ\tpupil (of eye)\t17\t8\t1\n矛\tム|ボウ\tほこ\thalberd|arms|festival float\t5\t8\t1\n矢\tシ\tや\tdart|arrow\t5\t2\t1\n知\tチ\tし.る|し.らせる\tknow|wisdom\t8\t2\t4\n矩\tク\tかね|かねざし|さしがね\truler|carpenter's square\t10\t9\t\n短\tタン\tみじか.い\tshort|brevity|fault|defect|weak point\t12\t3\t2\n矯\tキョウ\tた.める\trectify|straighten|correct|reform|cure\t17\t8\t1\n石\tセキ|シャク|コク\tいし\tstone\t5\t1\t3\n砂\tサ|シャ\tすな\tsand\t9\t6\t2\n研\tケン\tと.ぐ\tpolish|study of|sharpen\t9\t3\t4\n砕\tサイ\tくだ.く|くだ.ける\tsmash|break|crush|familiar|popular\t9\t8\t1\n砥\tシ|テイ|キイ|チ\tと|といし|と.ぐ|みが.く\twhetstone|grindstone\t10\t9\t\n砦\tサイ\tとりで\tfort|stronghold|entrenchments\t11\t9\t\n砧\tチン\tきぬた\tfulling block\t10\t9\t\n砲\tホウ\t\tcannon|gun\t10\t8\t1\n破\tハ\tやぶ.る|やぶ.れる|わ.れる\trend|rip|tear|break|destroy\t10\t5\t3\n硝\tショウ\t\tnitrate|saltpeter\t12\t8\t1\n硫\tリュウ\t\tsulphur\t12\t8\t1\n硬\tコウ\tかた.い\tstiff|hard\t12\t8\t2\n硯\tケン|ゲン\tすずり\tinkstone\t12\t9\t\n碁\tゴ\t\tGo\t13\t8\t1\n碎\tサイ\tくだ.く|くだ.ける\tbreak|smash|broken|busted\t13\t10\t\n碑\tヒ\tいしぶみ\ttombstone|monument\t14\t8\t1\n碓\tカク|タイ\tたし.か|かく.たる\tpestle\t13\t9\t\n碗\tワン\tこばち\tporcelain bowl|tea cup\t13\t9\t\n碧\tヘキ|ヒャク\t\tblue|green\t14\t9\t1\n碩\tセキ\tおお.きい\tlarge|great|eminent\t14\t9\t1\n確\tカク|コウ\tたし.か|たし.かめる\tassurance|firm|tight|hard|solid\t15\t5\t3\n磁\tジ\t\tmagnet|porcelain\t14\t6\t1\n磐\tバン|ハン\tいわ\trock|crag|cliff|wall (in a mine)\t15\t9\t\n磨\tマ\tみが.く|す.る\tgrind|polish|scour|improve|brush (teeth)\t16\t8\t2\n磯\tキ\tいそ\tseashore|beach\t17\t9\t1\n礁\tショウ\t\treef|sunken rock\t17\t8\t1\n礎\tソ\tいしずえ\tcornerstone|foundation stone\t18\t8\t1\n礒\tギ|ガ\tいそ|いわお\trock|beach|shore\t18\t\t\n示\tジ|シ\tしめ.す\tshow|indicate|point out|express|display\t5\t5\t3\n礼\tレイ|ライ\t\tsalute|bow|ceremony|thanks|remuneration\t5\t3\t3\n社\tシャ\tやしろ\tcompany|firm|office|association|shrine\t7\t2\t4\n祁\tキ|ケ\t\tintense|large\t8\t9\t\n祇\tギ|キ|シ\tくにつかみ|ただ|まさに\tnational or local god|peaceful|great\t9\t9\t\n祈\tキ\tいの.る\tpray|wish\t8\t8\t2\n祉\tシ\t\twelfare|happiness\t8\t8\t1\n祐\tユウ|ウ\tたす.ける\thelp\t9\t9\t1\n祓\tフツ|ハイ\tはら.う\texorcise\t10\t\t\n祕\tヒ\tひ.める|かく.す\tmysterious|secret|abstruse\t10\t10\t\n祖\tソ\t\tancestor|pioneer|founder\t9\t5\t3\n祝\tシュク|シュウ\tいわ.う\tcelebrate|congratulate\t9\t4\t2\n神\tシン|ジン\tかみ|かん-|こう-\tgods|mind|soul\t9\t3\t3\n祢\tネ|デイ|ナイ\t\tancestral shrine\t9\t9\t\n祥\tショウ\tさいわ.い|きざ.し|よ.い|つまび.らか\tauspicious|happiness|blessedness|good omen|good fortune\t10\t8\t1\n票\tヒョウ\t\tballot|label|ticket|sign\t11\t4\t1\n祭\tサイ\tまつ.る|まつ.り|まつり\tritual|offer prayers|celebrate|deify|enshrine\t11\t3\t2\n祷\tトウ\tいの.る|いの.り|まつ.る\tpray\t19\t9\t\n祿\tロク\tさいわ.い|ふち\tfief|allowance|pension|grant|happiness\t13\t9\t\n禁\tキン\t\tprohibition|ban|forbid\t13\t5\t2\n禄\tロク\tさいわ.い|ふち\tfief|allowance|pension|grant|happiness\t12\t9\t1\n禅\tゼン|セン\tしずか|ゆず.る\tZen|silent meditation\t13\t8\t1\n禍\tカ\tわざわい\tcalamity|misfortune|evil|curse\t13\t8\t1\n禎\tテイ\tさいわ.い\thappiness|blessed|good fortune|auspicious\t13\t9\t1\n福\tフク\t\tblessing|fortune|luck|wealth\t13\t3\t3\n禧\tキ\tさいわ.い\tfortunate|auspicious\t17\t\t\n禪\tゼン|セン\tしずか|ゆず.る\tZen Buddhism|silent meditation\t17\t10\t\n禮\tレイ|ライ\t\tsocial custom|manners|courtesy|rites\t18\t10\t\n禰\tネ|デイ|ナイ\t\tancestral shrine\t19\t9\t\n禱\tトウ\tいの.る|まつ.る\tpray|entreat|beg|plead|prayer\t18\t9\t\n禽\tキン\tとり|とりこ\tbird|captive|capture\t13\t9\t\n禾\tカ\tいね\ttwo-branch tree radical (no. 115)\t5\t9\t\n秀\tシュウ\tひい.でる\texcel|excellence|beauty|surpass\t7\t8\t1\n私\tシ\tわたくし|わたし\tprivate|I|me\t7\t6\t4\n秋\tシュウ\tあき|とき\tautumn\t9\t2\t4\n科\tカ\t\tdepartment|course|section\t9\t2\t3\n秒\tビョウ\t\tsecond (1/60 minute)\t9\t3\t2\n秘\tヒ\tひ.める|ひそ.か|かく.す\tsecret|conceal\t10\t6\t1\n租\tソ\t\ttariff|crop tax|borrowing\t10\t8\t1\n秤\tショウ|ヒン|ビン\tはかり\tbalances|scales|steelyard\t10\t9\t\n秦\tシン\tはた\tManchu dynasty|name given to naturalized foreigners\t10\t9\t1\n秩\tチツ\t\tregularity|salary|order\t10\t8\t1\n称\tショウ\tたた.える|とな.える|あ.げる|かな.う|はか.り|はか.る|ほめ.る\tappellation|praise|admire|name|title\t10\t8\t1\n移\tイ\tうつ.る|うつ.す\tshift|move|change|drift|catch (cold, fire)\t11\t5\t2\n稀\tキ|ケ\tまれ|まばら\trare|phenomenal|dilute (acid)\t12\t9\t1\n程\tテイ\tほど|-ほど\textent|degree|law|formula|distance\t12\t5\t3\n税\tゼイ\t\ttax|duty\t12\t5\t2\n稔\tネン|ジン|ニン\tみの.る|みのり\tharvest|ripen\t13\t9\t1\n稚\tチ|ジ\tいとけない|おさない|おくて|おでる\timmature|young\t13\t8\t1\n稜\tリョウ|ロウ\tいつ|かど\tangle|edge|corner|power|majesty\t13\t9\t1\n稟\tリン|ヒン\tこめぐら\tsalary in rice\t13\t9\t\n種\tシュ\tたね|-ぐさ\tspecies|kind|class|variety|seed\t14\t4\t3\n稲\tトウ|テ\tいね|いな-\trice plant\t14\t8\t1\n稻\tトウ|テ\tいね|いな-\trice plant\t15\t10\t\n稼\tカ\tかせ.ぐ\tearnings|work|earn money\t15\t8\t1\n稽\tケイ\tかんが.える|とど.める\tthink|consider\t15\t8\t\n稿\tコウ\tわら|したがき\tdraft|copy|manuscript|straw\t15\t8\t1\n穀\tコク\t\tcereals|grain\t14\t6\t1\n穂\tスイ\tほ\tear|ear (grain)|head|crest (wave)\t15\t8\t1\n積\tセキ\tつ.む|-づ.み|つ.もる|つ.もり\tvolume|product (x*y)|acreage|contents|pile up\t16\t4\t3\n穏\tオン\tおだ.やか\tcalm|quiet|moderation\t16\t8\t1\n穗\tスイ\tほ\tear (of grain)|head|crest (of wave)\t17\t10\t\n穣\tジョウ\tわら|ゆたか\tgood crops|prosperity|10**28\t18\t9\t1\n穫\tカク\t\tharvest|reap\t18\t8\t1\n穰\tジョウ\tわら|ゆたか\tabundance\t22\t9\t\n穴\tケツ\tあな\thole|aperture|slit|cave|den\t5\t6\t1\n究\tキュウ|ク\tきわ.める\tresearch|study\t7\t3\t4\n穹\tキュウ|キョウ\tあめ|そら\tsky\t8\t9\t\n空\tクウ\tそら|あ.く|あ.き|あ.ける|から|す.く|す.かす|むな.しい\tempty|sky|void|vacant|vacuum\t8\t1\t4\n穿\tセン\tうが.つ|は.く\tput on (to the feet)|dig|pierce|drill\t9\t9\t\n突\tトツ|カ\tつ.く\tstab|protruding|thrust|pierce|prick\t8\t8\t3\n窃\tセツ\tぬす.む|ひそ.か\tstealth|steal|secret|private|hushed\t9\t8\t1\n窄\tサク\tすぼ.める|つぼ.める|せま.い\tnarrow|fold|furl|shrug|pucker\t10\t9\t\n窒\tチツ\t\tplug up|obstruct\t11\t8\t1\n窓\tソウ|ス\tまど|てんまど|けむだし\twindow|pane\t11\t6\t3\n窟\tクツ|コツ\tいわや|いはや|あな\tcavern\t13\t8\t\n窪\tワ|ア\tくぼ.む|くぼ.み|くぼ.まる|くぼ\tdepression|cave in|sink|become hollow\t14\t9\t\n窮\tキュウ|キョウ\tきわ.める|きわ.まる|きわ.まり|きわ.み\thard up|destitute|suffer|perplexed|cornered\t15\t8\t1\n窯\tヨウ\tかま\tkiln|oven|furnace\t15\t8\t1\n窺\tキ\tうかが.う|のぞく\tlie in wait|spy on|reconnoiter\t16\t9\t\n立\tリツ|リュウ|リットル\tた.つ|-た.つ|た.ち-|た.てる|-た.てる|た.て-|たて-|-た.て|-だ.て|-だ.てる\tstand up|rise|set up|erect\t5\t1\t4\n竜\tリュウ|リョウ|ロウ\tたつ|いせ\tdragon|imperial\t10\t8\t1\n章\tショウ\t\tbadge|chapter|composition|poem|design\t11\t3\t2\n竣\tドウ|シュン\tわらわ|わらべ|おわ.る\tend|finish\t12\t9\t1\n童\tドウ\tわらべ\tjuvenile|child\t12\t3\t2\n竪\tジュ\tたて|た.てる|こども\tlength|height|warp\t14\t9\t\n端\tタン\tはし|は|はた|-ばた|はな\tedge|origin|end|point|border\t14\t8\t1\n競\tキョウ|ケイ\tきそ.う|せ.る|くら.べる\temulate|compete with|bid|sell at auction|bout\t20\t4\t2\n竹\tチク\tたけ\tbamboo\t6\t1\t2\n竺\tジク|チク|トク\t\tbamboo\t8\t9\t\n竿\tカン\tさお\tpole|rod|scale beam|violin neck\t9\t9\t\n笈\tキュウ\t\tbackpack bookcase\t10\t9\t\n笑\tショウ\tわら.う|え.む\tlaugh\t10\t4\t3\n笙\tショウ|ソウ\tふえ\ta reed instrument\t11\t9\t1\n笛\tテキ\tふえ\tflute|clarinet|pipe|whistle|bagpipe\t11\t3\t1\n笠\tリュウ\tかさ\tbamboo hat|one's influence\t11\t9\t\n符\tフ\t\ttoken|sign|mark|tally|charm\t11\t8\t2\n第\tダイ|テイ\t\tNo.|residence\t11\t3\t1\n笹\t\tささ\tbamboo grass|(kokuji)\t11\t9\t1\n筆\tヒツ\tふで\twriting brush|writing|painting brush|handwriting\t12\t3\t2\n筈\tカツ\tはず|やはず\tnotch of an arrow|ought|must|should be|expected\t12\t9\t\n等\tトウ\tひと.しい|など|-ら\tetc.|and so forth|class (first)|quality|equal\t12\t3\t3\n筋\tキン\tすじ\tmuscle|sinew|tendon|fiber|plot\t12\t6\t1\n筑\tチク\t\tan ancient musical instrument\t12\t9\t\n筒\tトウ\tつつ\tcylinder|pipe|tube|gun barrel|sleeve\t12\t8\t2\n答\tトウ\tこた.える|こた.え\tsolution|answer\t12\t2\t4\n策\tサク\t\tscheme|plan|policy|step|means\t12\t6\t1\n箇\tカ|コ\t\tcounter for articles\t14\t8\t1\n箋\tセン\tふだ\tpaper|label|letter|composition\t14\t8\t\n箒\tソウ|シュウ\tほうき\tbroom\t14\t\t\n箔\tハク\tすだれ\tfoil|gilt\t14\t9\t\n箕\tキ\tみ\twinnowing\t14\t9\t\n算\tサン\tそろ\tcalculate|divining|number|abacus|probability\t14\t2\t2\n管\tカン\tくだ\tpipe|tube|wind instrument|drunken talk|control\t14\t4\t2\n箭\tセン\tや\tarrow\t15\t\t\n箱\tソウ\tはこ\tbox|chest|case|bin|railway car\t15\t3\t3\n箸\tチョ|チャク\tはし\tchopsticks\t15\t8\t\n節\tセツ|セチ\tふし|-ぶし|のっと\tnode|season|period|occasion|verse\t13\t4\t1\n範\tハン\t\tpattern|example|model\t15\t8\t1\n篇\tヘン\t\tvolume|chapter|book|editing|compilation\t15\t9\t\n築\tチク\tきず.く\tfabricate|build|construct\t16\t5\t2\n篠\tゾウ|ショウ\tしの|ささ|すず\tbamboo grass\t17\t9\t\n篤\tトク\tあつ.い\tfervent|kind|cordial|serious|deliberate\t16\t8\t1\n簞\tタン\tはこ\tsmall bamboo basket for holding\t18\t9\t\n簡\tカン|ケン\tえら.ぶ|ふだ\tsimplicity|brevity\t18\t6\t2\n簾\tレン\tすだれ|す\tbamboo screen|rattan blind\t19\t9\t\n簿\tボ\t\tregister|record book\t19\t8\t1\n籍\tセキ\t\tenroll|domiciliary register|membership\t20\t8\t2\n籔\tソウ\tやぶ\tthicket|bush|underbrush|grove\t21\t\t\n籠\tロウ|ル\tかご|こ.める|こも.る|こ.む\tbasket|devote oneself|seclude oneself|cage|coop\t22\t8\t\n米\tベイ|マイ|メエトル\tこめ|よね\trice|USA|metre\t6\t2\t3\n籾\t\tもみ\tunhulled rice|(kokuji)\t9\t9\t\n粉\tフン\tデシメートル|こ|こな\tflour|powder|dust\t10\t4\t2\n粋\tスイ\tいき\tchic|style|purity|essence|pith\t10\t8\t1\n粒\tリュウ\tつぶ\tgrains|drop|counter for tiny particles\t11\t8\t2\n粗\tソ\tあら.い|あら-\tcoarse|rough|rugged\t11\t8\t1\n粘\tネン\tねば.る\tsticky|glutinous|greasy|persevere\t11\t8\t1\n粛\tシュク|スク\tつつし.む\tsolemn|quietly|softly\t11\t8\t1\n粟\tゾク|ショク|ソク\tあわ|もみ\tmillet\t12\t9\t\n粥\tイク|シュク|ジュク\tかゆ|かい|ひさ.ぐ\trice gruel\t12\t9\t\n粧\tショウ\t\tcosmetics|adorn (one's person)\t12\t8\t\n粹\tスイ\tいき\tpure|unadulterated|select\t14\t10\t\n精\tセイ|ショウ\tしら.げる|くわ.しい\trefined|ghost|fairy|energy|vitality\t14\t5\t3\n糊\tコ|ゴ|コツ\tのり\tpaste|glue|sizing\t15\t9\t\n糖\tトウ\t\tsugar\t16\t6\t1\n糞\tフン\tくそ\tshit|feces|excrement\t17\t\t\n糧\tリョウ|ロウ\tかて\tprovisions|food|bread\t18\t8\t1\n糸\tシ\tいと\tthread\t6\t1\t2\n系\tケイ\t\tlineage|system\t7\t6\t1\n糾\tキュウ\tただ.す\ttwist|ask|investigate|verify\t9\t8\t1\n紀\tキ\t\tchronicle|account|narrative|history|annals\t9\t4\t1\n約\tヤク\tつづ.まる|つづ.める|つづま.やか\tpromise|approximately|shrink\t9\t4\t3\n紅\tコウ|ク\tべに|くれない|あか.い\tcrimson|deep red\t9\t6\t2\n紋\tモン\t\tfamily crest|figures\t10\t8\t1\n納\tノウ|ナッ|ナ|ナン|トウ\tおさ.める|-おさ.める|おさ.まる\tsettlement|obtain|reap|pay|supply\t10\t6\t1\n紐\tチュウ|ジュウ\tひも\tstring|cord|braid|lace|tape\t10\t9\t\n純\tジュン\t\tgenuine|purity|innocence|net (profit)\t10\t6\t2\n紗\tサ|シャ\tうすぎぬ\tgauze|gossamer\t10\t9\t1\n紘\tコウ\tおおづな|つな|つなぐ\tlarge\t10\t9\t1\n紙\tシ\tかみ\tpaper\t10\t2\t4\n級\tキュウ\t\tclass|rank|grade\t9\t3\t1\n紛\tフン\tまぎ.れる|-まぎ.れ|まぎ.らす|まぎ.らわす|まぎ.らわしい\tdistract|be mistaken for|go astray|divert\t10\t8\t1\n素\tソ|ス\tもと\telementary|principle|naked|uncovered\t10\t5\t1\n紡\tボウ\tつむ.ぐ\tspinning\t10\t8\t1\n索\tサク\t\tcord|rope|searching|inquiring\t10\t8\t1\n紫\tシ\tむらさき\tpurple|violet\t12\t8\t1\n紬\tチュウ\tつむぎ|つむ.ぐ\tpongee (a knotted silk cloth)\t11\t9\t1\n累\tルイ\t\taccumulate|involvement|trouble|tie up|continually\t11\t8\t1\n細\tサイ\tほそ.い|ほそ.る|こま.か|こま.かい\tdainty|get thin|taper|slender|narrow\t11\t2\t2\n紳\tシン\t\tsire|good belt|gentleman\t11\t8\t1\n紹\tショウ\t\tintroduce|inherit|help\t11\t8\t2\n紺\tコン\t\tdark blue|navy\t11\t8\t1\n終\tシュウ\tお.わる|-お.わる|おわ.る|お.える|つい|つい.に\tend|finish\t11\t3\t4\n絃\tゲン\tいと\tstring|cord|samisen music\t11\t9\t1\n組\tソ\tく.む|くみ|-ぐみ\tassociation|braid|plait|construct|assemble\t11\t2\t3\n絆\tハン\tきずな|ほだ.す|つな.ぐ\tbonds|fetters\t11\t9\t\n経\tケイ|キョウ|キン\tへ.る|た.つ|たていと|はか.る|のり\tsutra|longitude|pass thru|expire|warp\t11\t5\t3\n結\tケツ|ケチ\tむす.ぶ|ゆ.う|ゆ.わえる\ttie|bind|contract|join|organize\t12\t4\t1\n絞\tコウ\tしぼ.る|し.める|し.まる\tstrangle|constrict|wring\t12\t8\t1\n絡\tラク\tから.む|から.まる\tentwine|coil around|get caught in\t12\t8\t2\n絢\tケン\t\tbrilliant fabric design\t12\t9\t1\n給\tキュウ\tたま.う|たも.う|-たま.え\tsalary|wage|gift|allow|grant\t12\t4\t3\n統\tトウ\tす.べる|ほび.る\toverall|relationship|ruling|governing\t12\t5\t1\n絵\tカイ|エ\t\tpicture|drawing|painting|sketch\t12\t2\t3\n絶\tゼツ\tた.える|た.やす|た.つ\tdiscontinue|sever|cut off|abstain|interrupt\t12\t5\t3\n絹\tケン\tきぬ\tsilk\t13\t6\t1\n継\tケイ\tつ.ぐ|まま-\tinherit|succeed|continue|patch|graft (tree)\t13\t8\t1\n続\tゾク|ショク|コウ|キョウ\tつづ.く|つづ.ける|つぐ.ない\tcontinue|series|sequel\t13\t4\t3\n綜\tソウ\tおさ.める|す.べる\trule|synthesize\t14\t9\t1\n綠\tリョク|ロク\tみどり\tgreen|chlorine\t14\t10\t\n維\tイ\t\tfiber|tie|rope\t14\t8\t1\n綱\tコウ\tつな\thawser|class (genus)|rope|cord|cable\t14\t8\t1\n網\tモウ\tあみ\tnetting|network\t14\t8\t1\n綴\tテイ|テツ|テチ|ゲツ\tと.じる|つづ.る|つづり|すみ.やか\tcompose|spell|write|bind (books)\t14\t9\t\n綸\tリン|カン\tいと\tthread|silk cloth\t14\t9\t1\n綺\tキ\tあや\tfigured cloth|beautiful\t14\t9\t1\n綻\tタン\tほころ.びる\tbe rent|ripped|unravel|run|begin to open\t14\t8\t\n綾\tリン\tあや\tdesign|figured cloth|twill\t14\t9\t1\n綿\tメン\tわた\tcotton\t14\t5\t2\n緊\tキン\tし.める|し.まる\ttense|solid|hard|reliable|tight\t15\t8\t1\n緋\tヒ\tあけ|あか\tscarlet|cardinal\t14\t9\t1\n総\tソウ\tす.べて|すべ.て|ふさ\tgeneral|whole|all|full|total\t14\t5\t2\n緑\tリョク|ロク\tみどり\tgreen\t14\t3\t2\n緒\tショ|チョ\tお|いとぐち\tthong|beginning|inception|end|cord\t14\t8\t3\n緖\tショ|チョ\tお|いとぐち\tend of thread|thread|clue\t15\t10\t\n線\tセン\tすじ\tline|track\t15\t2\t2\n締\tテイ\tし.まる|し.まり|し.める|-し.め|-じ.め\ttighten|tie|shut|lock|fasten\t15\t8\t1\n緣\tエン\tふち|へり|よる\them|margin|reason|cause|karma\t15\t10\t\n編\tヘン\tあ.む|-あ.み\tcompilation|knit|plait|braid|twist\t15\t5\t2\n緩\tカン\tゆる.い|ゆる.やか|ゆる.む|ゆる.める\tslacken|loosen|relax|lessen|be moderate\t15\t8\t1\n緯\tイ\tよこいと|ぬき\thorizontal|woof|left & right|(parallels of) latitude|prediction\t16\t8\t1\n練\tレン\tね.る|ね.り\tpractice|gloss|train|drill|polish\t14\t3\t2\n緻\tチ\tこまか.い\tfine (i.e. not coarse)\t15\t8\t\n縁\tエン|-ネン\tふち|ふちど.る|ゆかり|よすが|へり|えにし\taffinity|relation|connection|edge|border\t15\t8\t1\n縄\tジョウ\tなわ|ただ.す\tstraw rope|cord\t15\t4\t1\n縛\tバク\tしば.る\ttruss|arrest|bind|tie|restrain\t16\t8\t1\n縞\tコウ\tしま|しろぎぬ\tstripe\t16\t9\t\n縣\tケン\tか.ける\tcounty|district|subdivision\t16\t10\t\n縦\tジュウ\tたて\tvertical|length|height|self-indulgent|wayward\t16\t6\t1\n縫\tホウ\tぬ.う\tsew|stitch|embroider\t16\t8\t1\n縮\tシュク\tちぢ.む|ちぢ.まる|ちぢ.める|ちぢ.れる|ちぢ.らす\tshrink|contract|shrivel|wrinkle|reduce\t17\t6\t1\n縱\tジュウ\tたて\tindulge in|give free reign to\t17\t10\t\n績\tセキ\t\texploits|achievements|unreeling cocoons\t17\t5\t2\n繁\tハン\tしげ.る|しげ.く\tluxuriant|thick|overgrown|frequency|complexity\t16\t8\t1\n繊\tセン\t\tslender|fine|thin kimono\t17\t8\t1\n繋\tケイ\tつな.ぐ|かか.る|か.ける\ttie|fasten|chain|tether|connect\t19\t\t\n繍\tシュウ\tぬいとり\tsew|figured cloth\t17\t\t\n織\tショク|シキ\tお.る|お.り|おり|-おり|-お.り\tweave|fabric\t18\t5\t1\n繕\tゼン\tつくろ.う\tdarning|repair|mend|trim|tidy up\t18\t8\t1\n繡\tシュウ\tぬいとり\tembroider|embroidery|ornament\t18\t9\t\n繫\tケイ\tつな.ぐ|かか.る|か.ける\tattach|connect|unite|fasten\t19\t9\t\n繭\tケン\tまゆ|きぬ\tcocoon\t18\t8\t1\n繰\tソウ\tく.る\twinding|reel|spin|turn (pages)|look up\t19\t8\t1\n纂\tサン\tあつ.める\tediting|compiling\t20\t9\t\n纏\tテン|デン\tまつ.わる|まと.う|まと.める|まと.まる|まと.い\twear|wrap|tie|follow around|collect\t21\t9\t\n纖\tセン\t\tfine|slender|thin kimono\t23\t10\t\n缶\tカン\tかま\ttin can|container|jar radical (no. 121)\t6\t8\t2\n罠\tビン|ミン\tわな|あみ\ttrap|snare\t10\t\t\n罪\tザイ\tつみ\tguilt|sin|crime|fault|blame\t13\t5\t3\n置\tチ\tお.く|-お.き\tplacement|put|set|deposit|leave behind\t13\t4\t3\n罰\tバツ|バチ|ハツ\tばっ.する\tpenalty|punishment\t14\t8\t1\n署\tショ\t\tsignature|govt office|police station\t13\t6\t2\n罵\tバ\tののし.る\tabuse|insult\t16\t8\t\n罷\tヒ\tまか.り-|や.める\tquit|stop|leave|withdraw|go\t15\t8\t1\n羅\tラ\tうすもの\tgauze|thin silk|Rome|arrange|spread out\t19\t8\t1\n羊\tヨウ\tひつじ\tsheep\t6\t3\t1\n羌\tキョウ\tああ|えびす\tbarbarian\t8\t\t\n美\tビ|ミ\tうつく.しい\tbeauty|beautiful\t9\t3\t3\n羚\tレイ|リョウ\tかもしか\tantelope\t11\t9\t\n羞\tシュウ\tはじ.る|すすめ.る|は.ずかしい\tfeel ashamed\t11\t8\t\n群\tグン\tむ.れる|む.れ|むら|むら.がる\tflock|group|crowd|herd|swarm\t13\t5\t2\n羨\tセン|エン\tうらや.む|あまり\tenvious|be jealous|covet\t13\t8\t\n義\tギ\t\trighteousness|justice|morality|honor|loyalty\t13\t5\t1\n羽\tウ\tは|わ|はね\tfeathers|counter for birds|rabbits\t6\t2\t2\n翁\tオウ\tおきな\tvenerable old man\t10\t8\t1\n翌\tヨク\t\tthe following|next\t11\t6\t2\n習\tシュウ|ジュ\tなら.う|なら.い\tlearn\t11\t3\t4\n翔\tショウ\tかけ.る|と.ぶ\tsoar|fly\t12\t9\t1\n翠\tスイ\tかわせみ|みどり\tgreen|kingfisher\t14\t9\t1\n翻\tホン|ハン\tひるがえ.る|ひるがえ.す\tflip|turn over|wave|flutter|change (mind)\t18\t8\t1\n翼\tヨク\tつばさ\twing|plane|flank\t17\t8\t1\n耀\tヨウ\tかがや.く|ひかり\tshine|sparkle|gleam|twinkle\t20\t9\t1\n老\tロウ\tお.いる|ふ.ける\told man|old age|grow old\t6\t4\t3\n考\tコウ\tかんが.える|かんが.え\tconsider|think over\t6\t2\t4\n者\tシャ\tもの\tsomeone|person\t8\t3\t4\n而\tジ|ニ\tしこ.うして|しか.して|しか.も|しか.れども|すなわち|なんじ|しかるに\tand yet|and then|but|however|nevertheless\t6\t9\t\n耐\tタイ\tた.える\t-proof|enduring\t9\t8\t1\n耕\tコウ\tたがや.す\ttill|plow|cultivate\t10\t5\t2\n耗\tモウ|コウ\t\tdecrease\t10\t8\t1\n耳\tジ\tみみ\tear\t6\t1\t3\n耶\tヤ|ジャ\tか\tquestion mark\t9\t9\t1\n耽\tタン\tふけ.る\taddicted|absorbed in\t10\t9\t\n聖\tセイ|ショウ\tひじり\tholy|saint|sage|master|priest\t13\t6\t1\n聞\tブン|モン\tき.く|き.こえる\thear|ask|listen\t14\t2\t5\n聡\tソウ\tさと.い|みみざと.い\twise|fast learner\t14\t9\t1\n聴\tチョウ|テイ\tき.く|ゆる.す\tlisten|headstrong|naughty|careful inquiry\t17\t8\t1\n職\tショク|ソク\t\tpost|employment|work\t18\t5\t3\n聽\tチョウ\tき.く|ゆる.す\tcareful enquiry|headstrong\t22\t10\t\n肇\tチョウ|ジョウ|トウ\tはじ.める|はじめ\tbeginning\t14\t9\t1\n肉\tニク\tしし\tmeat\t6\t2\t4\n肋\tロク\tあばら\trib\t6\t9\t\n肌\tキ\tはだ\ttexture|skin|body|grain\t6\t8\t2\n肖\tショウ\tあやか.る\tresemblance\t7\t8\t1\n肘\tチュウ\tひじ\telbow|arm\t9\t8\t\n肛\tコウ\t\tanus\t7\t\t\n肝\tカン\tきも\tliver|pluck|nerve|chutzpah\t7\t8\t1\n股\tコ\tまた|もも\tthigh|crotch\t8\t8\t\n肢\tシ\t\tlimb|arms & legs\t8\t8\t1\n肥\tヒ\tこ.える|こえ|こ.やす|こ.やし|ふと.る\tfertilizer|get fat|fertile|manure|pamper\t8\t5\t1\n肩\tケン\tかた\tshoulder\t8\t8\t2\n肪\tボウ\t\tobese|fat\t8\t8\t1\n肯\tコウ\tがえんじ.る\tagreement|consent|comply with\t8\t8\t2\n育\tイク\tそだ.つ|そだ.ち|そだ.てる|はぐく.む\tbring up|grow up|raise|rear\t8\t3\t3\n肴\tコウ\tさかな\taccompaniment for drinks\t8\t9\t\n肺\tハイ\t\tlungs\t9\t6\t1\n胃\tイ\t\tstomach|paunch|crop|craw\t9\t4\t2\n胆\tタン\tきも\tgall bladder|courage|pluck|nerve\t9\t8\t1\n背\tハイ\tせ|せい|そむ.く|そむ.ける\tstature|height|back|behind|disobey\t9\t6\t3\n胎\tタイ\t\twomb|uterus\t9\t8\t1\n胞\tホウ\t\tplacenta|sac|sheath\t9\t8\t1\n胡\tウ|コ|ゴ\tなんぞ\tbarbarian|foreign\t9\t9\t1\n胤\tイン\tたね\tdescendent|issue|offspring\t9\t9\t1\n胱\tコウ\t\tbladder\t10\t\t\n胴\tドウ\t\ttrunk|torso|hull (ship)|hub of wheel\t10\t8\t1\n胸\tキョウ\tむね|むな-\tbosom|breast|chest|heart|feelings\t10\t6\t2\n能\tノウ\tよ.く|あた.う\tability|talent|skill|capacity\t10\t5\t3\n脂\tシ\tあぶら\tfat|grease|tallow|lard|rosin\t10\t8\t2\n脅\tキョウ\tおびや.かす|おど.す|おど.かす\tthreaten|coerce\t10\t8\t1\n脇\tキョウ\tわき|わけ\tarmpit|the other way|another place|flank|supporting role\t10\t8\t\n脈\tミャク\tすじ\tvein|pulse|hope\t10\t4\t1\n脊\tセキ\tせ|せい\tstature|height\t10\t8\t\n脚\tキャク|キャ|カク\tあし\tskids|leg|undercarriage|lower part|base\t11\t8\t1\n脩\tシュウ\tおさ.める|なが.い|ほじし\tdried meat\t11\t9\t1\n脱\tダツ\tぬ.ぐ|ぬ.げる\tundress|removing|escape from|get rid of|be left out\t11\t8\t1\n脳\tノウ|ドウ\tのうずる\tbrain|memory\t11\t6\t2\n脹\tチョウ\tは.れる|ふく.らむ|ふく.れる\tdilate|distend|bulge|fill out|swell\t12\t9\t1\n脾\tヒ\t\tspleen\t12\t\t\n腎\tジン\t\tkidney\t13\t8\t\n腐\tフ\tくさ.る|-くさ.る|くさ.れる|くさ.れ|くさ.らす|くさ.す\trot|decay|sour\t14\t8\t1\n腔\tコウ\t\tbody cavity\t12\t9\t\n腕\tワン\tうで\tarm|ability|talent\t12\t8\t2\n腫\tシュ|ショウ\tは.れる|は.れ|は.らす|はれもの\ttumor|swelling\t13\t8\t\n腰\tヨウ\tこし\tloins|hips|waist|low wainscoting\t13\t8\t2\n腱\tケン|キン\t\ttendon\t13\t\t\n腸\tチョウ\tはらわた|わた\tintestines|guts|bowels|viscera\t13\t4\t1\n腹\tフク\tはら\tabdomen|belly|stomach\t13\t6\t3\n腺\tセン\t\tgland\t13\t8\t\n腿\tタイ\tもも\tthigh|femur\t14\t\t\n膀\tボウ|ホウ\t\tbladder\t14\t\t\n膏\tコウ\tあぶら\tfat|grease|lard|paste|ointment\t14\t9\t\n膚\tフ\tはだ\tskin|body|grain|texture|disposition\t15\t8\t2\n膜\tマク\t\tmembrane\t14\t8\t1\n膝\tシツ\tひざ\tknee|lap\t15\t8\t\n膣\tチツ\t\tvagina\t15\t\t\n膨\tボウ\tふく.らむ|ふく.れる\tswell|get fat|thick\t16\t8\t1\n膳\tゼン|セン\tかしわ|すす.める|そな.える\tsmall low table|tray\t16\t8\t\n膵\tスイ\t\tpancreas|(kokuji)\t15\t\t\n膿\tノウ|ドウ\tう.む|うみ\tpus|fester|discharge\t17\t\t\n臆\tオク|ヨク\tむね|おくする\ttimidity|heart|mind|fear|cowardly\t17\t8\t\n臓\tゾウ\tはらわた\tentrails|viscera|bowels\t19\t6\t2\n臟\tゾウ\tはらわた\tviscera|bowels\t22\t10\t\n臣\tシン|ジン\t\tretainer|subject\t7\t4\t2\n臥\tガ\tふせ.る|ふ.せる|ふ.す\tbend down|bow|lie prostrate\t9\t9\t\n臨\tリン\tのぞ.む\tlook to|face|meet|confront|attend\t18\t6\t1\n自\tジ|シ\tみずか.ら|おの.ずから|おの.ずと\toneself\t6\t2\t4\n臭\tシュウ\tくさ.い|-くさ.い|にお.う|にお.い\tstinking|ill-smelling|suspicious looking|odor|savor\t9\t8\t1\n至\tシ\tいた.る\tclimax|arrive|proceed|reach|attain\t6\t6\t1\n致\tチ\tいた.す\tdoth|do|send|forward|cause\t10\t8\t1\n臼\tキュウ|グ\tうす|うすづ.く\tmortar\t6\t8\t\n與\tヨ\tあた.える|あずか.る|くみ.する|ともに\tparticipate in|give|award|impart|provide\t13\t10\t\n興\tコウ|キョウ\tおこ.る|おこ.す\tentertain|revive|retrieve|interest|pleasure\t16\t5\t1\n舌\tゼツ\tした\ttongue|reed|clapper\t6\t5\t1\n舎\tシャ|セキ\tやど.る\tcottage|inn|hut|house|mansion\t8\t5\t1\n舐\tシ\tねぶ.る|な.める\tlick|lap up|burn up|taste|undergo\t10\t\t\n舗\tホ\t\tshop|store|pave\t15\t8\t1\n舜\tシュン\t\ttype of morning glory|rose of Sharon|althea\t13\t9\t1\n舞\tブ\tま.う|-ま.う|まい\tdance|flit|circle|wheel\t15\t8\t3\n舟\tシュウ\tふね|ふな-|-ぶね\tboat|ship\t6\t8\t2\n航\tコウ\t\tnavigate|sail|cruise|fly\t10\t4\t2\n般\tハン\t\tcarrier|carry|all|general|sort\t10\t8\t2\n舵\tダ|タ\tかじ\trudder|helm|wheel\t11\t9\t\n舶\tハク\t\tliner|ship\t11\t8\t1\n舷\tゲン\tふなばた|ふなべり\tgunwale\t11\t8\t\n船\tセン\tふね|ふな-\tship|boat\t11\t2\t3\n艇\tテイ\t\trowboat|small boat\t13\t8\t1\n艦\tカン\t\twarship\t21\t8\t1\n良\tリョウ\tよ.い|-よ.い|い.い|-い.い\tgood|pleasing|skilled\t7\t4\t3\n色\tショク|シキ\tいろ\tcolor\t6\t2\t4\n艶\tエン\tつや|なま.めかしい|あで.やか|つや.めく|なま.めく\tglossy|luster|glaze|polish|charm\t19\t8\t1\n芋\tウ\tいも\tpotato\t6\t8\t1\n芙\tフ\t\tlotus|Mt Fuji\t7\t9\t1\n芝\tシ\tしば\tturf|lawn\t6\t8\t1\n芥\tカイ|ケ\tからし|ごみ|あくた\tmustard|rape|dust|trash|rubbish\t7\t9\t\n芦\tロ\tあし|よし\treed|bullrush\t7\t9\t\n芭\tバ|ハ\t\tbanana\t7\t9\t\n芯\tシン\t\twick\t8\t8\t\n花\tカ|ケ\tはな\tflower\t7\t1\t4\n芳\tホウ\tかんば.しい\tperfume|balmy|favorable|fragrant\t7\t8\t1\n芸\tゲイ|ウン\tう.える|のり|わざ\ttechnique|art|craft|performance|acting\t7\t4\t2\n芹\tキン\tせり\tparsley\t7\t9\t1\n芽\tガ\tめ\tbud|sprout|spear|germ\t8\t4\t1\n苑\tエン|オン\tその|う.つ\tgarden|farm|park\t8\t9\t1\n苔\tタイ\tこけ|こけら\tmoss|lichen\t8\t9\t\n苗\tビョウ|ミョウ\tなえ|なわ-\tseedling|sapling|shoot\t8\t8\t1\n苛\tカ\tいじ.める|さいな.む|いらだ.つ|からい|こまかい\ttorment|scold|chastise\t8\t8\t\n若\tジャク|ニャク|ニャ\tわか.い|わか-|も.しくわ|も.し|も.しくは|ごと.し\tyoung|if|perhaps|possibly|low number\t8\t6\t3\n苦\tク\tくる.しい|-ぐる.しい|くる.しむ|くる.しめる|にが.い|にが.る\tsuffering|trial|worry|hardship|feel bitter\t8\t3\t3\n英\tエイ\tはなぶさ\tEngland|English|hero|outstanding|calyx\t8\t4\t4\n苹\tヘイ|ビョウ|ホウ\tほ\tduckweed|mugwort\t9\t\t\n苺\tバイ|マイ\tいちご\tstrawberry\t9\t9\t\n茂\tモ\tしげ.る\tovergrown|grow thick|be luxuriant\t8\t8\t1\n茄\tカ\t\teggplant\t8\t9\t1\n茅\tボウ|ミョウ\tかや|ちがや\tmiscanthus reed\t8\t9\t1\n茉\tマツ|バツ|マ\t\tjasmine\t8\t9\t1\n茎\tケイ|キョウ\tくき\tstalk|stem\t8\t8\t1\n茗\tミョウ|メイ\tちゃ\ttea\t10\t\t\n茜\tセン\tあかね\tmadder|red dye|Turkey red\t9\t9\t1\n茨\tシ|ジ\tいばら|かや|くさぶき\tbriar|thorn\t9\t4\t\n茶\tチャ|サ\t\ttea\t9\t2\t4\n茸\tジョウ|ニュ\tきのこ|たけ|しげ.る\tmushroom\t9\t9\t\n茹\tジョ|ニョ\tゆ.でる|う.でる\tboil|seethe\t10\t\t\n草\tソウ\tくさ|くさ-|-ぐさ\tgrass|weeds|herbs|pasture|write\t9\t1\t3\n荒\tコウ\tあら.い|あら-|あ.れる|あ.らす|-あ.らし|すさ.む\tlaid waste|rough|rude|wild\t9\t8\t2\n荘\tソウ|ショウ|チャン\tほうき|おごそ.か\tvilla|inn|cottage|feudal manor|solemn\t9\t8\t1\n荷\tカ\tに\tbaggage|shoulder-pole load|bear (a burden)|shoulder (a gun)|load\t10\t3\t2\n荻\tテキ\tおぎ\treed|rush\t10\t9\t\n莉\tリ|ライ|レイ\t\tjasmine\t10\t9\t1\n莊\tソウ|ショウ|チャン\tほうき|おごそ.か\tbroom\t11\t10\t\n莞\tカン\tい\tsmiling|reed used to cover tatami\t10\t9\t1\n莫\tバク|ボ|マク|モ|ナイ\tくれ|なか.れ|なし\tmust not|do not|be not\t10\t9\t\n菅\tカン|ケン\tすげ\tsedge\t11\t9\t\n菊\tキク\t\tchrysanthemum\t11\t8\t1\n菌\tキン\t\tgerm|fungus|bacteria\t11\t8\t1\n菓\tカ\t\tcandy|cakes|fruit\t11\t8\t2\n菖\tショウ\t\tiris\t11\t9\t1\n菜\tサイ\tな\tvegetable|side dish|greens\t11\t4\t2\n菟\tト|ツ\tうさぎ\tdodder (plant)\t11\t\t\n菩\tボ\t\tkind of grass|sacred tree\t11\t9\t\n菫\tキン\tすみれ\tthe violet\t12\t9\t1\n華\tカ|ケ\tはな\tsplendor|flower|petal|shine|luster\t10\t8\t1\n菱\tリョウ\tひし\tdiamond (shape)|water chestnut|rhombus\t11\t9\t\n萄\tドウ|トウ\t\tgrape vine|wild grape\t11\t9\t\n萊\tライ|リ\tあかざ|あれわ|こうがい\tgoosefoot|weed|fallow field\t11\t9\t\n萌\tホウ\tも.える|きざ.す|めばえ|きざ.し\tshow symptoms of|sprout|bud|malt\t11\t9\t1\n萎\tイ\tな|しお.れる|しな.びる|しぼ.む|な.える\twither|droop|lame\t11\t8\t\n萠\tホウ\tも.える|きざ.す|めばえ|きざ.し\tshow symptoms of|sprout|bud|malt\t12\t9\t\n萩\tシュウ\tはぎ\tbush clover\t12\t9\t1\n萬\tマン|バン\tよろず\tten thousand|10,000\t12\t10\t\n萱\tケン\tかや|かんぞう\tmiscanthus reed\t12\t9\t\n落\tラク\tお.ちる|お.ち|お.とす\tfall|drop|come down|village|hamlet\t12\t3\t3\n葉\tヨウ\tは\tleaf|plane|lobe|needle|blade\t12\t3\t3\n著\tチョ|チャク\tあらわ.す|いちじる.しい\trenowned|publish|write|remarkable|phenomenal\t11\t6\t2\n葛\tカツ|カチ\tつづら|くず\tarrowroot|kudzu\t12\t8\t\n葡\tブ|ホ\t\twild grape|Portugal\t12\t9\t\n董\tトウ\tただ.す\tcorrect\t12\t9\t\n葦\tイ\tあし|よし|しお.れる|しな.びる|しぼ.む|な.える\treed|bullrush\t13\t9\t\n葬\tソウ\tほうむ.る\tinterment|bury|shelve\t12\t8\t1\n葱\tソウ\tねぎ\tstone leek|Welsh onion\t12\t\t\n葵\tキ\tあおい\thollyhock\t12\t9\t1\n葺\tシュウ\tあし|ふ.く|ふき\tthatch|cover|shingle|tile\t12\t9\t\n蒐\tシュウ\tあかね|あつ.まる|あつ.める\tgather\t14\t9\t\n蒔\tシ|ジ\tう.える|ま.く\tsow (seeds)\t13\t9\t1\n蒙\tモウ|ボウ\tこうむ.る|おお.う|くら.い\tignorance|darkness|get|receive|be subjected to\t14\t9\t\n蒲\tホ|ボ|フ|ブ\tがま|かば|かま\tbullrush|flag|cattail\t14\t9\t\n蒸\tジョウ|セイ\tむ.す|む.れる|む.らす\tsteam|heat|sultry|foment|get musty\t13\t6\t2\n蒼\tソウ\tあお.い\tblue|pale\t14\t9\t1\n蓄\tチク\tたくわ.える\tamass|raise|hoard|store\t13\t8\t1\n蓉\tヨウ\t\tlotus\t13\t9\t1\n蓋\tガイ|カイ|コウ\tふた|けだ.し|おお.う|かさ|かこう\tcover|lid|flap\t14\t8\t\n蓑\tサ|サイ\tみの\tstraw raincoat\t13\t9\t\n蓬\tホウ|ブ\tよもぎ\tsagebrush|wormwood|mugwort\t14\t9\t\n蓮\tレン\tはす|はちす\tlotus\t12\t9\t1\n蔑\tベツ\tないがしろ|なみ.する|くらい|さげす.む\tignore|despise|neglect|ridicule\t13\t8\t\n蔓\tマン|バン\tはびこ.る|つる\tvine|tendril|influence|connections|good offices\t14\t9\t\n蔣\tショウ|ソウ\tまこも|はげ.ます\tsurname|hydropyrum latifalium\t14\t9\t\n蔦\tチョウ\tつた\tvine|ivy\t14\t9\t1\n蔭\tイン|オン\tかげ\tshade|shadow|backing assistance\t13\t9\t\n蔵\tゾウ|ソウ\tくら|おさ.める|かく.れる\tstorehouse|hide|own|have|possess\t15\t6\t2\n蔽\tヘイ|ヘツ|フツ\tおお.う|おお.い\tcover|shade|mantle|capsize|be ruined\t16\t8\t\n蕃\tバン|ハン\t\tgrow luxuriously\t16\t9\t\n蕉\tショウ\t\tbanana|plantain\t15\t9\t1\n蕎\tキョウ\tそば\tbuckwheat\t15\t9\t\n蕗\tロ|ル\tふき\tbutterbur|bog rhubarb\t16\t9\t1\n蕨\tケツ\tわらび\tbracken|fernbrake\t15\t9\t\n蕪\tブ|ム\tかぶ|かぶら|あれる\tturnip\t15\t9\t\n蕾\tライ\tつぼみ\tbud (plants, mushrooms not yet opened)\t17\t9\t\n薄\tハク\tうす.い|うす-|-うす|うす.める|うす.まる|うす.らぐ|うす.ら-|うす.れる|すすき\tdilute|thin|weak (tea)|pampas grass\t16\t8\t2\n薇\tラ|ビ\tぜんまい\tan edible fern\t17\t\t\n薔\tバ|ショウ|ショク|ソウ\tみずたで\twater pepper\t17\t\t\n薗\tエン|オン\t\tgarden|yard|farm\t16\t10\t\n薙\tテイ|チ\tな.ぐ|なぎ|か.る\tmow down (the enemy)\t16\t9\t\n薦\tセン\tすす.める\trecommend|mat|advise|encourage|offer\t16\t8\t1\n薩\tサツ|サチ\t\tsalvation|Buddha\t16\t9\t\n薪\tシン\tたきぎ|まき\tfuel|firewood|kindling\t16\t8\t1\n薫\tクン\tかお.る\tsend forth fragrance|fragrant|be scented|smoke (tobacco)\t16\t8\t1\n薬\tヤク\tくすり\tmedicine|chemical|enamel|gunpowder|benefit\t16\t3\t3\n薰\tクン\tかおる|かおりぐさ|かおり\ta medicinal herb|to cauterize\t20\t10\t\n藁\tコウ\tわら\tstraw\t17\t9\t\n藍\tラン\tあい\tindigo\t18\t8\t1\n藏\tゾウ|ソウ\tくら|おさ.める|かく.れる\thide|own|have|possess\t18\t10\t\n藝\tゲイ|ウン\tう.える|のり|わざ\tart|craft|performance|acting|trick\t19\t10\t\n藤\tトウ|ドウ\tふじ\twisteria\t18\t8\t1\n藥\tヤク\tくすり\tmedicine|chemical|enamel|gunpowder|benefit\t19\t10\t\n藩\tハン\t\tclan|enclosure\t18\t8\t1\n藻\tソウ\tも\tseaweed|duckweed\t19\t8\t1\n蘇\tソ|ス\tよみがえ.る\tbe resuscitated|revived|perilla|shiso\t19\t9\t\n蘭\tラン|ラ\t\torchid|Holland\t19\t9\t1\n虎\tコ\tとら\ttiger|drunkard\t8\t8\t1\n虐\tギャク\tしいた.げる\ttyrannize|oppress\t10\t8\t1\n虚\tキョ|コ\tむな.しい|うつ.ろ\tvoid|emptiness|unpreparedness|crack|fissure\t11\t8\t1\n虛\tキョ|コ\tむなしい\tfalse|worthless|empty|hollow\t10\t10\t\n虜\tリョ|ロ\tとりこ|とりく\tcaptive|barbarian|low epithet for the enemy\t13\t8\t1\n虞\tグ\tおそれ|おもんぱか.る|はか.る|うれ.える|あざむ.く|あやま.る|のぞ.む|たの.しむ\tfear|uneasiness|anxiety|concern|expectation\t13\t8\t1\n虫\tチュウ|キ\tむし\tinsect|bug|temper\t6\t1\t2\n虹\tコウ\tにじ\trainbow\t9\t8\t1\n蚊\tブン\tか\tmosquito\t10\t8\t1\n蚕\tサン|テン\tかいこ|こ\tsilkworm\t10\t6\t1\n蛇\tジャ|ダ|イ|ヤ\tへび\tsnake|serpent|hard drinker\t11\t8\t1\n蛍\tケイ\tほたる\tlightning-bug|firefly\t11\t8\t1\n蛛\tチュ|シュ\t\tspider\t12\t\t\n蛭\tシツ|チツ\tひる\tleech\t12\t\t\n蛮\tバン\tえびす\tbarbarian\t12\t8\t1\n蛾\tギ|ガ\tひむし\tmoth\t13\t\t\n蜂\tホウ\tはち\tbee|wasp|hornet\t13\t8\t\n蜘\tチ\tくも\tspider\t14\t\t\n蜜\tミツ|ビツ\t\thoney|nectar|molasses\t14\t8\t\n蝕\tショク\tむしば.む\teclipse|occultation|be defective\t15\t\t\n蝦\tカ|ゲ\tえび\tshrimp|prawn|lobster\t15\t9\t\n蝶\tチョウ\t\tbutterfly\t15\t9\t1\n融\tユウ\tと.ける|と.かす\tdissolve|melt\t16\t8\t1\n螢\tケイ\tほたる\tfirefly\t16\t\t\n螺\tラ\tにし|にな\tsmall, edible, helical fresh-water mollusk\t17\t9\t\n蟇\tバ|マ\tひき\ttoad\t17\t\t\n蟬\tセン|ゼン\tせみ\tcicada|continuous\t18\t9\t\n蟲\tチュウ|キ\tむし\tinsect|bug|temper\t18\t\t\n蟹\tカイ\tかに\tcrab\t19\t9\t\n蠟\tロウ\tみつろう|ろうそく\twax|candle|waxy|glazed\t21\t9\t\n血\tケツ\tち\tblood\t6\t3\t2\n衆\tシュウ|シュ\tおお.い\tmasses|great numbers|multitude|populace\t12\t6\t1\n行\tコウ|ギョウ|アン\tい.く|ゆ.く|-ゆ.き|-ゆき|-い.き|-いき|おこな.う|おこ.なう\tgoing|journey|carry out|conduct|act\t6\t2\t5\n術\tジュツ\tすべ\tart|technique|skill|means|trick\t11\t5\t3\n街\tガイ|カイ\tまち\tboulevard|street|town\t12\t4\t1\n衛\tエイ|エ\t\tdefense|protection\t16\t5\t1\n衝\tショウ\tつ.く\tcollide|brunt|highway|opposition (astronomy)|thrust\t15\t8\t1\n衞\tエイ|エ\tまも.る\tdefense\t16\t10\t\n衡\tコウ\t\tequilibrium|measuring rod|scale\t16\t8\t1\n衣\tイ|エ\tころも|きぬ|-ぎ\tgarment|clothes|dressing\t6\t4\t2\n表\tヒョウ\tおもて|-おもて|あらわ.す|あらわ.れる|あら.わす\tsurface|table|chart|diagram\t8\t3\t3\n衰\tスイ\tおとろ.える\tdecline|wane|weaken\t10\t8\t1\n衷\tチュウ\t\tinmost|heart|mind|inside\t10\t8\t1\n衿\tキン|コン\tえり\tneck|collar|lapel\t9\t9\t1\n袈\tケ|カ\t\ta coarse camlet\t11\t9\t1\n袋\tタイ|ダイ\tふくろ\tsack|bag|pouch\t11\t8\t2\n袖\tシュウ\tそで\tsleeve|wing (building)|extension|give cold shoulder\t10\t8\t\n被\tヒ\tこうむ.る|おお.う|かぶ.る|かぶ.せる\tincur|cover|veil|brood over|shelter\t10\t8\t2\n袴\tコ|ク\tはかま|ずぼん\tmen's formal divided skirt\t11\t9\t\n裁\tサイ\tた.つ|さば.く\ttailor|judge|decision|cut out (pattern)\t12\t6\t1\n裂\tレツ\tさ.く|さ.ける|-ぎ.れ\tsplit|rend|tear\t12\t8\t1\n装\tソウ|ショウ\tよそお.う|よそお.い\tattire|dress|pretend|disguise|profess\t12\t6\t2\n裏\tリ\tうら\tback|amidst|in|reverse|inside\t13\t6\t2\n裕\tユウ\t\tabundant|rich|fertile\t12\t8\t1\n補\tホ\tおぎな.う\tsupplement|supply|make good|offset|compensate\t12\t6\t2\n裝\tソウ|ショウ\tよそお.う|よそお.い\tdress|pretend|disguise|profess\t13\t10\t\n裟\tサ|シャ\t\tBuddhist surplice\t13\t9\t1\n裡\tリ\tうち|うら\treverse|inside|palm|sole|rear\t12\t9\t\n裳\tショウ\tも|もすそ\tskirt\t14\t9\t\n裸\tラ\tはだか\tnaked|nude|uncovered|partially clothed\t13\t8\t1\n製\tセイ\t\tmade in...|manufacture\t14\t5\t1\n裾\tキョ|コ\tすそ\tcuff|hem|foot of mountain\t14\t8\t\n複\tフク\t\tduplicate|double|compound|multiple\t14\t5\t2\n褐\tカツ\t\tbrown|woollen kimono\t13\t8\t1\n褒\tホウ\tほ.める\tpraise|extol\t15\t8\t1\n襖\tオウ\tふすま|あお\topaque sliding door\t18\t9\t\n襟\tキン\tえり\tcollar|neck|lapel|one's inner feelings\t18\t8\t1\n襲\tシュウ\tおそ.う|かさ.ね\tattack|advance on|succeed to|pile|heap\t22\t8\t1\n西\tセイ|サイ|ス\tにし\twest|Spain\t6\t2\t5\n要\tヨウ\tい.る|かなめ\tneed|main point|essence|pivot|key to\t9\t4\t3\n覆\tフク\tおお.う|くつがえ.す|くつがえ.る\tcapsize|cover|shade|mantle|be ruined\t18\t8\t1\n覇\tハ|ハク\tはたがしら\thegemony|supremacy|leadership|champion\t19\t8\t1\n見\tケン\tみ.る|み.える|み.せる\tsee|hopes|chances|idea|opinion\t7\t1\t5\n規\tキ\t\tstandard|measure\t11\t5\t3\n視\tシ\tみ.る\tinspection|regard as|see|look at\t11\t6\t1\n覗\tシ\tのぞ.く|うかが.う\tpeep|peek|come in sight\t12\t\t\n覚\tカク\tおぼ.える|さ.ます|さ.める|さと.る\tmemorize|learn|remember|awake|sober up\t12\t4\t3\n覧\tラン\tみ.る\tperusal|see\t17\t6\t1\n親\tシン\tおや|おや-|した.しい|した.しむ\tparent|intimacy|relative|familiarity|dealer (cards)\t16\t2\t4\n観\tカン\tみ.る|しめ.す\toutlook|look|appearance|condition|view\t18\t4\t3\n覽\tラン\tみ.る\tlook at|inspect|perceive\t22\t10\t\n角\tカク\tかど|つの\tangle|corner|square|horn|antlers\t7\t2\t2\n解\tカイ|ゲ\tと.く|と.かす|と.ける|ほど.く|ほど.ける|わか.る|さと.る\tunravel|notes|key|explanation|understanding\t13\t5\t3\n触\tショク\tふ.れる|さわ.る|さわ\tcontact|touch|feel|hit|proclaim\t13\t8\t2\n言\tゲン|ゴン\tい.う|こと\tsay|word\t7\t2\t4\n訂\tテイ\tただ.す\trevise|correct|decide\t9\t8\t1\n訃\tフ\tしらせ\tobituary\t9\t8\t\n計\tケイ\tはか.る|はか.らう\tplot|plan|scheme|measure\t9\t2\t4\n訊\tジン|シュン|シン\tき.く|と.う|たず.ねる\trequest|question|investigate\t10\t9\t\n討\tトウ\tう.つ\tchastise|attack|defeat|destroy|conquer\t10\t6\t1\n訓\tクン|キン\tおし.える|よ.む|くん.ずる\tinstruction|Japanese character reading|explanation|read\t10\t4\t2\n託\tタク\tかこつ.ける|かこ.つ|かこ.つける\tconsign|requesting|entrusting with|pretend|hint\t10\t8\t1\n記\tキ\tしる.す\tscribe|account|narrative\t10\t2\t3\n訛\tカ\tなま.る|なま.り|あやま.る\taccent|dialect\t11\t\t\n訟\tショウ\t\tsue|accuse\t11\t8\t1\n訣\tケツ\tわかれ|わかれ.る\tseparation|part|secret\t11\t9\t\n訪\tホウ\tおとず.れる|たず.ねる|と.う\tcall on|visit|look up|offer sympathy\t11\t6\t3\n設\tセツ\tもう.ける\testablishment|provision|prepare\t11\t5\t2\n許\tキョ\tゆる.す|もと\tpermit|approve\t11\t5\t3\n訳\tヤク\tわけ\ttranslate|reason|circumstance|case\t11\t6\t1\n訴\tソ\tうった.える\taccusation|sue|complain of pain|appeal to\t12\t8\t1\n診\tシン\tみ.る\tcheckup|seeing|diagnose|examine\t12\t8\t1\n註\tチュウ\t\tnotes|comment|annotate\t12\t9\t\n証\tショウ\tあかし\tevidence|proof|certificate\t12\t5\t1\n詐\tサ\tいつわ.る\tlie|falsehood|deceive|pretend\t12\t8\t1\n詔\tショウ\tみことのり\timperial edict\t12\t8\t1\n評\tヒョウ\t\tevaluate|criticism|comment\t12\t5\t1\n詞\tシ\tことば\tpart of speech|words|poetry\t12\t6\t2\n詠\tエイ\tよ.む|うた.う\trecitation|poem|song|composing\t12\t8\t1\n詢\tジュン|シュン\tはか.る|まこと\tconsult with\t13\t9\t1\n詣\tケイ|ゲイ\tけい.する|まい.る|いた.る|もう.でる\tvisit a temple|arrive|attain\t13\t8\t\n試\tシ\tこころ.みる|ため.す\ttest|try|attempt|experiment|ordeal\t13\t4\t4\n詩\tシ\tうた\tpoem|poetry\t13\t3\t1\n詫\tタ\tわび|わび.しい|かこつ|わ.びる|わび.る\tapologize\t13\t9\t\n詮\tセン\tせん.ずる|かい|あき.らか\tdiscussion|methods called for|selection|result\t13\t8\t\n詰\tキツ|キチ\tつ.める|つ.め|-づ.め|つ.まる|つ.む\tpacked|close|pressed|reprove|rebuke\t13\t8\t2\n話\tワ\tはな.す|はなし\ttale|talk\t13\t2\t5\n該\tガイ\t\tabove-stated|the said|that specific\t13\t8\t1\n詳\tショウ\tくわ.しい|つまび.らか\tdetailed|full|minute|accurate|well-informed\t13\t8\t1\n誇\tコ\tほこ.る\tboast|be proud|pride|triumphantly\t13\t8\t1\n誉\tヨ\tほま.れ|ほ.める\treputation|praise|honor|glory\t13\t8\t1\n誌\tシ\t\tdocument|records\t14\t6\t2\n認\tニン\tみと.める|したた.める\tacknowledge|witness|discern|recognize|appreciate\t14\t6\t3\n誓\tセイ\tちか.う\tvow|swear|pledge\t14\t8\t1\n誕\tタン\t\tnativity|be born|declension|lie|be arbitrary\t15\t6\t1\n誘\tユウ\tさそ.う|いざな.う\tentice|lead|tempt|invite|ask\t14\t8\t1\n語\tゴ\tかた.る|かた.らう\tword|speech|language\t14\t2\t5\n誠\tセイ\tまこと\tsincerity|admonish|warn|prohibit|truth\t13\t6\t1\n誤\tゴ\tあやま.る|-あやま.る\tmistake|err|do wrong|mislead\t14\t6\t3\n説\tセツ|ゼイ\tと.く\topinion|theory|explanation|rumor\t14\t4\t3\n読\tドク|トク|トウ\tよ.む|-よ.み\tread\t14\t2\t5\n誰\tスイ\tだれ|たれ|た\twho|someone|somebody\t15\t8\t\n課\tカ\t\tchapter|lesson|section|department|division\t15\t4\t2\n誼\tギ\tよしみ|よい\tfriendship|intimacy\t15\t9\t1\n調\tチョウ\tしら.べる|しら.べ|ととの.う|ととの.える\ttune|tone|meter|key (music)|writing style\t15\t3\t3\n諄\tシュン\tひちくど.い|くど.い|くどくど|ねんご.ろ\ttedious\t15\t9\t1\n談\tダン\t\tdiscuss|talk\t15\t3\t3\n請\tセイ|シン|ショウ\tこ.う|う.ける\tsolicit|invite|ask\t15\t8\t1\n諏\tシュ|ス\tそう|はか.る\tconsult\t15\t9\t\n諒\tリョウ\tあきら.か|まことに\tfact|reality|understand|appreciate\t15\t9\t1\n論\tロン\tあげつら.う\targument|discourse\t15\t6\t3\n諜\tチョウ\tちょう.ずる|うかが.う|しめ.す\tspy out|reconnoiter\t16\t\t\n諦\tテイ|タイ\tあきら.める|つまびらか|まこと\ttruth|clarity|abandon|give up\t16\t8\t\n諧\tカイ\tかな.う|やわ.らぐ\tharmony\t16\t8\t\n諭\tユ\tさと.す\trebuke|admonish|charge|warn|persuade\t16\t8\t1\n諮\tシ\tはか.る\tconsult with\t16\t8\t1\n諸\tショ\tもろ\tvarious|many|several|together\t15\t6\t2\n諺\tゲン\tことわざ\tproverb\t16\t9\t\n諾\tダク\t\tconsent|assent|agreement\t15\t8\t1\n謀\tボウ|ム\tはか.る|たばか.る|はかりごと\tconspire|cheat|impose on|plan|devise\t16\t8\t1\n謁\tエツ\t\taudience|audience (with king)\t15\t8\t1\n謂\tイ\tい.う|いい|おも.う|いわゆる\treason|origin|history|oral tradition\t16\t9\t\n謄\tトウ\t\tmimeograph|copy\t17\t8\t1\n謎\tメイ|ベイ\tなぞ\triddle|puzzle|enigma|hint|tip\t17\t8\t\n謙\tケン\tへりくだ.る\tself-effacing|humble oneself|condescend|be modest\t17\t8\t1\n講\tコウ\t\tlecture|club|association\t17\t5\t2\n謝\tシャ\tあやま.る\tapologize|thank|refuse\t17\t5\t1\n謠\tヨウ\tうた.う|うた\tchant (esp. Noh)|folksong|ballad\t17\t10\t\n謡\tヨウ\tうた.い|うた.う\tsong|sing|ballad|noh chanting\t16\t8\t1\n謹\tキン\tつつし.む\tdiscreet|reverently|humbly\t17\t8\t1\n識\tシキ\tし.る|しる.す\tdiscriminating|know|write\t19\t5\t3\n譜\tフ\t\tmusical score|music|note|staff|table\t19\t8\t1\n警\tケイ\tいまし.める\tadmonish|commandment\t19\t6\t3\n議\tギ\t\tdeliberation|consultation|debate|consideration\t20\t4\t3\n譲\tジョウ\tゆず.る\tdefer|turnover|transfer|convey\t20\t8\t1\n護\tゴ\tまも.る\tsafeguard|protect\t20\t5\t1\n讃\tサン\tほ.める|たた.える\tpraise|title on a picture\t22\t9\t\n讐\tシュウ\tあだ|むく.いる|あ.たる\tenemy|revenge\t23\t\t\n讓\tジョウ\tゆず.る\tallow|permit|yield|concede\t24\t10\t\n谷\tコク\tたに|きわ.まる\tvalley\t7\t2\t2\n豆\tトウ|ズ\tまめ|まめ-\tbeans|pea|midget\t7\t3\t1\n豊\tホウ|ブ\tゆた.か|とよ\tbountiful|excellent|rich\t13\t5\t2\n豚\tトン\tぶた\tpork|pig\t11\t8\t1\n象\tショウ|ゾウ\tかたど.る\telephant|pattern after|imitate|image|shape\t12\t4\t2\n豪\tゴウ\tえら.い\toverpowering|great|powerful|excelling|Australia\t14\t8\t1\n豹\tヒョウ|ホウ\t\tleopard|panther\t10\t9\t\n貂\tチョウ\tてん\tmarten|sable\t12\t\t\n貌\tボウ|バク\tかたち|かたどる\tform|appearance|countenance\t14\t8\t\n貝\tバイ\tかい\tshellfish\t7\t1\t2\n貞\tテイ|ジョウ\tただし.い|さだ\tupright|chastity|constancy|righteousness\t9\t8\t1\n負\tフ\tま.ける|ま.かす|お.う\tdefeat|negative|-|minus|bear\t9\t3\t3\n財\tザイ|サイ|ゾク\tたから\tproperty|money|wealth|assets\t10\t5\t3\n貢\tコウ|ク\tみつ.ぐ\ttribute|support|finance\t10\t8\t1\n貧\tヒン|ビン\tまず.しい\tpoverty|poor\t11\t5\t3\n貨\tカ\tたから\tfreight|goods|property\t11\t4\t2\n販\tハン\t\tmarketing|sell|trade\t11\t8\t2\n貪\tタン|ドン|トン\tむさぼ.る\tcovet|indulge in\t11\t8\t\n貫\tカン\tつらぬ.く|ぬ.く|ぬき\tpierce|8 1/3lbs|penetrate|brace\t11\t8\t1\n責\tセキ\tせ.める\tblame|condemn|censure\t11\t5\t3\n貯\tチョ\tた.める|たくわ.える\tsavings|store|lay in|keep|wear mustache\t12\t4\t2\n貰\tセイ|シャ\tもら.う\tget|have|obtain\t12\t9\t\n貴\tキ\tたっと.い|とうと.い|たっと.ぶ|とうと.ぶ\tprecious|value|prize|esteem|honor\t12\t6\t1\n買\tバイ\tか.う\tbuy\t12\t2\t4\n貸\tタイ\tか.す|か.し-|かし-\tlend\t12\t5\t4\n費\tヒ\tつい.やす|つい.える\texpense|cost|spend|consume|waste\t12\t4\t3\n貼\tテン|チョウ\tは.る|つ.く\tstick|paste|apply\t12\t8\t\n貿\tボウ\t\ttrade|exchange\t12\t5\t2\n賀\tガ\t\tcongratulations|joy\t12\t5\t1\n賂\tロ\tまいな.い|まいな.う\tbribe\t13\t8\t\n賃\tチン\t\tfare|fee|hire|rent|wages\t13\t6\t1\n賄\tワイ\tまかな.う\tbribe|board|supply|finance\t13\t8\t1\n資\tシ\t\tassets|resources|capital|funds|data\t13\t5\t3\n賊\tゾク\t\tburglar|rebel|traitor|robber\t13\t8\t1\n賑\tシン\tにぎ.わい|にぎ.やか|にぎ.わす|にぎ.わう\tflourish|be bustling|prosperity\t14\t9\t\n賓\tヒン\t\tV.I.P.|guest\t15\t8\t1\n賛\tサン\tたす.ける|たた.える\tapprove|praise|title or inscription on picture|assist|agree with\t15\t5\t3\n賜\tシ\tたまわ.る|たま.う|たも.う\tgrant|gift|boon|results\t15\t8\t1\n賞\tショウ\tほ.める\tprize|reward|praise\t15\t4\t2\n賠\tバイ\t\tcompensation|indemnify\t15\t8\t1\n賢\tケン\tかしこ.い\tintelligent|wise|wisdom|cleverness\t16\t8\t2\n賣\tバイ\tう.る|う.れる\tsell|betray|show off\t15\t10\t\n賦\tフ|ブ\t\tlevy|ode|prose|poem|tribute\t15\t8\t1\n質\tシツ|シチ|チ\tたち|ただ.す|もと|わりふ\tsubstance|quality|matter|temperament\t15\t5\t4\n賭\tト\tか.ける|かけ\tgamble|wager|bet\t16\t8\t\n賴\tライ\tたのむ|たよる|たより\trely|depend on|accuse falsely\t16\t10\t\n購\tコウ\t\tsubscription|buy\t17\t8\t1\n贄\tシ\tにえ\toffering|sacrifice\t18\t\t\n贅\tセイ\tいぼ\tluxury\t18\t\t\n贈\tゾウ|ソウ\tおく.る\tpresents|send|give to|award to|confer on\t18\t8\t2\n赤\tセキ|シャク\tあか|あか-|あか.い|あか.らむ|あか.らめる\tred\t7\t1\t4\n赦\tシャ\t\tpardon|forgiveness\t11\t8\t1\n赫\tカク\tあかい|あか|かがや.く\tsuddenly|brighten|illuminate|light up\t14\t\t\n走\tソウ\tはし.る\trun\t7\t2\t4\n赳\tキュウ\t\tstrong and brave\t10\t9\t1\n赴\tフ\tおもむ.く\tproceed|get|become|tend\t9\t8\t1\n起\tキ\tお.きる|お.こる|お.こす|おこ.す|た.つ\trouse|wake up|get up\t10\t3\t4\n超\tチョウ\tこ.える|こ.す\ttranscend|super-|ultra-\t12\t8\t2\n越\tエツ|オツ\tこ.す|-こ.す|-ご.し|こ.える|-ご.え\tsurpass|cross over|move to|exceed|Vietnam\t12\t8\t3\n趙\tチョウ|ジョウ|キョウ\t\tnimble|late-going\t14\t\t\n趣\tシュ\tおもむき|おもむ.く\tpurport|gist|elegance|interest|proceed to\t15\t8\t1\n足\tソク\tあし|た.りる|た.る|た.す\tleg|foot|be sufficient|counter for pairs of footwear\t7\t1\t4\n跋\tハツ|バツ\tおくがき|ふ.む\tepilogue|postscript\t12\t\t\n距\tキョ\tへだ.たる|けづめ\tlong-distance|spur|fetlock\t12\t8\t1\n跡\tセキ\tあと\ttracks|mark|print|impression\t13\t8\t2\n跨\tコ|カ\tまた.がる|またが.る|また.ぐ\tbe|sit or stand astride|extend over|straddle\t13\t9\t\n路\tロ|ル\t-じ|みち\tpath|route|road|distance\t13\t3\t3\n跳\tチョウ\tは.ねる|と.ぶ|-と.び\thop|leap up|spring|jerk|prance\t13\t8\t1\n践\tセン\tふ.む\ttread|step on|trample|practice|carry through\t13\t8\t1\n踊\tヨウ\tおど.る\tjump|dance|leap|skip\t14\t8\t2\n踏\tトウ\tふ.む|ふ.まえる\tstep|trample|carry through|appraise|evade payment\t15\t8\t1\n踪\tソウ|ショウ\tあと\tremains|clue|footprint\t15\t8\t\n蹄\tテイ\tひづめ\thoof\t16\t9\t\n蹟\tセキ|シャク\tあと\tremains|traces|footprint\t18\t9\t\n蹴\tシュク|シュウ\tけ.る\tkick\t19\t8\t\n躇\tチョ|チャク\tためら.う\thesitate\t19\t\t\n躊\tチュウ|チュ|シュウ|ジュ\tためら.う\thesitate\t21\t\t\n躍\tヤク\tおど.る\tleap|dance|skip\t21\t8\t1\n身\tシン\tみ\tsomebody|person|one's station in life\t7\t3\t3\n車\tシャ\tくるま\tcar\t7\t1\t5\n軌\tキ\t\trut|wheel|track|model|way of doing\t9\t8\t1\n軍\tグン\tいくさ\tarmy|force|troops|war|battle\t9\t4\t2\n軒\tケン\tのき\tflats|counter for houses|eaves\t10\t8\t2\n軟\tナン\tやわ.らか|やわ.らかい\tsoft\t11\t8\t2\n転\tテン\tころ.がる|ころ.げる|ころ.がす|ころ.ぶ|まろ.ぶ|うたた|うつ.る|くる.めく\trevolve|turn around|change\t11\t3\t4\n軸\tジク\t\taxis|pivot|stem|stalk|counter for book scrolls\t12\t8\t1\n軽\tケイ|キョウ|キン\tかる.い|かろ.やか|かろ.んじる\tlightly|trifling|unimportant\t12\t3\t2\n較\tカク|コウ\tくら.べる\tcontrast|compare\t13\t8\t1\n載\tサイ\tの.せる|の.る\tride|board|get on|place|spread\t13\t8\t1\n輔\tホ|フ\tたす.ける\thelp\t14\t9\t1\n輝\tキ\tかがや.く\tradiance|shine|sparkle|gleam|twinkle\t15\t8\t1\n輩\tハイ\t-ばら|やから|やかい|ともがら\tcomrade|fellow|people|companions\t15\t8\t1\n輪\tリン\tわ\twheel|ring|circle|link|loop\t15\t4\t2\n輯\tシュウ\tあつ.める|やわ.らぐ\tgather|collect|compile\t16\t9\t\n輸\tユ|シュ\t\ttransport|send|be inferior\t16\t5\t2\n輿\tヨ\tかご|こし\tpalanquin|bier|public opinion|the earth\t17\t9\t\n轄\tカツ\tくさび\tcontrol|wedge\t17\t8\t1\n轉\tテン\tころ.がる|ころ.げる|ころ.がす|ころ.ぶ|まろ.ぶ|うたた|うつ.る\tshift|move|turn\t18\t10\t\n轟\tゴウ|コウ\tとどろ.かす|とどろ.く\troar|thunder|boom resound\t21\t9\t\n辛\tシン\tから.い|つら.い|-づら.い|かのと\tspicy|bitter|hot|acrid\t7\t8\t2\n辞\tジ\tや.める|いな.む\tresign|word|term|expression\t13\t4\t3\n辣\tラツ\tから.い\tpungent|spicy|harsh|cruel|severe\t14\t8\t\n辰\tシン|ジン\tたつ\tsign of the dragon|7-9AM|fifth sign of Chinese zodiac|shin dragon radical (no. 161)\t7\t9\t1\n辱\tジョク\tはずかし.める\tembarrass|humiliate|shame\t10\t8\t1\n農\tノウ\t\tagriculture|farmers\t13\t3\t2\n辺\tヘン\tあた.り|ほと.り|-べ\tenvirons|boundary|border|vicinity\t4\t4\t2\n辻\t\tつじ\tcrossing|crossroad|street corners|(kokuji)\t6\t9\t\n込\t\t-こ.む|こ.む|こ.み|-こ.み|こ.める\tcrowded|mixture|in bulk|included|(kokuji)\t4\t8\t3\n辿\tテン\tたど.る|たどり\tfollow (road)|pursue\t7\t9\t\n迂\tウ\t\troundabout way\t7\t9\t\n迄\tキツ\tまで|およ.ぶ\tuntil|up to|as far as|to the extent\t7\t9\t\n迅\tジン\t\tswift|fast\t5\t8\t1\n迎\tゲイ\tむか.える\twelcome|meet|greet\t6\t8\t3\n近\tキン|コン\tちか.い\tnear|early|akin|tantamount\t6\t2\t4\n返\tヘン\tかえ.す|-かえ.す|かえ.る|-かえ.る\treturn|answer|fade|repay\t6\t3\t3\n迦\tカ|ケ\t\t(used phonetically)\t9\t9\t\n迪\tテキ\tみち|みちび.く|すす.む|いた.る\tedify|way|path\t7\t9\t1\n迫\tハク\tせま.る\turge|force|imminent|spur on\t7\t8\t1\n迭\tテツ\t\ttransfer|alternation\t7\t8\t1\n述\tジュツ\tの.べる\tmention|state|speak|relate\t7\t5\t2\n迷\tメイ\tまよ.う\tastray|be perplexed|in doubt|lost|err\t8\t5\t3\n追\tツイ\tお.う\tchase|drive away|follow|pursue|meanwhile\t8\t3\t3\n退\tタイ\tしりぞ.く|しりぞ.ける|ひ.く|の.く|の.ける|ど.く\tretreat|withdraw|retire|resign|repel\t8\t5\t3\n送\tソウ\tおく.る\tescort|send\t8\t3\t4\n逃\tトウ\tに.げる|に.がす|のが.す|のが.れる\tescape|flee|shirk|evade|set free\t8\t8\t3\n逆\tギャク|ゲキ\tさか|さか.さ|さか.らう\tinverted|reverse|opposite|wicked\t8\t5\t2\n透\tトウ\tす.く|す.かす|す.ける|とう.る|とう.す\ttransparent|permeate|filter|penetrate\t9\t8\t1\n逐\tチク\t\tpursue|drive away|chase|accomplish|attain\t9\t8\t1\n逓\tテイ\tかわ.る|たがいに\trelay|in turn|sending\t9\t8\t1\n途\tト\tみち\troute|way|road\t9\t8\t3\n逗\tトウ|ズ\tとど.まる\tstop\t11\t9\t\n這\tシャ|ゲン\tは.う|は.い|むか.える|この\tcrawl|creep|grovel|trail (vines)\t11\t9\t\n通\tツウ|ツ\tとお.る|とお.り|-とお.り|-どお.り|とお.す|とお.し|-どお.し|かよ.う\ttraffic|pass through|avenue|commute|counter for letters\t9\t2\t4\n逝\tセイ\tゆ.く|い.く\tdeparted|die\t9\t8\t1\n逞\tテイ\tたくま.しい\tsturdy|brawny|bold\t9\t9\t\n速\tソク\tはや.い|はや-|はや.める|すみ.やか\tquick|fast\t9\t3\t3\n造\tゾウ\tつく.る|つく.り|-づく.り\tcreate|make|structure|physique\t9\t5\t2\n逢\tホウ\tあ.う|むか.える\tmeeting|tryst|date|rendezvous\t11\t9\t\n連\tレン\tつら.なる|つら.ねる|つ.れる|-づ.れ\ttake along|lead|join|connect|party\t9\t4\t3\n逮\tタイ\t\tapprehend|chase\t10\t8\t1\n週\tシュウ\t\tweek\t10\t2\t4\n進\tシン\tすす.む|すす.める\tadvance|proceed|progress|promote\t10\t3\t3\n逸\tイツ\tそ.れる|そ.らす|はぐ.れる\tdeviate|idleness|leisure|miss the mark|evade\t10\t8\t1\n遁\tトン|シュン\tのが.れる\tflee|escape|shirk|evade|set free\t13\t9\t\n遂\tスイ\tと.げる|つい.に\tconsummate|accomplish|attain|commit (suicide)\t11\t8\t1\n遅\tチ\tおく.れる|おく.らす|おそ.い\tslow|late|back|later\t11\t8\t3\n遇\tグウ\tあ.う\tmeet|encounter|interview|treat|entertain\t11\t8\t1\n遊\tユウ|ユ\tあそ.ぶ|あそ.ばす\tplay\t11\t3\t3\n運\tウン\tはこ.ぶ\tcarry|luck|destiny|fate|lot\t11\t3\t4\n遍\tヘン\tあまね.く\teverywhere|times|widely|generally\t11\t8\t1\n過\tカ\tす.ぎる|す.ごす|あやま.ち|あやま.つ|よぎ.る|よ.ぎる\toverdo|exceed|go beyond|error\t11\t5\t3\n道\tドウ|トウ\tみち|いう\troad-way|street|district|journey|course\t11\t2\t4\n達\tタツ|ダ\t-たち\taccomplished|reach|arrive|attain\t11\t4\t3\n違\tイ\tちが.う|ちが.い|ちが.える|-ちが.える|たが.う|たが.える\tdifference|differ\t12\t8\t3\n遙\tヨウ\tはる.か\tfar off|distant|long ago\t12\t9\t\n遜\tソン\tしたが.う|へりくだ.る|ゆず.る\thumble|modest\t14\t8\t\n遠\tエン|オン\tとお.い\tdistant|far\t12\t2\t3\n遡\tソ|サク\tさかのぼ.る\tgo upstream|retrace the past\t14\t8\t\n遣\tケン\tつか.う|-つか.い|-づか.い|つか.わす|や.る\tdispatch|despatch|send|give|donate\t12\t8\t1\n遥\tヨウ\tはる.か\tfar off|distant|long ago\t11\t9\t1\n適\tテキ\tかな.う\tsuitable|occasional|rare|qualified|capable\t13\t5\t3\n遭\tソウ\tあ.う|あ.わせる\tencounter|meet|party|association|interview\t13\t8\t1\n遮\tシャ\tさえぎ.る\tintercept|interrupt|obstruct\t13\t8\t1\n遵\tジュン\t\tabide by|follow|obey|learn\t14\t8\t1\n遷\tセン\tうつ.る|うつ.す|みやこがえ\ttransition|move|change\t14\t8\t1\n選\tセン\tえら.ぶ|え.る|よ.る\telect|select|choose|prefer\t14\t4\t3\n遺\tイ|ユイ\tのこ.す\tbequeath|leave behind|reserve\t14\t6\t1\n遼\tリョウ\t\tdistant\t14\t9\t1\n避\tヒ\tさ.ける|よ.ける\tevade|avoid|avert|ward off|shirk\t15\t8\t1\n還\tカン\tかえ.る\tsend back|return\t15\t8\t1\n邑\tユウ\tむら\tvillage|rural community|right village radical (no. 163)\t6\t9\t1\n那\tナ|ダ\tなに|なんぞ|いかん\twhat?\t6\t8\t1\n邦\tホウ\tくに\thome country|country|Japan\t6\t8\t1\n邪\tジャ\tよこし.ま\twicked|injustice|wrong\t8\t8\t1\n邸\tテイ\tやしき\tresidence|mansion\t7\t8\t1\n郁\tイク\t\tcultural progress|perfume\t8\t9\t1\n郊\tコウ\t\toutskirts|suburbs|rural area\t8\t8\t2\n郎\tロウ|リョウ\tおとこ\tson|counter for sons\t8\t8\t1\n郞\tロウ\tおとこ\tgentleman\t10\t10\t\n郡\tグン\tこおり\tcounty|district\t9\t4\t1\n部\tブ\t-べ\tsection|bureau|dept|class|copy\t10\t3\t3\n郭\tカク\tくるわ\tenclosure|quarters|fortification|red-light district\t10\t8\t1\n郵\tユウ\t\tmail|stagecoach stop\t10\t6\t2\n郷\tキョウ|ゴウ\tさと\thome town|village|native place|district\t10\t6\t1\n都\tト|ツ\tみやこ\tmetropolis|capital|all|everything\t10\t3\t3\n鄭\tテイ|ジョウ\t\tan ancient Chinese province\t14\t9\t\n酉\tユウ\tとり\twest|bird|sign of the bird|5-7PM|tenth sign of Chinese zodiac\t7\t9\t1\n酌\tシャク\tく.む\tbar-tending|serving sake|the host|draw (water)|ladle\t10\t8\t1\n配\tハイ\tくば.る\tdistribute|spouse|exile|rationing\t10\t3\t3\n酎\tチュウ|チュ\tかも.す\tsake\t10\t8\t\n酒\tシュ\tさけ|さか-\tsake|alcohol\t10\t3\t3\n酔\tスイ\tよ.う|よ.い|よ\tdrunk|feel sick|poisoned|elated|spellbound\t11\t8\t1\n酢\tサク\tす\tvinegar|sour|acid|tart\t12\t8\t1\n酪\tラク\t\tdairy products|whey|broth|fruit juice\t13\t8\t1\n酬\tシュウ|シュ|トウ\tむく.いる\trepay|reward|retribution\t13\t8\t1\n酵\tコウ\t\tfermentation\t14\t8\t1\n酷\tコク\tひど.い\tcruel|severe|atrocious|unjust\t14\t8\t1\n酸\tサン\tす.い\tacid|bitterness|sour|tart\t14\t5\t1\n醇\tジュン|シュン\tもっぱら|こい|あつい\tpure sake|purity|affection\t15\t9\t\n醉\tスイ\tよ.う|よ.い\tget drunk|feel sick|poisoned|elated|spellbound\t15\t10\t\n醍\tダイ|タイ|テイ\t\twhey|good Buddhist teaching\t16\t9\t\n醐\tゴ|コ\t\tboiled butter\t16\t9\t\n醒\tセイ\tさ.ます|さ.める\tawake|be disillusioned|sober up\t16\t8\t\n醜\tシュウ\tみにく.い|しこ\tugly|unclean|shame|bad looking\t17\t8\t1\n醤\tショウ\tひしお\ta kind of miso\t17\t\t\n醬\tショウ\tひしお\tany jam-like or paste-like food\t18\t9\t\n醸\tジョウ\tかも.す\tbrew|cause\t20\t8\t1\n釀\tジョウ\tかも.す\tbrew|cause\t24\t10\t\n采\tサイ\tと.る|いろどり\tdice|form|appearance|take|gather\t8\t8\t1\n釈\tシャク|セキ\tとく|す.てる|ゆる.す\texplanation\t11\t8\t1\n釉\tユウ\tうわぐすり\tglaze|enamel\t12\t9\t\n里\tリ\tさと\tri|village|parent's home|league\t7\t2\t\n重\tジュウ|チョウ\tえ|おも.い|おも.り|おも.なう|かさ.ねる|かさ.なる|おも\theavy|important|esteem|respect|heap up\t9\t3\t4\n野\tヤ|ショ\tの|の-\tplains|field|rustic|civilian life\t11\t2\t4\n量\tリョウ\tはか.る\tquantity|measure|weight|amount|consider\t12\t4\t2\n金\tキン|コン|ゴン\tかね|かな-|-がね\tgold\t8\t1\t5\n釘\tテイ|チョウ\tくぎ\tnail|tack|peg\t10\t9\t\n釜\tフ\tかま\tkettle|cauldron|iron pot\t10\t8\t\n針\tシン\tはり\tneedle|pin|staple|stinger\t10\t6\t2\n釣\tチョウ\tつ.る|つ.り|つ.り-\tangling|fish|catch|allure|ensnare\t11\t8\t1\n釧\tセン\tくしろ|うでわ\tbracelet\t11\t9\t\n鈍\tドン\tにぶ.い|にぶ.る|にぶ-|なま.る|なまく.ら\tdull|slow|foolish|blunt\t12\t8\t2\n鈴\tレイ|リン\tすず\tsmall bell|buzzer\t13\t8\t1\n鉄\tテツ\tくろがね\tiron\t13\t3\t2\n鉗\tケン|カン\tつぐ.む|くびかせ\tshut up\t13\t\t\n鉛\tエン\tなまり\tlead\t13\t8\t1\n鉢\tハチ|ハツ\t\tbowl|rice tub|pot|crown\t13\t8\t1\n鉱\tコウ\tあらがね\tmineral|ore\t13\t5\t2\n銀\tギン\tしろがね\tsilver\t14\t3\t4\n銃\tジュウ\tつつ\tgun|arms\t14\t8\t1\n銅\tドウ\tあかがね\tcopper\t14\t5\t2\n銑\tセン\t\tpig iron\t14\t9\t1\n銘\tメイ\t\tinscription|signature (of artisan)\t14\t8\t1\n銭\tセン|ゼン\tぜに|すき\tcoin|.01 yen|money\t14\t5\t1\n鋒\tホウ\tきっさき|とかり|ほこさき\tdagger|sword's point|festival car|float\t15\t9\t\n鋭\tエイ\tするど.い\tpointed|sharpness|edge|weapon|sharp\t15\t8\t2\n鋳\tチュウ|イ|シュ|シュウ\tい.る\tcasting|mint\t15\t8\t1\n鋸\tキョ|コ\tのこ|のこぎり\tsaw (cuts wood)\t16\t9\t\n鋼\tコウ\tはがね\tsteel\t16\t6\t1\n錄\tロク|リョ\tしるす\tcopy|write down|record\t16\t10\t\n錆\tショウ|セイ\tさび|くわ.しい\trust|tarnish\t16\t9\t\n錐\tスイ\tきり\tauger|drill|awl|pyramid|cone\t16\t9\t\n錘\tスイ\tつむ|おもり\tweight|plumb bob|sinker|spindle\t16\t9\t1\n錠\tジョウ\t\tlock|fetters|shackles\t16\t8\t1\n錦\tキン\tにしき\tbrocade|fine dress|honors\t16\t8\t1\n錫\tセキ|シャク\tすず|たま.う\tcopper|tin\t16\t9\t\n錬\tレン\tね.る\ttempering|refine|drill|train|polish\t16\t8\t1\n錮\tコ\tふさ.ぐ\tconfinement|to tie\t16\t8\t\n錯\tサク|シャク\t\tconfused|mix|be in disorder\t16\t8\t1\n録\tロク\tしる.す|と.る\trecord\t16\t4\t2\n鍊\tレン\tねる\tsmelt metals|forge|refine\t17\t10\t\n鍋\tカ\tなべ\tpot|pan|kettle\t17\t8\t\n鍛\tタン\tきた.える\tforge|discipline|train\t17\t8\t1\n鍬\tショウ|シュウ\tくわ|すき\thoe with long blade at acute angle\t17\t9\t\n鍵\tケン\tかぎ\tkey\t17\t8\t\n鍾\tショウ|シュ\tあつ.める|さかずき|かね\tspindle|gather|collect\t17\t\t\n鎌\tレン|ケン\tかま\tsickle|scythe|trick\t18\t8\t1\n鎖\tサ\tくさり|とざ.す\tchain|irons|connection\t18\t8\t1\n鎧\tカイ|ガイ\tよろ.う|よろい\tput on armor|arm oneself\t18\t9\t\n鎭\tチン\tしず.める|しず.まる|おさえ\tancient peace-preservation centers\t18\t10\t\n鎮\tチン\tしず.める|しず.まる|おさえ\ttranquilize|ancient peace-preservation centers\t18\t8\t1\n鏑\tテキ\tかぶら|かぶらや|やじり\tarrowhead\t19\t\t\n鏡\tキョウ|ケイ\tかがみ\tmirror|speculum|barrel-head|round rice-cake offering\t19\t4\t1\n鐘\tショウ\tかね\tbell|gong|chimes\t20\t8\t1\n鑄\tチュウ|シュ|シュウ\tい.る\tcast|mint\t22\t10\t\n鑑\tカン\tかんが.みる|かがみ\tspecimen|take warning from|learn from\t23\t8\t1\n長\tチョウ\tなが.い|おさ\tlong|leader|superior|senior\t8\t2\t5\n門\tモン\tかど|と\tgate|counter for cannons\t8\t2\t2\n閃\tセン\tひらめ.く|ひらめ.き|うかが.う\tflash|brandish\t10\t9\t\n閉\tヘイ\tと.じる|と.ざす|し.める|し.まる|た.てる\tclosed|shut\t11\t6\t3\n開\tカイ\tひら.く|ひら.き|-びら.き|ひら.ける|あ.く|あ.ける\topen|unfold|unseal\t12\t3\t4\n閏\tジュン\tうるう\tintercalation|illegitimate throne\t12\t9\t\n閑\tカン\t\tleisure\t12\t8\t1\n間\tカン|ケン\tあいだ|ま|あい\tinterval|space\t12\t2\t5\n閔\tビン|ミン\tあわ.れむ|うれ.える\tgrieve|be sad|pity\t12\t\t\n関\tカン\tせき|-ぜき|かか.わる|からくり|かんぬき\tconnection|barrier|gateway|involve|concerning\t14\t4\t3\n閣\tカク\t\ttower|tall building|palace\t14\t6\t1\n閤\tコウ\tくぐりど\tsmall side gate\t14\t9\t\n閥\tバツ\t\tclique|lineage|pedigree|faction|clan\t14\t8\t1\n閲\tエツ\tけみ.する\treview|inspection|revision\t15\t8\t1\n闇\tアン|オン\tやみ|くら.い\tget dark|gloom|disorder\t17\t8\t\n闘\tトウ\tたたか.う|あらそ.う\tfight|war\t18\t8\t1\n阜\tフ|フウ\t\thill|mound|left village radical (no. 170)\t8\t4\t\n阪\tハン\tさか\theights|slope\t7\t4\t3\n防\tボウ\tふせ.ぐ\tward off|defend|protect|resist\t7\t5\t2\n阻\tソ\tはば.む\tthwart|separate from|prevent|obstruct|deter\t8\t8\t1\n阿\tア|オ\tおもね.る|くま\tAfrica|flatter|fawn upon|corner|nook\t8\t9\t1\n陀\tタ|ダ|イ|チ|ジ\tけわ.しい|ななめ\tsteep\t8\t9\t\n附\tフ\tつ.ける|つ.く\taffixed|attach|refer to|append\t8\t8\t1\n降\tコウ|ゴ\tお.りる|お.ろす|ふ.る|ふ.り|くだ.る|くだ.す\tdescend|precipitate|fall|surrender\t10\t6\t3\n限\tゲン\tかぎ.る|かぎ.り|-かぎ.り\tlimit|restrict|to best of ability\t9\t5\t3\n陛\tヘイ\t\thighness|steps (of throne)\t10\t6\t1\n院\tイン\t\tInst.|institution|temple|mansion|school\t10\t3\t4\n陣\tジン\t\tcamp|battle array|ranks|position|sudden\t10\t8\t1\n除\tジョ|ジ\tのぞ.く|-よ.け\texclude|division (x/3)|remove|abolish|cancel\t10\t6\t3\n陥\tカン\tおちい.る|おとしい.れる\tcollapse|fall into|cave in|fall (castle)|slide into\t10\t8\t1\n陪\tバイ\t\tobeisance|follow|accompany|attend on\t11\t8\t1\n陰\tイン\tかげ|かげ.る\tshade|yin|negative|sex organs|secret\t11\t8\t1\n陳\tチン\tひ.ねる\texhibit|state|relate|explain\t11\t8\t1\n陵\tリョウ\tみささぎ\tmausoleum|imperial tomb|mound|hill\t11\t8\t1\n陶\tトウ\tすえ\tpottery|porcelain\t11\t8\t1\n陷\tカン\tおちい.る|おとしい.れる\tfall into|cave in|fall (castle)|slide into\t11\t10\t\n陸\tリク|ロク\tおか\tland|six\t11\t4\t2\n険\tケン\tけわ.しい\tprecipitous|inaccessible place|impregnable position|steep place|sharp eyes\t11\t5\t3\n陽\tヨウ\tひ\tsunshine|yang principle|positive|male|heaven\t12\t3\t3\n隅\tグウ\tすみ\tcorner|nook\t12\t8\t2\n隆\tリュウ\t\thump|high|noble|prosperity\t11\t8\t1\n隈\tワイ|エ\tくま|すみ\tcorner|nook|recess\t12\t9\t\n隊\tタイ\t\tregiment|party|company|squad\t12\t4\t1\n階\tカイ\tきざはし\tstorey|stair|counter for storeys of a building\t12\t3\t2\n随\tズイ\tまにま.に|したが.う\tfollow|though|notwithstanding|while|during\t12\t8\t1\n隔\tカク\tへだ.てる|へだ.たる\tisolate|alternate|distance|separate|gulf\t13\t8\t1\n隕\tイン|エン|ウン\tおち.る\tfall\t13\t\t\n隙\tゲキ|キャク|ケキ\tすき|す.く|す.かす|ひま\tcrevice|fissure|discord|opportunity|leisure\t13\t8\t\n際\tサイ\tきわ|-ぎわ\toccasion|side|edge|verge|dangerous\t14\t5\t3\n障\tショウ\tさわ.る\thinder|hurt|harm\t14\t6\t1\n隠\tイン|オン\tかく.す|かく.し|かく.れる|かか.す|よ.る\tconceal|hide|cover\t14\t8\t1\n隣\tリン\tとな.る|となり\tneighboring\t16\t8\t1\n險\tケン\tけわ.しい\tinaccessible place|impregnable position|steep place|sharp eyes\t16\t10\t\n隷\tレイ\tしたが.う|しもべ\tslave|servant|prisoner|criminal|follower\t16\t8\t1\n隻\tセキ\t\tvessels|counter for ships|fish|birds|arrows\t10\t8\t2\n隼\tシュン|ジュン\tはやぶさ\tfalcon\t10\t9\t1\n雀\tジャク|ジャン|サク|シャク\tすずめ\tsparrow\t11\t9\t\n雁\tガン\tかり|かりがね\twild goose\t12\t9\t\n雄\tユウ\tお-|おす|おん\tmasculine|male|hero|leader|superiority\t12\t8\t1\n雅\tガ\tみや.び\tgracious|elegant|graceful|refined\t13\t8\t1\n集\tシュウ\tあつ.まる|あつ.める|つど.う\tgather|meet|congregate|swarm|flock\t12\t3\t4\n雇\tコ\tやと.う\temploy|hire\t12\t8\t2\n雌\tシ\tめ-|めす|めん\tfeminine|female\t14\t8\t1\n雑\tザツ|ゾウ\tまじ.える|まじ.る\tmiscellaneous\t14\t5\t3\n雛\tスウ|ス|ジュ\tひな|ひよこ\tchick|squab|duckling|doll\t18\t9\t1\n雜\tザツ|ゾウ\tまじ.える|まじ.る\tmixed|blended|mix|mingle\t18\t10\t\n離\tリ\tはな.れる|はな.す\tdetach|separation|disjoin|digress\t19\t8\t1\n難\tナン\tかた.い|-がた.い|むずか.しい|むづか.しい|むつか.しい|-にく.い\tdifficult|impossible|trouble|accident|defect\t18\t6\t3\n雨\tウ\tあめ|あま-|-さめ\train\t8\t1\t5\n雪\tセツ\tゆき\tsnow\t11\t2\t3\n雫\tダ\tしずく\tdrop|trickle|dripping|(kokuji)\t11\t9\t\n雰\tフン\t\tatmosphere|fog\t12\t8\t1\n雲\tウン\tくも|-ぐも\tcloud\t12\t2\t2\n零\tレイ\tぜろ|こぼ.す|こぼ.れる\tzero|spill|overflow|nothing|cipher\t13\t8\t2\n雷\tライ\tかみなり|いかずち|いかづち\tthunder|lightning bolt\t13\t8\t1\n電\tデン\t\telectricity\t13\t2\t5\n需\tジュ\t\tdemand|request|need\t14\t8\t1\n震\tシン\tふる.う|ふる.える\tquake|shake|tremble|quiver|shiver\t15\t8\t2\n霊\tレイ|リョウ\tたま\tspirits|soul\t15\t8\t1\n霜\tソウ\tしも\tfrost\t17\t8\t1\n霞\tカ|ゲ\tかすみ|かす.む\tbe hazy|grow dim|blurred\t17\t9\t1\n霧\tム|ボウ|ブ\tきり\tfog|mist\t19\t8\t1\n露\tロ|ロウ\tつゆ\tdew|tears|expose|Russia\t21\t8\t1\n青\tセイ|ショウ\tあお|あお-|あお.い\tblue|green\t8\t1\t4\n靖\tセイ|ジョウ\tやす.んじる\tpeaceful\t13\t9\t1\n静\tセイ|ジョウ\tしず-|しず.か|しず.まる|しず.める\tquiet\t14\t4\t3\n靜\tセイ|ジョウ\tしず-|しず.か|しず.まる|しず.める\tquiet\t16\t10\t\n非\tヒ\tあら.ず\tun-|mistake|negative|injustice|non-\t8\t5\t3\n面\tメン|ベン\tおも|おもて|つら\tmask|face|features|surface\t9\t3\t3\n革\tカク\tかわ\tleather|skin|reform|become serious\t9\t6\t2\n靴\tカ\tくつ\tshoes\t13\t8\t3\n鞄\tハク|ホウ|ビョウ\tかばん\tsuitcase|bag|briefcase\t14\t9\t\n鞍\tアン\tくら\tsaddle\t15\t9\t\n鞘\tショウ|ソウ\tさや\tsheath|case|margin|difference|shells (of beans)\t16\t9\t\n鞠\tキク|キュウ\tまり\tball\t17\t9\t1\n鞭\tベン|ヘン\tむち|むちうつ\twhip|rod|counter for whippings\t18\t9\t\n韓\tカン\tから|いげた\tKorea\t18\t8\t\n音\tオン|イン|-ノン\tおと|ね\tsound|noise\t9\t1\t4\n韻\tイン\t\trhyme|elegance|tone\t19\t8\t1\n響\tキョウ\tひび.く\techo|sound|resound|ring|vibrate\t20\t8\t1\n頁\tケツ\tぺえじ|おおがい|かしら\tpage|leaf\t9\t9\t\n頂\tチョウ\tいただ.く|いただき\tplace on the head|receive|top of head|top|summit\t11\t6\t3\n頃\tケイ|キョウ\tころ|ごろ|しばら.く\ttime|about|toward\t11\t8\t\n項\tコウ\tうなじ\tparagraph|nape of neck|clause|item|term (expression)\t12\t8\t1\n順\tジュン\t\tobey|order|turn|right|docility\t12\t4\t2\n須\tス|シュ\tすべから.く|すべし|ひげ|まつ|もち.いる|もと.める\tought|by all means|necessarily\t12\t8\t1\n頌\tショウ|ジュ|ヨウ\tかたち|たた.える|ほめ.る\teulogy\t13\t9\t1\n預\tヨ\tあず.ける|あず.かる\tdeposit|custody|leave with|entrust to\t13\t5\t2\n頑\tガン\tかたく\tstubborn|foolish|firmly\t13\t8\t1\n頒\tハン\tわ.かつ|わ.ける\tdistribute|disseminate|partition|understand\t13\t8\t1\n頓\tトン|トツ\tにわか.に|とん.と|つまず.く|とみ.に|ぬかずく\tsuddenly|immediately|in a hurry|arrange|stay in place\t13\t8\t\n頗\tハ\tすこぶ.る|かたよ.る\tprejudiced|exceedingly\t14\t9\t\n領\tリョウ\tえり\tjurisdiction|dominion|territory|fief|reign\t14\t5\t2\n頬\tキョウ\tほお|ほほ\tcheeks|jaw\t15\t\t\n頭\tトウ|ズ|ト\tあたま|かしら|-がしら|かぶり\thead|counter for large animals\t16\t2\t3\n頰\tキョウ\tほお|ほほ\tcheeks|jaw\t16\t8\t\n頸\tケイ\tくび\tneck|head\t16\t\t\n頻\tヒン\tしき.りに\trepeatedly|recur\t17\t8\t1\n頼\tライ\tたの.む|たの.もしい|たよ.る\ttrust|request\t16\t8\t3\n題\tダイ\t\ttopic|subject\t18\t3\t4\n額\tガク\tひたい\tforehead|tablet|plaque|framed picture|sum\t18\t5\t2\n顎\tガク\tあご|あぎと\tjaw|chin|gill\t18\t8\t\n顔\tガン\tかお\tface|expression\t18\t2\t3\n顕\tケン\tあきらか|あらわ.れる\tappear|existing\t18\t8\t1\n願\tガン\tねが.う|-ねがい\tpetition|request|vow|wish|hope\t19\t4\t3\n顚\tテン\tいただ.き|たお.れる\ttop|peak|summit|upset\t19\t9\t\n類\tルイ\tたぐ.い\tsort|kind|variety|class|genus\t18\t4\t3\n顧\tコ\tかえり.みる\tlook back|review|examine oneself|turn around\t21\t8\t1\n顯\tケン\tあきらか|あらわ.れる\tmanifest|display|evident|clear\t23\t10\t\n風\tフウ|フ\tかぜ|かざ-\twind|air|style|manner\t9\t2\t4\n颯\tサツ|ソウ\tさっ.と\tsudden|quick|sound of the wind\t14\t9\t1\n飛\tヒ\tと.ぶ|と.ばす|-と.ばす\tfly|skip (pages)|scatter\t9\t4\t3\n飜\tハン|ホン\tひるがえ.す|ひるがえ.る\tflip over|upset|capsize\t21\t10\t\n食\tショク|ジキ\tく.う|く.らう|た.べる|は.む\teat|food\t9\t2\t5\n飢\tキ\tう.える\thungry|starve\t10\t8\t1\n飯\tハン\tめし\tmeal|boiled rice\t12\t4\t4\n飲\tイン|オン\tの.む|-の.み\tdrink|smoke|take\t12\t3\t4\n飴\tイ|シ\tあめ|やしな.う\trice jelly|candy\t14\t\t\n飼\tシ\tか.う\tdomesticate|raise|keep|feed\t13\t5\t1\n飽\tホウ\tあ.きる|あ.かす|あ.く\tsated|tired of|bored|satiate\t13\t8\t1\n飾\tショク\tかざ.る|かざ.り\tdecorate|ornament|adorn|embellish\t13\t8\t1\n餃\tギョウ|キョウ|コウ\t\tgyoza\t15\t\t\n餅\tヘイ|ヒョウ\tもち|もちい\tmochi rice cake\t15\t8\t\n養\tヨウ|リョウ\tやしな.う\tfoster|bring up|rear|develop|nurture\t15\t4\t1\n餌\tジ|ニ\tえ|えば|えさ|もち\tfood|bait|prey|tempting profit\t15\t8\t\n餐\tサン|ソン\tの.む|くら.う\teat|drink|swallow\t16\t\t\n餓\tガ\tう.える\tstarve|hungry|thirst\t15\t8\t1\n館\tカン\tやかた|たて\tbuilding|mansion|large building|palace\t16\t3\t4\n饗\tキョウ\tう.ける|もてな.す\tbanquet\t21\t9\t\n首\tシュ\tくび\tneck|counter for songs and poems\t9\t2\t3\n香\tコウ|キョウ\tか|かお.り|かお.る\tincense|smell|perfume\t9\t4\t2\n馨\tケイ|キョウ\tかお.る|かおり\tfragrant|balmy|favourable\t20\t9\t1\n馬\tバ\tうま|うま-|ま\thorse\t10\t2\t3\n馮\tヒョウ|フ|フウ\tたの.む|よ.る\tdispleasure|proper name\t12\t\t\n馳\tチ|ジ\tは.せる\trun|gallop|sail|drive (a wagon)|win (fame)\t13\t9\t\n馴\tジュン|シュン|クン\tな.れる|な.らす|したが.う\tget used to|experienced|tamed\t13\t9\t\n駄\tダ|タ\t\tburdensome|pack horse|horse load|send by horse|trivial\t14\t8\t1\n駅\tエキ\t\tstation\t14\t3\t4\n駆\tク\tか.ける|か.る\tdrive|run|gallop|advance|inspire\t14\t8\t1\n駈\tク\tか.ける|か.る\trun|gallop|advance\t15\t10\t\n駐\tチュウ\t\tstop-over|reside in|resident\t15\t8\t2\n駒\tク\tこま\tpony|horse|colt\t15\t8\t1\n駕\tカ|ガ\tかご|が.する|しのぐ|のる\tvehicle|palanquin|litter|hitch up an animal\t15\t9\t\n駿\tシュン|スン\tすぐ.れる\ta good horse|speed|a fast person\t17\t9\t1\n騎\tキ\t\tequestrian|riding on horses|counter for equestrians\t18\t8\t1\n騒\tソウ\tさわ.ぐ|うれい|さわ.がしい\tboisterous|make noise|clamor|disturb|excite\t18\t8\t1\n験\tケン|ゲン\tあかし|しるし|ため.す|ためし\tverification|effect|testing\t18\t4\t4\n騙\tヘン\tかた.る|だま.す\tdeceive\t19\t\t\n騰\tトウ\tあが.る|のぼ.る\tleaping up|jumping up|rising|advancing|going\t20\t8\t1\n騷\tソウ\tさわ.ぐ|うれい|さわが.しい\tharass|bother|annoy|disturb|agitate\t20\t10\t\n驍\tギョウ|キョウ\tたけし|つよ.い\tstrong|good horse|gallant|brave|ferocious\t22\t9\t\n驗\tケン|ゲン\tあかし|しるし|ため.す|ためし\tverification|effect|testing\t23\t10\t\n驚\tキョウ\tおどろ.く|おどろ.かす\twonder|be surprised|frightened|amazed\t22\t8\t1\n骨\tコツ\tほね\tskeleton|bone|remains|frame\t10\t6\t2\n骸\tガイ|カイ\tむくろ\tbone|body|corpse\t16\t8\t\n髄\tズイ\t\tmarrow|pith|essence\t19\t8\t1\n高\tコウ\tたか.い|たか|-だか|たか.まる|たか.める\ttall|high|expensive\t10\t2\t5\n髪\tハツ\tかみ\thair of the head\t14\t8\t3\n髭\tシ\tひげ|くちひげ\tbeard|mustache\t17\t\t\n髮\tハツ\tかみ\thair\t15\t10\t\n鬱\tウツ\tうっ.する|ふさ.ぐ|しげ.る\tgloom|depression|melancholy|luxuriant\t29\t8\t\n鬼\tキ\tおに|おに-\tghost|devil\t10\t8\t1\n魁\tカイ\tさきがけ|かしら\tcharging ahead of others\t14\t9\t1\n魂\tコン\tたましい|たま\tsoul|spirit\t14\t8\t1\n魄\tハク|タク\tたましい\tsoul|spirit\t15\t\t\n魅\tミ\t\tfascination|charm|bewitch\t15\t8\t1\n魎\tリョウ\tこだま\tspirits of trees and rocks\t18\t\t\n魏\tギ\tたか.い\thigh|large|Kingdom of Wei\t18\t\t\n魔\tマ\t\twitch|demon|evil spirit\t21\t8\t1\n魚\tギョ\tうお|さかな|-ざかな\tfish\t11\t2\t4\n魯\tロ\tおろか\tfoolish|Russia\t15\t9\t\n鮎\tデン|ネン\tあゆ|なまず\tfreshwater trout|smelt\t16\t9\t1\n鮫\tコウ\tさめ|みずち\tshark\t17\t\t\n鮮\tセン\tあざ.やか\tfresh|vivid|clear|brilliant|Korea\t17\t8\t1\n鯉\tリ\tこい\tcarp\t18\t9\t1\n鯖\tセイ|ショウ\tさば\tmackerel\t19\t\t\n鯛\tチョウ\tたい\tsea bream|red snapper\t19\t9\t1\n鯨\tゲイ\tくじら\twhale\t19\t8\t1\n鰯\t\tいわし\tsardine|(kokuji)\t21\t9\t\n鰻\tマン|バン\tうなぎ\teel\t22\t\t\n鱒\tソン|セン|ザン\tます\tsalmon trout\t23\t9\t\n鱗\tリン\tうろこ|こけ|こけら\tscales (fish)\t23\t9\t\n鳥\tチョウ\tとり\tbird|chicken\t11\t2\t4\n鳩\tキュウ|ク\tはと|あつ.める\tpigeon|dove\t13\t9\t1\n鳳\tホウ|フウ\t\tmale mythical bird\t14\t9\t1\n鳴\tメイ\tな.く|な.る|な.らす\tchirp|cry|bark|sound|ring\t14\t2\t3\n鳶\tエン\tとび|とんび\tblack kite|fireman|hook\t14\t9\t\n鴉\tア\tからす\tcrow|raven\t15\t\t\n鴨\tオウ\tかも|あひる\twild duck|easy mark\t16\t9\t\n鴻\tコウ|ゴウ\tおおとり|ひしくい|おおがり\tlarge bird|wild goose|large|great|powerful\t17\t9\t1\n鵜\tテイ|ダイ\tう\tcormorant\t18\t9\t\n鵬\tホウ\tおおとり\tphoenix\t19\t9\t1\n鵺\tコウ|ヤ\tぬえ\tfabulous night bird|chimera\t19\t\t\n鶏\tケイ\tにわとり|とり\tchicken\t19\t8\t1\n鶴\tカク\tつる\tcrane|stork\t21\t8\t1\n鷄\tケイ\tにわとり|とり\tchicken\t21\t10\t\n鷗\tオウ\tかもめ\tseagull|tern\t22\t9\t\n鷲\tシュウ|ジュ\tわし\teagle\t23\t9\t\n鷹\tヨウ|オウ\tたか\thawk\t24\t9\t1\n鷺\tロ\tさぎ\theron\t24\t9\t\n鹿\tロク\tしか|か\tdeer\t11\t4\t1\n麒\tキ\t\tChinese unicorn|genius|giraffe|bright|shining\t19\t9\t\n麓\tロク\tふもと\tfoot of a mountain\t19\t8\t\n麗\tレイ\tうるわ.しい|うら.らか\tlovely|beautiful|graceful|resplendent\t19\t8\t1\n麟\tリン\t\tChinese unicorn|genius|giraffe|bright|shining\t23\t9\t1\n麦\tバク\tむぎ\tbarley|wheat\t7\t2\t2\n麺\tメン|ベン\tむぎこ\tnoodles|wheat flour\t16\t8\t\n麻\tマ|マア\tあさ\themp|flax|numb\t11\t8\t1\n麿\t\tまろ\tI|you|(kokuji)\t18\t9\t1\n黃\tコウ|オウ\tき\tyellow|surname\t12\t10\t\n黄\tコウ|オウ\tき|こ-\tyellow\t11\t2\t2\n黎\tレイ|リ\tくろ.い\tdark|black|many\t15\t9\t1\n黑\tコク\tくろい|くろ\tblack|dark|evil|sinister\t12\t10\t\n黒\tコク\tくろ|くろ.ずむ|くろ.い\tblack\t11\t2\t4\n默\tボク|モク\tだ.まる|もだ.す\tsilent|quiet|still|dark\t16\t10\t\n黙\tモク|ボク\tだま.る|もだ.す\tsilence|become silent|stop speaking|leave as is\t15\t8\t1\n黛\tタイ\tまゆずみ\tblackened eyebrows\t16\t9\t1\n鼎\tテイ\tかなえ\tthree legged kettle\t13\t9\t\n鼓\tコ\tつづみ\tdrum|beat|rouse|muster\t13\t8\t1\n鼠\tソ|ショ\tねずみ|ねず\trat|mouse|dark gray\t13\t\t\n鼻\tビ\tはな\tnose|snout\t14\t3\t2\n齊\tセイ|サイ\tそろ.う|ひと.しい|ひと.しく|あたる|はやい\talike|equal|similar|Saito\t14\t10\t\n齢\tレイ\tよわい|とし\tage\t17\t8\t2\n龍\tリュウ|リョウ|ロウ\tたつ\tdragon|imperial\t16\t10\t\n神\tシン|ジン\tかみ|こう|たましい\tspirit\t10\t10\t\n祥\tショウ\tさいわい\tgood luck\t11\t10\t\n福\tフク\tさいわい|ひもろぎ\thappiness\t14\t10\t\n諸\tショ\tもろ|これ\tseveral\t16\t10\t\n";
    const index = table.indexOf('\n' + character + '\t');
    if (index < 0) return;
    const start = index + character.length + 2;
    const [on,kun,meanings,strokes,grade,jlpt] = table.slice(start,table.indexOf('\n',start)).split('\t');
    return {character, bundled:true, meanings:meanings.split('|'),
      onReadings:on ? on.split('|') : [], kunReadings:kun ? kun.split('|') : [],
      strokeCount:Number(strokes), grade:Number(grade) || null, jlpt:Number(jlpt) || null};
  }
  function requestKanji(character) {
    if (pendingRequests.has(character)) return pendingRequests.get(character);
    const request = new Promise(resolve => {
      // Some mobile userscript hosts ignore the native request timeout.
      let handle, finished = false;
      function finish(info = null) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        if (info) {
          memoryCache.set(character,info);
          savePersistentCache();
        }
        resolve(info);
      }
      const timer = setTimeout(() => {
        finish();
        try { handle?.abort?.(); } catch { /* Already closed. */ }
      }, 3500);
      try {
        handle = _GM_xmlhttpRequest({
          method: 'GET', anonymous:true, timeout:3500,
          url: 'https://kanjiapi.dev/v1/kanji/' + encodeURIComponent(character),
          headers: {Accept:'application/json'},
          ontimeout: () => finish(), onabort: () => finish(), onerror: () => finish(),
          onload: response => {
            if (finished || response.status < 200 || response.status >= 300) return finish();
            try {
              const data = JSON.parse(response.responseText);
              finish(data.kanji === character ? normalizeApiResponse(character,data) : null);
            } catch { finish(); }
          }
        });
      } catch { finish(); }
    });
    pendingRequests.set(character,request);
    request.then(() => pendingRequests.delete(character));
    return request;
  }
  function fetchKanjiRows(characters) {
    const {entries} = readAcademy();
    return characters.map(character => {
      const match = entries[character];
      if (match?.character === character && match.story) return {...match,academy:true};
      loadPersistentCache();
      const saved = memoryCache.get(character) || bundledKanji(character);
      if (saved) return saved;
      if (navigator.onLine === false) return {character,unavailable:true};
      return {character,loading:requestKanji(character)};
    });
  }
  function cleanText(value) {
    return (value ?? "").replace(/\u200b/g, "").trim();
  }
  function getTargetWord(entry) {
    const term = entry.querySelector(".UiDictEntry__header [data-mgk-term]")?.getAttribute("data-mgk-term");
    if (cleanText(term)) return cleanText(term);
    const surfaceText = Array.from(entry.querySelectorAll(".UiDictEntry__header__title .migaku-surface")).map((node) => cleanText(node.textContent)).join("");
    if (cleanText(surfaceText)) return cleanText(surfaceText);
    const footerWord = entry.querySelector(".UiPopupDict__footer__singleWord")?.textContent;
    if (cleanText(footerWord)) return cleanText(footerWord);
    const headerTitle = entry.querySelector(".UiDictEntry__header__title")?.textContent;
    return cleanText(headerTitle);
  }
  function extractUniqueKanji(text) {
    const seen = new Set();
    const result = [];
    for (const match of text.matchAll(KANJI_REGEX)) {
      const character = match[0];
      if (seen.has(character)) continue;
      seen.add(character);
      result.push(character);
    }
    return result;
  }
  function createElement(tagName, className, textContent) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (textContent !== void 0) element.textContent = textContent;
    return element;
  }
  // Observe newly added subtrees. A periodic check covers shadow roots attached
  // to elements that were already present when their parent was observed.
  // The userscripts' own panels never contain a Migaku dictionary. Avoid
  // observing hundreds of row changes on every Card stats search or sort.
  const toolPanels = new Set(['mgk-review-badge','mgk-card-finder','mgk-stats-track','mpkt-study-tools','mpkt-editor']);
  function discoverRoots(node, deep = false) {
    const visit = element => {
      const root = element.shadowRoot;
      if (!root || toolPanels.has(element.id) || (!deep && observedRoots.has(root))) return;
      observeRoot(root);
      discoverRoots(root, deep);
    };
    if (node instanceof Element) visit(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) visit(walker.currentNode);
  }
  function pruneRoots() {
    for (const [root, observer] of observedRoots) {
      if (root === document || root.host.isConnected) continue;
      observer.disconnect();
      observedRoots.delete(root);
    }
  }
  function discoverAll() {
    if (document.hidden) return;
    lastDiscovery=performance.now();
    pruneRoots();
    discoverRoots(document, true);
    scheduleScan();
  }
  function queryAllAcrossRoots(selector, roots) {
    const seen = new Set();
    const result = [];
    for (const root of roots) {
      for (const element of Array.from(root.querySelectorAll(selector))) {
        if (seen.has(element)) continue;
        seen.add(element);
        result.push(element);
      }
    }
    return result;
  }
  function observeRoot(root) {
    if (observedRoots.has(root)) return;
    const observer = new MutationObserver(records => {
      let changed = false, removed = false;
      for (const record of records) {
        if (record.removedNodes.length) removed = true;
        if (record.target instanceof Element && record.target.closest(".PopupDictContainer")) changed = true;
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || !node.isConnected) continue;
          discoverRoots(node);
          if (!changed && (node.matches(".PopupDictContainer") || node.querySelector(".PopupDictContainer"))) changed = true;
        }
      }
      if (root===document) checkStudyRoot?.();
      if (removed && observedRoots.size > 1) pruneRoots();
      if (changed) scheduleScan();
    });
    observedRoots.set(root, observer);
    observer.observe(root, {childList:true, subtree:true, attributes:true, attributeFilter:["data-mgk-term","data-mgk-secondary","aria-label","aria-selected","aria-disabled"]});
    scheduleScan();
  }
  function injectStyles(root) {
    if (styledRoots.has(root)) return;
    styledRoots.add(root);
    const style = document.createElement("style");
    style.textContent = `
    .MPKT__navItem { list-style:none; flex-shrink:0; }
    .MPKT__shortcuts {
      display:grid; grid-template-columns:minmax(0, .8fr) minmax(0, 1.8fr);
      gap:7px; padding:9px 12px; box-sizing:border-box; width:100%;
      flex:none; border-bottom:1px solid rgba(133,124,186,.19);
    }
    .MPKT__shortcuts button {
      display:flex; align-items:center; justify-content:center;
      padding:7px 5px; margin:0; min-height:36px; box-sizing:border-box; border-radius:11px;
      border:1px solid rgba(142,129,231,.45); background:rgba(143,124,234,.13);
      font:600 13px/1.3 system-ui,sans-serif; text-align:center; text-transform:none;
      color:var(--foreground,inherit); white-space:normal; cursor:pointer; touch-action:manipulation;
    }
    .MPKT__shortcuts .MPKT__quickAI { background:rgba(33,186,159,.10); border-color:rgba(33,186,159,.36); }
    .MPKT__shortcuts button:disabled { opacity:.48; cursor:default; }
    .MPKT__shortcuts button[aria-pressed="true"],.MPKT__shortcuts button:hover:enabled {
      background:#6151be; border-color:#7666d2; color:white;
    }
    .MPKT__shortcuts button:focus-visible { outline:2px solid #9687ec; outline-offset:1px; }
    .MPKT__edit {
      background:rgba(130,133,230,.12); border:1px solid #8889d982; border-radius:9px;
      color:inherit; font:600 12px/1.4 system-ui,sans-serif; padding:7px 10px; cursor:pointer;
      white-space:normal; margin:4px 0;
    }
    .MPKT__edit:hover { background:rgba(130,133,230,.23); }

    .${INJECTED_TAB_CLASS}[aria-selected="true"] {
      background: var(--accent-1, rgba(124, 58, 237, 0.14));
      color: var(--foreground-accent-1, currentColor);
    }

    .MPKT__icon {
      align-items: center;
      display: inline-flex;
      font-family: var(--font-japanese, "Yu Gothic", "Meiryo", sans-serif);
      font-size: 17px;
      font-weight: 700;
      height: 24px;
      justify-content: center;
      line-height: 1;
      width: 24px;
    }

    .${INJECTED_PANEL_CLASS} {
      box-sizing: border-box;
      color: var(--foreground, currentColor);
      font-family: inherit;
      height: 100%;
      max-height: 100%;
      overflow: auto;
      padding: 12px 14px 14px;
    }

    .MPKT__note {
      margin: 8px 0;
      padding: 9px 12px;
      border-left: 3px solid #8791ee;
      background: rgba(130, 133, 230, .13);
      border-radius: 0 9px 9px 0;
      color: inherit;
      font: 14px/1.5 system-ui, sans-serif;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      user-select: text;
      -webkit-user-select: text;
    }
    .MPKT__note strong { display:block; font-size:12px; margin-bottom:3px; }
    .MPKT__notesLink { color:inherit; display:inline-block; padding:6px; font-size:13px; }
    .MPKT__list {
      display: grid;
      gap: 8px;
    }

    .MPKT__row {
      display: grid;
      gap: 10px;
      grid-template-columns: 48px minmax(0, 1fr);
    }

    .MPKT__character {
      align-self: start;
      color: inherit;
      font-family: var(--font-japanese, "Yu Gothic", "Meiryo", sans-serif);
      font-size: 32px;
      font-weight: 700;
      line-height: 1;
      margin: 0;
      margin-top: 8px;
      text-align: center;
      text-decoration: none;
    }

    .MPKT__character:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .MPKT__content {
      min-width: 0;
    }

    .MPKT__meanings {
      font-size: 13px;
      font-weight: 700;
      line-height: 1.35;
      margin: 0 0 6px;
    }

    .MPKT__readings {
      display: grid;
      gap: 3px;
      margin: 8px 0;
    }

    .MPKT__readingLabel {
      font-weight: 700;
      opacity: 0.8;
    }

    .MPKT__chips {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .MPKT__statusLabel { max-width: 100%; }
    .MPKT__row + .MPKT__row { border-top: 1px solid color-mix(in srgb, currentColor 14%, transparent); padding-top: 12px; }
    .MPKT__source {
      display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 650;
      line-height: 1.6; margin-bottom: 4px; opacity: .8;
    }
    .MPKT__source::before { content:''; width: 6px; height: 6px; border-radius: 100%; background: #9396b1; }
    .MPKT__source.-academy { opacity: 1; }
    .MPKT__source.-academy::before { background: #00c7a4; }
    .MPKT__story {
      background: rgba(0,199,164,.085); border-inline-start: 2px solid #00c7a4;
      border-radius: 2px 9px 9px 2px; padding: 8px 10px; white-space: pre-line;
      font-size: 13px; font-weight: 450; line-height: 1.5; overflow-wrap: anywhere; margin: 7px 0;
    }
    .MPKT__parts { display:flex; flex-wrap:wrap; gap:4px; margin:6px 0; }
    .MPKT__part { font: inherit; font-size:12px; background:rgba(132,136,182,.16);
      padding:3px 7px; border-radius:7px; line-height:1.45; overflow-wrap:anywhere; }
    .MPKT__hint { opacity:.78; font-size:11px; line-height:1.5; margin:10px 0 0; }
    .MPKT__hint a { color:inherit; text-decoration:underline; }
    .MPKT__meaning { font-size:13px; line-height:1.45; margin:0 0 5px; }
    .MPKT__readings p { margin:0; font-size:12px; line-height:1.5; }
  `;
    if (root instanceof Document) {
      root.documentElement.appendChild(style);
    } else {
      root.appendChild(style);
    }
  }
  function ensurePopupState(popup) {
    const existing = popupStates.get(popup);
    if (existing) return existing;
    const stableId = popup.getAttribute("data-popup-id") ?? popup.id.trim();
    const randomId = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(Date.now());
    const popupId = stableId || randomId;
    const state = { id: popupId, active: false, renderToken: 0 };
    popupStates.set(popup, state);
    return state;
  }
  function getPanel(entry) {
    const panel = entry.querySelector(PANEL_SELECTOR);
    return panel instanceof HTMLElement ? panel : null;
  }
  function hideNativePanelChildren(panel) {
    for (const child of Array.from(panel.children)) {
      if (child.classList.contains(INJECTED_PANEL_CLASS)) continue;
      const element = child;
      if (!element.hasAttribute(HIDDEN_DISPLAY_ATTR)) {
        element.setAttribute(HIDDEN_DISPLAY_ATTR, element.style.display);
      }
      element.style.display = "none";
    }
  }
  function restoreNativePanelChildren(panel) {
    for (const child of Array.from(panel.children)) {
      if (child.classList.contains(INJECTED_PANEL_CLASS)) continue;
      const element = child;
      if (!element.hasAttribute(HIDDEN_DISPLAY_ATTR)) continue;
      element.style.display = element.getAttribute(HIDDEN_DISPLAY_ATTR) ?? "";
      element.removeAttribute(HIDDEN_DISPLAY_ATTR);
    }
  }
  function getInjectedPanel(panel) {
    const existing = panel.querySelector(`:scope > .${INJECTED_PANEL_CLASS}`);
    if (existing instanceof HTMLElement) return existing;
    const injectedPanel = createElement("div", INJECTED_PANEL_CLASS);
    injectedPanel.hidden = true;
    panel.appendChild(injectedPanel);
    return injectedPanel;
  }
  function deactivateKanjiTab(entry) {
    const state = ensurePopupState(entry);
    if (!state.active) return;
    state.active = false;
    state.renderToken += 1;
    const button = entry.querySelector(`.${INJECTED_TAB_CLASS}`);
    button?.setAttribute("aria-selected", "false");
    const panel = getPanel(entry);
    if (!panel) return;
    const injectedPanel = panel.querySelector(`:scope > .${INJECTED_PANEL_CLASS}`);
    if (injectedPanel instanceof HTMLElement) injectedPanel.hidden = true;
    restoreNativePanelChildren(panel);
  }
  function bindNativeTabListeners(entry) {
    const nativeButtons = entry.querySelectorAll(`button[role="tab"]:not(.${INJECTED_TAB_CLASS})`);
    for (const button of Array.from(nativeButtons)) {
      if (nativeTabListeners.has(button)) continue;
      nativeTabListeners.add(button);
      button.addEventListener("click", () => deactivateKanjiTab(entry));
    }
  }
  function isNativeTabActive(button) {
    if (button.getAttribute("aria-selected") === "true") return true;
    if (button.classList.contains("-active") || button.classList.contains("-selected")) return true;
    const tabRoot = button.closest(".DictMediaTab, .UiDictMedia__nav__item");
    return Boolean(tabRoot?.classList.contains("-active") || tabRoot?.classList.contains("-selected"));
  }
  function forceNativeTabInactive(button) {
    button.setAttribute("aria-selected", "false");
    button.classList.remove("-active", "-selected", "active", "selected", "is-active", "is-selected");
    button.removeAttribute("data-active");
    button.removeAttribute("data-selected");
    const tabRoot = button.closest(".DictMediaTab, .UiDictMedia__nav__item");
    tabRoot?.classList.remove("-active", "-selected", "active", "selected", "is-active", "is-selected");
    tabRoot?.removeAttribute("data-active");
    tabRoot?.removeAttribute("data-selected");
  }
  function collectAncestorElements(element) {
    const ancestors = [];
    let node = element;
    while (node) {
      if (node instanceof HTMLElement) ancestors.push(node);
      if (node.parentNode) {
        node = node.parentNode;
        continue;
      }
      node = node instanceof ShadowRoot ? node.host : null;
    }
    return ancestors;
  }
  function isScrollableElement(element) {
    return element.scrollTop !== 0 || element.scrollLeft !== 0 || element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth;
  }
  function captureScrollState(scope) {
    const elementSet = new Set();
    for (const element of collectAncestorElements(scope)) elementSet.add(element);
    for (const element of Array.from(scope.querySelectorAll("*"))) {
      if (element instanceof HTMLElement) elementSet.add(element);
    }
    const elementSnapshots = Array.from(elementSet).filter(isScrollableElement).map((element) => ({
      element,
      scrollLeft: element.scrollLeft,
      scrollTop: element.scrollTop
    }));
    const windowScrollX = window.scrollX;
    const windowScrollY = window.scrollY;
    return () => {
      window.scrollTo(windowScrollX, windowScrollY);
      for (const snapshot of elementSnapshots) {
        if (!snapshot.element.isConnected) continue;
        snapshot.element.scrollLeft = snapshot.scrollLeft;
        snapshot.element.scrollTop = snapshot.scrollTop;
      }
    };
  }
  function restoreScrollAfterMigakuUpdate(restoreScroll) {
    restoreScroll();
    queueMicrotask(restoreScroll);
    window.requestAnimationFrame(restoreScroll);
    window.setTimeout(restoreScroll, 50);
  }
  function deactivateNativeTabsBeforeKanji(entry) {
    const nativeButtons = Array.from(entry.querySelectorAll(`button[role="tab"]:not(.${INJECTED_TAB_CLASS})`));
    const activeButtons = nativeButtons.filter(isNativeTabActive);
    for (const button of activeButtons) {
      if (button instanceof HTMLElement) button.click();
    }
    for (const button of nativeButtons) {
      forceNativeTabInactive(button);
    }
  }
  function renderLoading(panel, word) {
    panel.replaceChildren();
    panel.hidden = false;
    panel.appendChild(createElement("p", "UiCheckbox__labelText", `Loading kanji for ${word}...`));
  }
  function renderEmpty(panel, message) {
    panel.replaceChildren();
    panel.hidden = false;
    panel.appendChild(createElement("p", "UiCheckbox__labelText", message));
  }
  function createStatusLabel(leadingText, bodyText, title) {
    const label = createElement("div", "UiStatusLabel -accent-1 MPKT__statusLabel");
    const leadingContainer = createElement("div", "UiStatusLabel__leadingContainer");
    const leading = createElement(
      "span",
      "UiTypo UiTypo__smallCaption -emphasis -mgk-force-font-desktop",
      leadingText
    );
    const bodyContainer = createElement("div", "UiStatusLabel__bodyContainer");
    const body = createElement("span", "UiTypo UiTypo__smallCaption -mgk-force-font-desktop", bodyText);
    label.title = title;
    leadingContainer.appendChild(leading);
    bodyContainer.append(body, document.createComment(""));
    label.append(leadingContainer, bodyContainer);
    return label;
  }
  function createJishoKanjiUrl(character) {
    return `https://jisho.org/search/${encodeURIComponent(`${character} #kanji`)}`;
  }
  function renderKanjiInfo(content,row) {
    const source = createElement("div", "MPKT__source" + (row.academy ? " -academy" : ""),
      row.academy ? "Kanji Academy" : row.bundled ? "KANJIDIC2 · Built-in" : "KanjiAPI");
    const heading = row.academy ? row.keyword || row.meaning : row.meanings?.slice(0, 5).join(", ");
    const meanings = createElement("p", "UiCheckbox__labelText MPKT__meanings",
      heading || (row.academy ? "" : "No meanings found"));
    const readings = createElement("div", "MPKT__readings");
    const chips = createElement("div", "MPKT__chips");
    if (row.onReadings?.length > 0) {
      readings.appendChild(createReadingLine("On", row.onReadings.join("・")));
    }
    if (row.kunReadings?.length > 0) {
      readings.appendChild(createReadingLine("Kun", row.kunReadings.join("・")));
    }
    if (row.strokeCount != null) {
      chips.appendChild(createStatusLabel("Strokes", String(row.strokeCount), `${row.strokeCount} strokes`));
    }
    if (row.jlpt != null) {
      chips.appendChild(createStatusLabel("JLPT", `N${row.jlpt}`, `JLPT N${row.jlpt}`));
    }
    if (row.grade != null) {
      chips.appendChild(createStatusLabel("Grade", String(row.grade), `Grade ${row.grade}`));
    }
    content.append(source, meanings);
    if (row.academy) {
      if (row.keyword && row.meaning && row.keyword.toLowerCase() !== row.meaning.toLowerCase()) {
        content.append(createElement("p", "MPKT__meaning", row.meaning));
      }
      if (row.components?.length) {
        const parts = createElement("div", "MPKT__parts");
        for (const component of row.components) parts.append(createElement("span", "MPKT__part", component));
        content.append(parts);
      }
      content.append(createElement("p", "MPKT__story", row.story));
    }
    if (readings.children.length > 0) content.appendChild(readings);
    if (chips.children.length > 0) content.appendChild(chips);
  }
  function renderRows(panel, rows) {
    panel.replaceChildren();
    panel.hidden = false;
    const list = createElement("div", "MPKT__list");
    panel.append(list);
    for (const row of rows) {
      const rowElement = createElement("section", "MPKT__row");
      const character = createElement("a", "MPKT__character", row.character);
      const content = createElement("div", "MPKT__content");
      character.href = createJishoKanjiUrl(row.character);
      character.target = "_blank";
      character.rel = "noopener noreferrer";
      character.title = `Open ${row.character} on Jisho`;
      if (row.loading || row.unavailable) {
        const message = () => navigator.onLine === false ? 'Not saved on this device. Try again online.' : 'No result. Try again later.';
        const placeholder = createElement('p','MPKT__meanings',row.loading ? 'Looking up…' : message());
        content.append(placeholder);
        // Keep local rows usable while other characters load. Only replace
        // this placeholder, leaving personal notes and links in place.
        row.loading?.then(info => {
          if (!placeholder.isConnected) return;
          if (!info) { placeholder.textContent = message(); return; }
          const fragment = document.createDocumentFragment();
          renderKanjiInfo(fragment,info);
          placeholder.replaceWith(fragment);
        });
      } else renderKanjiInfo(content,row);
      rowElement.append(character, content);
      list.appendChild(rowElement);
    }
    if (!rows.some(r => r.academy) && !Object.keys(readAcademy().entries).length) {
      const hint = createElement("p", "MPKT__hint");
      if (IS_STUDY) {
        hint.textContent = syncing ? "Kanji Academy is loading. Reopen this tab in a moment." :
          "No Academy stories saved yet. In Tampermonkey, choose Refresh Kanji Academy.";
      } else {
        const link = createElement("a", "", "Open Migaku Study");
        link.href = "https://study.migaku.com/";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        hint.append(link, " once to load your Kanji Academy stories.");
      }
      panel.append(hint);
    }
  }
  function createReadingLine(label, value) {
    const line = createElement("p", "");
    const labelElement = createElement("span", "MPKT__readingLabel", `${label}: `);
    const readingsElement = createElement("span", "UiTypo UiTypo__caption -gradient DyListItem__wordReading", value);
    line.append(labelElement, readingsElement);
    return line;
  }
  function popupParams(entry,word) {
    for (const a of entry.querySelectorAll('a[href*="/collection/word-cards"]')) {
      try {
        const query = lookupParams(new URL(a.href));
        if (query?.dictForm === word) return query;
      } catch { /* No usable link. */ }
    }
    const header = entry.querySelector('.UiDictEntry__header [data-mgk-term]');
    const secondary = header?.getAttribute('data-mgk-secondary') || header?.getAttribute('data-mgk-reading') || '';
    return {dictForm:word,secondary,language:'ja'};
  }
  function noteBlock(title,note) {
    const block = createElement('div','MPKT__note');
    block.append(createElement('strong','',title),createElement('div','',note));
    return block;
  }
  function applyNotes(panel,result,includeWords = true) {
    panel.querySelectorAll('.MPKT__note,.MPKT__edit').forEach(n => n.remove());
    const list = panel.querySelector('.MPKT__list');
    if (!list) return;
    if (includeWords) {
      const words = document.createDocumentFragment();
      for (const r of result?.rows || []) {
        if (!r.note) continue;
        const title = 'My word note · ' + (plain(r.title,80) || 'Card') + (r.id ? '  #' + r.id : '');
        words.append(noteBlock(title,r.note));
      }
      list.append(words);
    }
    // Keep saved personal text on Study. Only use it when the live reader
    // failed, never after a live result omits a locked or removed card.
    const saved = includeWords && IS_STUDY && (!result?.academy || result.unread?.length) &&
      document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]') && readAcademy().refs;
    for (const row of list.querySelectorAll('.MPKT__row')) {
      const ch = row.querySelector('.MPKT__character')?.textContent;
      const ref = (!result?.academy || result.unread?.includes(ch)) && saved?.[ch];
      const note = ref?.note || result?.kanjiNotes?.[ch];
      const story = ref?.story || result?.customStories?.[ch];
      const content = row.querySelector('.MPKT__content');
      const label = ref ? 'Saved · ' : '';
      if (story) content.append(noteBlock(label + 'My mnemonic · ' + ch,story));
      if (note) content.append(noteBlock(label + 'My Academy note · ' + ch,note));
      if (!result?.academy?.includes(ch)) continue;
      const edit = createElement('button','MPKT__edit', (note ? 'Edit' : 'Add') + ' Academy note' + (includeWords ? '' : ' in Study'));
      edit.type = 'button';
      edit.onclick = event => {
        event.stopPropagation();
        if (!event.isTrusted) return;
        if (includeWords) {
          openEditor(ch, value => {
            if (!row.isConnected) return;
            result.kanjiNotes[ch] = value;
            applyNotes(panel,result);
          });
        } else {
          const bus = new BroadcastChannel(VIEW_KEY);
          bus.postMessage({kind:'open-editor',owner:owner(),token:crypto.randomUUID(),ch});
          bus.close();
          edit.textContent = 'Switch to Study to edit · Refresh here after saving';
        }
      };
      content.append(edit);
    }
  }
  async function showKanjiTab(entry) {
    const state = ensurePopupState(entry);
    const panel = getPanel(entry);
    if (!panel) {
      return;
    }
    const word = getTargetWord(entry);
    const characters = extractUniqueKanji(word);
    const restoreScroll = captureScrollState(entry);
    deactivateNativeTabsBeforeKanji(entry);
    restoreScrollAfterMigakuUpdate(restoreScroll);
    const renderToken = state.renderToken + 1;
    state.active = true;
    state.word = word;
    state.renderToken = renderToken;
    const tabButton = entry.querySelector(`.${INJECTED_TAB_CLASS}`);
    tabButton?.setAttribute("aria-selected", "true");
    hideNativePanelChildren(panel);
    const injectedPanel = getInjectedPanel(panel);
    restoreScrollAfterMigakuUpdate(restoreScroll);
    if (!word) {
      renderEmpty(injectedPanel, "No selected word found in this popup.");
      return;
    }
    if (characters.length === 0) {
      renderEmpty(injectedPanel, `${word} does not contain kanji.`);
      return;
    }
    renderLoading(injectedPanel, word);
    if (IS_STUDY && !nextCheck) syncAcademy();
    const params = popupParams(entry,word);
    const lookup = IS_STUDY ? localLookup(params) : null;
    const rows = fetchKanjiRows(characters);
    if (state.renderToken !== renderToken || !entry.isConnected) return;
    if (getTargetWord(entry) !== word) { deactivateKanjiTab(entry); return; }
    if (rows.length === 0) {
      renderEmpty(injectedPanel, `No kanji data found for ${word}.`);
      return;
    }
    renderRows(injectedPanel, rows);
    if (lookup) {
      const result = await lookup;
      if (state.renderToken !== renderToken || !state.active || !entry.isConnected ||
          getTargetWord(entry) !== word || popupParams(entry,word).secondary !== params.secondary) return;
      applyNotes(injectedPanel,result);
    } else {
      const cache = readAcademy();
      for (const row of injectedPanel.querySelectorAll('.MPKT__row')) {
        const ch = row.querySelector('.MPKT__character').textContent;
        const ref = cache.refs?.[ch];
        const content = row.querySelector('.MPKT__content');
        if (ref?.note || ref?.story) {
          // A trusted click opens this tab. Keep personal text out of the
          // host page's queryable DOM and never put it in a link.
          const holder = createElement('div','MPKT__private');
          const shadow = holder.attachShadow({mode:'closed'});
          shadow.append(createElement('style','','.MPKT__note{font:14px/1.5 system-ui;white-space:pre-wrap;overflow-wrap:anywhere;margin:9px 0;padding:10px;border-radius:10px;background:#8888bc20}'));
          if (ref.story) shadow.append(noteBlock('My mnemonic · ' + ch,ref.story));
          if (ref.note) shadow.append(noteBlock('My Academy note · ' + ch,ref.note));
          content.append(holder);
        }
        if (ref || !cache.updated) content.append(academyLink(ch,ref?.id));
      }
    }
  }
  // With no other Study tab, let Collection load its exact cardIds route,
  // then open that row. The Academy index, never a URL, authorizes the ID.
  async function openDirectCard() {
    if (!IS_STUDY) return;
    const query = directParams(new URL(location.href));
    if (!query) return;
    const ch = query.dictForm, startUrl = location.href;
    for (let i=0;i<100 && !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');i++)
      await new Promise(resolve=>setTimeout(resolve,150));
    if (location.href !== startUrl || !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) return;
    if (!readAcademy().refs?.[ch]) await syncAcademy();
    if (location.href !== startUrl) return;
    const ref = readAcademy().refs?.[ch];
    if (!ref) return notify('No unlocked Kanji Academy card for ' + ch + '.');
    const channel = document.createElement('script');
    channel.dataset.ref = JSON.stringify(ref, ['id','deck','lesson']);
    channel.addEventListener('mpkt-fallback',()=>openEditor(ch),{once:true});
    channel.textContent = studyScript(openNativeAcademy);
    try { document.head.append(channel); } finally { channel.remove(); }
  }
  async function openNativeAcademy(channel) {
    const {id,deck,lesson} = JSON.parse(channel.dataset.ref);
    const start = location.href;
    try {
      for (let n=0;n<35;n++) {
        if (location.href !== start) return;
        const list = document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('list');
        if (list?.isShowOverlay) return;
        if (list?.isInitialized && list.onClickCard) {
          const row = list.data?.find(r=>r.isLmCard && !r.isLesson && Number(r.id) === id && Number(r.deckId) === deck);
          if (row?.isLocked) break;
          if (row?.lessonIdForCard) return list.onClickCard(row,location.pathname);
          if (lesson && !list.isFetching) {
            const api = (await import(await studyModule())).default;
            const c = await api.CardMgr_getCourseCard({id,x:true});
            if (location.href !== start || list.isShowOverlay) return;
            if (Number(c?.id) !== id || c.isLocked || c.del || c.seedDel || Number(c.typeId)!==5) break;
            return list.onClickCard({id,deckId:deck,isLmCard:true,isLesson:false,lessonIdForCard:lesson},location.pathname);
          }
        }
        await new Promise(resolve=>setTimeout(resolve,100));
      }
    } catch { /* The local card dialog can still show the note. */ }
    if (location.href === start) channel.dispatchEvent(new Event('mpkt-fallback'));
  }
  function createKanjiTab(entry) {
    const state = ensurePopupState(entry);
    const root = entry.getRootNode();
    if (root instanceof Document || root instanceof ShadowRoot) injectStyles(root);
    const navList = entry.querySelector(NAV_LIST_SELECTOR);
    if (!(navList instanceof HTMLElement)) {
      return null;
    }
    const existing = entry.querySelector(`.${INJECTED_TAB_CLASS}`);
    if (existing instanceof HTMLElement) {
      return existing;
    }
    const panel = getPanel(entry);
    if (!panel) {
      return null;
    }
    const item = createElement("li", "UiDictMedia__nav__item MPKT__navItem");
    const wrapper = createElement("div", "DictMediaTab");
    const button = createElement("button", `UiButton -flat -icon-only -icon-left DictMediaTab__button ${INJECTED_TAB_CLASS}`);
    const iconContainer = createElement("div", "UiButton__icon");
    const icon = createElement("span", "MPKT__icon", "漢");
    const text = createElement("div", "UiButton__text");
    button.type = "button";
    button.title = "Explain kanji in this word";
    button.setAttribute("aria-label", "Explain kanji in this word");
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", "false");
    button.setAttribute("aria-controls", panel.id || `mpkt-panel-${state.id}`);
    if (!panel.id) panel.id = `mpkt-panel-${state.id}`;
    button.addEventListener("click", (event) => {
      // Only a user action can display course content inside a website.
      if (!event.isTrusted) return;
      event.preventDefault();
      event.stopPropagation();
      showKanjiTab(entry).catch((error) => {
        const injectedPanel = panel ? getInjectedPanel(panel) : null;
        if (injectedPanel) renderEmpty(injectedPanel, "Could not load kanji data.");
      });
    });
    iconContainer.appendChild(icon);
    button.append(iconContainer, text);
    wrapper.appendChild(button);
    item.appendChild(wrapper);
    navList.appendChild(item);
    return button;
  }
  // Keep the native tab list and its keyboard numbering unchanged.
  function grammarButton(entry) {
    const nav = entry.querySelector(NAV_LIST_SELECTOR);
    if (!nav) return null;
    return Array.from(nav.querySelectorAll('button,[role="tab"]')).find(btn => {
      const label = [btn.getAttribute('aria-label'),btn.title,btn.dataset.tab,btn.textContent].join(' ');
      if (!/gpt[-_ ]?grammar|sentence[-_ ]?breakdown|break down (?:the )?sentence|satzanalyse|文法解説|文の分解/i.test(label)) return false;
      for (let n = btn; n && n !== nav; n = n.parentElement) {
        if (n.hidden || n.style.display === 'none' || n.getAttribute('aria-hidden') === 'true') return false;
      }
      return true;
    }) || null;
  }
  function showResult(entry) {
    // Limit scrolling to the dictionary itself. Never scroll the video page.
    const panel = getPanel(entry), popup = entry.closest('.UiPopupDict');
    if (!panel?.isConnected || !popup) return;
    for (let node = panel.parentElement; node && popup.contains(node); node = node.parentElement) {
      if (node.scrollHeight <= node.clientHeight || !/auto|scroll/.test(getComputedStyle(node).overflowY)) continue;
      const frame = node.getBoundingClientRect(), box = panel.getBoundingClientRect();
      if (box.top > frame.bottom - Math.min(115,frame.height/3) || box.top < frame.top) {
        node.scrollTop += box.top - frame.top - 10;
      }
    }
  }
  const observedMenus = new WeakSet();
  function addShortcuts(entry) {
    const tab = entry.querySelector('.' + INJECTED_TAB_CLASS);
    if (!tab) return;
    const nav = tab.closest(NAV_LIST_SELECTOR);
    if (nav && !observedMenus.has(nav)) {
      // Migaku can enable a tab by changing its display style in place.
      new MutationObserver(scheduleScan).observe(nav, {
        subtree:true, attributes:true, attributeFilter:['style','hidden','disabled','aria-hidden']
      });
      observedMenus.add(nav);
    }
    const header = entry.querySelector('.UiDictEntry__header');
    let bar = entry.querySelector('.MPKT__shortcuts');
    if (!bar) {
      bar = createElement('div','MPKT__shortcuts');
      bar.setAttribute('role','group');
      bar.setAttribute('aria-label','Dictionary shortcuts');
      const kanji = createElement('button','MPKT__quickKanji','漢  Kanji');
      const ai = createElement('button','MPKT__quickAI','AI sentence breakdown');
      kanji.type = ai.type = 'button';
      bar.append(kanji,ai);
      bar.addEventListener('click', event => {
        if (!event.isTrusted) return;
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        event.preventDefault();
        event.stopPropagation();
        if (button === kanji) {
          showKanjiTab(entry).catch(() => {
            const panel = getPanel(entry);
            if (panel) renderEmpty(getInjectedPanel(panel),'Could not load kanji data.');
          });
        } else {
          const native = grammarButton(entry);
          if (!native || native.disabled || native.getAttribute('aria-disabled') === 'true') return;
          deactivateKanjiTab(entry);
          native.click();
        }
        const word = getTargetWord(entry);
        setTimeout(() => {
          if (entry.isConnected && word === getTargetWord(entry)) showResult(entry);
        },100);
      });
    }
    if (header) {
      if (header.nextElementSibling !== bar) header.after(bar);
    } else if (bar.parentElement !== entry) entry.prepend(bar);
    const ai = bar.lastElementChild, native = grammarButton(entry);
    ai.disabled = !native || native.disabled || native.getAttribute('aria-disabled') === 'true';
    ai.title = ai.disabled ? 'Sentence breakdown is unavailable for this entry' : 'Open Migaku’s AI sentence breakdown';
    const active = tab.getAttribute('aria-selected') === 'true';
    bar.firstElementChild.setAttribute('aria-pressed',String(active));
    ai.setAttribute('aria-pressed',String(!active && !!native && isNativeTabActive(native)));
    for (const b of bar.children) b.setAttribute('aria-controls',tab.getAttribute('aria-controls'));
  }
  function scanPopups() {
    const roots = observedRoots.keys();
    const popups = queryAllAcrossRoots(POPUP_SELECTOR, roots);
    for (const popup of popups) {
      const entries = Array.from(popup.querySelectorAll(ENTRY_SELECTOR));
      const targets = entries.length > 0 ? entries : [popup];
      for (const target of targets) {
        const current = popupStates.get(target);
        if (current?.active && current.word !== getTargetWord(target)) deactivateKanjiTab(target);
        createKanjiTab(target);
        addShortcuts(target);
        bindNativeTabListeners(target);
      }
    }
  }
  function scheduleScan() {
    if (scanTimer !== void 0) return;
    scanTimer = window.setTimeout(() => {
      scanTimer = void 0;
      scanPopups();
    }, 100);
  }
  // SRS uses the same kanji renderer as the dictionary. No browser
  // extension popup, tap interception on words, or grading hooks required.
  // SPDX-License-Identifier: GPL-3.0-only
  // Shared by Card Badge and PopupExtended. Each installed userscript works on its own.
  // These helpers run inside the Study page, using only Migaku's own Japanese word list.
  function trackingWords() {
    const words = [], seen = new Map();
    const japanese = /[\p{Unified_Ideograph}\p{Script=Hiragana}\p{Script=Katakana}]/u;
    const clean = s=>typeof s==='string' ? s.trim() : '';
    const identity = w=>JSON.stringify([w.dictForm.toLowerCase(),w.secondary]);
    function add(dictForm,secondary,partOfSpeech,flags={}) {
      const word = {dictForm:clean(dictForm),secondary:clean(secondary),partOfSpeech:clean(partOfSpeech),...flags};
      if (!japanese.test(word.dictForm) || word.dictForm.length>64 || word.secondary.length>128) return;
      const key = identity(word);
      if (seen.has(key)) {
        const old=seen.get(key);
        if (flags.target) old.target=true;
        if (!old.partOfSpeech && word.partOfSpeech) old.partOfSpeech=word.partOfSpeech;
        return old;
      }
      if (words.length>=96) return;
      seen.set(key,word);
      words.push(word);
      return word;
    }
    async function parse(api,lines,individual=false,target=false) {
      if (!lines.length) return true;
      if (!api) return false;
      try {
        const groups = await api.EnhancedTokenProcessor_getEnhancedTokenMany({
          lang:'ja',texts:lines,config:{cnCharPref:null}
        });
        for (const [i,tokens] of groups.entries()) {
          for (const token of tokens) {
            const wi=token.wordInfo, term=token.tokenData?.terms?.[0];
            const form=wi?.dictForm || term?.term;
            // Never use a compound's tracking flag or reading for one of its characters.
            if (individual && form!==lines[i]) continue;
            add(form,wi?.secondary ?? term?.reading,wi?.partOfSpeech ?? term?.pos,{individual,target});
          }
        }
        return true;
      } catch { return false; } // Rendered tokens remain usable in the picker.
    }
    async function individuals(api) {
      const kanji = new Set();
      for (const w of words) {
        for (const ch of w.dictForm.match(/\p{Unified_Ideograph}/gu) || []) kanji.add(ch);
      }
      for (const w of words) kanji.delete(w.dictForm);
      return parse(api,[...kanji].slice(0,32),true);
    }
    // Rendered data-mgk-tracking and the parser's wordInfo can both predate
    // the last save. Always read the current database, including on reopen.
    // Japanese entries are distinguished by dictionary form and reading.
    function entry({dictForm,secondary,partOfSpeech}) { return {dictForm,secondary,partOfSpeech}; }
    async function readFlags(api,list) {
      const records=await api.WordListMgr_getMany({lang:'ja',words:list.map(entry)});
      if (!Array.isArray(records)) throw new Error('Missing word list');
      const byKey=new Map();
      for (const record of records) {
        if (!record || typeof record.dictForm!=='string' || typeof record.secondary!=='string' ||
            (record.language && record.language!=='ja') || typeof record.tracked!=='boolean') continue;
        const key=identity(record);
        if (byKey.has(key) && byKey.get(key).tracked!==record.tracked) throw new Error('Conflicting tracking flags');
        byKey.set(key,record);
      }
      for (const w of list) {
        const key=identity(w);
        if (!byKey.has(key)) throw new Error('Missing word');
        w.tracked=byKey.get(key).tracked;
      }
      return byKey;
    }
    async function resolve(api, input, valid, paint=()=>{}) {
      const changed = {error:'The card has changed. Open the picker again.'};
      if (!valid()) return changed;
      if (!input.change) {
        try { await readFlags(api,words); }
        catch { return {error:'Could not read tracking from Migaku. Reopen Track after Migaku has loaded.'}; }
        if (!valid()) return changed;
        if (input.summary) return {count:words.filter(w=>w.tracked).length};
        paint();
        return {words};
      }
      // Resolve the entire selection against the card again before any write.
      // Use explicit states so that a retry cannot re-track a removed word.
      const {entries,tracked}=input.change;
      if (typeof tracked!=='boolean' || !Array.isArray(entries) || !entries.length ||
          entries.length>words.length || (tracked && entries.length!==1)) return changed;
      const matches=entries.map(item=>seen.get(identity(item)));
      if (new Set(matches).size!==matches.length || matches.some((w,i)=>!w ||
          w.dictForm!==entries[i].dictForm || w.partOfSpeech!==entries[i].partOfSpeech ||
          !!w.individual!==!!entries[i].individual)) return changed;
      return save(api,matches,tracked,valid,paint,changed);
    }
    // Tracked rows come from WordList itself and may have no card or Japanese tokens.
    // Keep the saved spelling and reading, and require a matching live entry.
    async function untrackSaved(api,word,valid) {
      const changed={error:'Reopen Tracked and refresh your word list.'};
      if (!valid() || !clean(word?.dictForm) || typeof word.secondary!=='string') return changed;
      return save(api,[entry(word)],false,valid,()=>{},changed);
    }
    async function save(api,matches,tracked,valid,paint,changed) {
      const current=await readFlags(api,matches);
      if (!valid()) return changed;
      const edits=matches.filter(w=>w.tracked!==tracked);
      if (!edits.length) { paint(); return {ok:true}; }
      for (const word of edits) {
        if (!valid()) return changed;
        try {
          // A rendered Study token can omit the saved word's part of speech.
          const data=entry(word);
          if (!tracked) data.partOfSpeech=clean(current.get(identity(word)).partOfSpeech) || clean(data.partOfSpeech);
          const saved=await api.WordListMgr_setTracked({...data,language:'ja',tracked});
          if (saved===false || saved?.isSuccess===false) break;
        } catch { break; } // Read back any completed changes, including partial saves.
      }

      // Follow Migaku's own dictionary action. Give offline devices a bounded
      // wait, and report a local save separately from a completed sync.
      let timer, syncPending=true;
      if (globalThis.navigator?.onLine !== false) {
        try {
          const result = await Promise.race([
            api.Syncer_pushSync(),
            new Promise(resolve=>{timer=setTimeout(()=>resolve(false),3000);})
          ]);
          syncPending = result===false || result?.isSuccess===false;
        } catch { /* A local read still tells us if Migaku saved the change. */ }
        finally { clearTimeout(timer); }
      }
      await readFlags(api,matches);
      if (!valid()) return changed;
      paint();
      const flags=matches.map(w=>w.tracked);
      if (flags.some(flag=>flag!==tracked)) return {flags,error:tracked
        ? 'Migaku still lists this word as untracked. Reopen Track after syncing.'
        : 'Some entries are still tracked. Tap Done to retry or tap them to keep them.'};
      return {ok:true,syncPending};
    }
    return {words,add,parse,individuals,resolve,untrackSaved};
  }

  // Card Details uses a route for mined cards and a Collection overlay for
  // courses. Both scripts share a single row outside the click-to-flip area.
  function detailFields() {
    const selector=/^\/card\/-?\d+\/?$/.test(location.pathname) ? '.CardDetailsContent__fields' :
      /^\/collection(?:\/|$)/.test(location.pathname) ? '.CourseCardPage .CourseStudyCard__fields' : '';
    if (!selector) return;
    const nodes=document.querySelectorAll(selector);
    if (nodes.length===1 && nodes[0].getClientRects().length) return nodes[0];
  }

  function detailBar(fields) {
    let row=fields.previousElementSibling;
    if (!row?.hasAttribute('data-mgk-card-tools')) {
      row=document.createElement('div');
      row.setAttribute('data-mgk-card-tools','');
      row.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;padding:12px clamp(4px,2vw,16px) 0';
      fields.before(row);
    }
    return row;
  }

  // Run in Migaku's page context. Never use a previous Study card on these routes.
  function detailCard() {
    const path=location.pathname;
    const match=path.match(/^\/card\/(-?\d+)\/?$/);
    const fields=detailFields();
    if (!fields) return;
    const list=document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('list');
    const current=list?.currentCardDetail;
    const id=Number(match ? match[1] : current?.cardId);
    const deck=Number(match ? new URLSearchParams(location.search).get('deckId') : current?.deckId);
    if (!id || !Number.isSafeInteger(id) || !deck || !Number.isSafeInteger(deck)) return;
    return {id,deck,course:!match,fields};
  }

  // A card may keep the other side in the layout with an invisible parent.
  // Count and offer only words on the visible side, including on Academy flips.
  function visibleStudyText(el) {
    if (el.closest('rt,rp,button,script,style,[hidden],[aria-hidden=true]')) return false;
    if (el.checkVisibility) return el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});
    if (!el.getClientRects().length || getComputedStyle(el).visibility!=='visible') return false;
    for (let node=el;node;node=node.parentElement) if (getComputedStyle(node).opacity==='0') return false;
    return true;
  }

  function wordRequest(action,data,signal,timeout=10000) {
    return new Promise(resolve=>{
      const channel=document.createElement('script');
      channel.dataset.selection=JSON.stringify(data);
      let timer;
      function finish(result) {
        clearTimeout(timer);
        signal?.removeEventListener('abort',cancel);
        resolve(result);
      }
      function cancel() {
        channel.dataset.cancel='yes';
        finish({error:'Request cancelled.'});
      }
      if (signal?.aborted) return cancel();
      signal?.addEventListener('abort',cancel,{once:true});
      timer=setTimeout(()=>{
        channel.dataset.cancel='yes';
        finish({error:'Migaku did not respond. Check the word in Migaku before retrying.'});
      },timeout);
      channel.addEventListener('mpkt-words',event=>{
        try { finish(JSON.parse(event.detail)); }
        catch { finish({error:'Could not read the card.'}); }
      },{once:true});
      try {
        channel.textContent='(()=>{'+studyModule.toString()+';'+trackingWords.toString()+';'+visibleStudyText.toString()+
          (data.detail ? ';'+detailFields.toString()+';'+detailCard.toString() : '')+
          ';('+action.toString()+')(document.currentScript)})()';
        document.head.append(channel);
      } catch { finish({error:'Could not connect to Migaku.'}); }
      finally { channel.remove(); }
    });
  }

  // Use identical controls, selection and confirmation rules in both pickers.
  function makeWordPicker(root) {
    function createElement(tag,cls,text) {
      const el=document.createElement(tag);
      if (cls) el.className=cls;
      if (text!==undefined) el.textContent=text;
      return el;
    }
    root.append(createElement('style','',`
      :host{all:initial;font:15px/1.5 system-ui,sans-serif;color:#f7f6ff;color-scheme:dark}
      *{box-sizing:border-box}
      button{cursor:pointer;touch-action:manipulation;font:600 14px/1.35 system-ui;color:inherit;
        border:1px solid #ffffff25;background:#35335e;border-radius:14px;padding:10px 14px;min-height:42px}
      button:disabled{opacity:.55}
      button:active{background:#565390}
      dialog{color:#f8f7ff;background:#1f2046;border:1px solid #ffffff30;border-radius:22px;
        margin:auto;width:min(460px,95vw);max-height:86dvh;overflow:auto;overscroll-behavior:contain;
        padding:0 16px 18px;font:15px/1.5 system-ui,sans-serif;box-shadow:0 16px 60px #0006}
      dialog::backdrop{background:#09031b9c}
      header{position:sticky;top:0;display:flex;align-items:center;gap:10px;background:#1f2046;
        padding:14px 0;z-index:1;border-bottom:1px solid #ffffff20}
      strong{font-size:17px;flex:1}
      #choices{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}
      #choices button{font-size:17px;font-weight:500;max-width:100%;overflow-wrap:anywhere}
      #choices small{display:block;color:#cccae5;font-size:13px}
      #choices [aria-pressed=true],#confirm{background:#8ee9d3;color:#121136}
      #choices [aria-pressed=true] small{color:inherit}
      #choices .section{flex-basis:100%;margin:6px 0 2px;color:#c7c5e1;font:600 13px system-ui}
      #choices button[data-tracked=true]{background:#163f46;color:#d4fff0;border-color:#469f91;opacity:1}
      #choices button[data-tracked=remove]{background:#472739;color:#ffe1e7;border-color:#ea879c}
      #choices button[data-tracked=remove] .flag{color:#ffb5c3}
      header button{white-space:nowrap}
      #choices button[data-tracked=true] small{color:#b2e9db}
      #choices button .flag{font-weight:650;font-size:12px;color:#82ecd0;margin-top:3px}
      #choices button:focus-visible,#actions button:focus-visible{outline:2px solid #a9a0ff;outline-offset:2px}
      #choices button:not(:disabled):hover{border-color:#b3abe4}
      dialog[data-track=true] #body:not(:empty){position:sticky;bottom:0;padding:12px 0 4px;background:#1f2046;border-top:1px solid #ffffff20}
      #confirm{width:100%;font-size:16px}
      @media(min-width:760px){
        dialog{width:min(650px,86vw);padding:0 22px 22px}
      }
      #body{height:auto;max-height:none;overflow:visible;padding:2px 0}
      #status{color:#cbcbe3;font-size:14px;white-space:pre-line}
      #body .MPKT__edit{font-size:14px}
      #actions[hidden],[hidden]{display:none!important}
      #sentence{margin:14px 0 0;white-space:pre-line;overflow-wrap:anywhere;line-height:1.55;font-size:17px}
    `));
    const dialog = createElement('dialog');
    const header = createElement('header'), title = createElement('strong');
    const status = createElement('p'), choices = createElement('div'), body = createElement('div');
    choices.id='choices'; body.id='body'; status.id='status';
    status.setAttribute('role','status');
    title.id='title'; dialog.setAttribute('aria-labelledby','title');
    const button = (parent,text,fn) => {
      const b = createElement('button','',text);
      b.type='button';
      b.onclick = e => { if (e.isTrusted) fn(b); };
      parent.append(b);
      return b;
    };
    header.append(title);
    let finish;
    const done = button(header,'Done',()=>finish ? finish() : dialog.close());
    dialog.oncancel = event => { if (done.disabled) event.preventDefault(); };
    const sentence=createElement('div');
    sentence.id='sentence'; sentence.hidden=true;
    dialog.append(header,sentence,status,choices,body);
    root.append(dialog);
    for (const kind of ['keydown','keyup','keypress','pointerdown','click','touchstart','touchend']) {
      root.addEventListener(kind,e=>e.stopPropagation());
    }
    dialog.addEventListener('close',()=>{
      finish=null;
      done.textContent='Done';
      done.disabled=false;
      body.replaceChildren(); choices.replaceChildren(); status.textContent='';
      sentence.hidden=true; sentence.textContent='';
    });
    function showTracking(options,valid,save,onCount=()=>{},manual=false) {
      const update=()=>onCount(options.filter(w=>w.tracked).length);
      update();
      if (!options.length) {
        status.textContent='No dictionary words found here.';
        return;
      }
      // Tapping a checked entry stages a removal. Only Done commits it.
      const removals=new Map();
      const hint=()=>options.some(w=>w.tracked)
        ? 'Tap ✓ to mark for removal. Tap again to undo.'
        : 'Choose a word or kanji to track.';
      const updateDone=()=>{ done.textContent=removals.size ? 'Done ('+removals.size+')' : 'Done'; };
      status.textContent=hint();
      let pending=false, selection=0;
      function showTracked(btn,remove=false) {
        btn.dataset.tracked=remove?'remove':'true';
        btn.setAttribute('aria-pressed',String(!remove));
        const flag=btn.querySelector('.flag') || createElement('small','flag');
        flag.textContent=remove?'− Untrack':'✓ Tracked';
        if (!flag.parentNode) btn.append(flag);
      }
      finish=async()=>{
        if (pending) return;
        if (!removals.size || !valid()) return dialog.close();
        ++selection;
        body.replaceChildren();
        pending=done.disabled=true;
        status.textContent='Updating tracking in Migaku…';
        const entries=[...removals.keys()];
        const answer=await save({entries,tracked:false});
        pending=false;
        if (!valid()) return;
        done.disabled=false;
        entries.forEach((word,i)=>{
          if (!answer.ok && answer.flags?.[i]!==false) return;
          const btn=removals.get(word);
          word.tracked=false;
          removals.delete(word);
          delete btn.dataset.tracked;
          btn.querySelector('.flag')?.remove();
        });
        updateDone();
        update();
        if (answer.ok && !answer.syncPending) return dialog.close();
        status.textContent=answer.ok ? 'Untracked on this device. Sync is pending.' :
          answer.error || 'Could not verify tracking. Reopen Track to check.';
        dialog.scrollTop=0;
      };
      function select(word,btn) {
        if (!valid() || pending) return;
        const token = ++selection;
        const {dictForm,secondary} = word;
        for (const b of choices.querySelectorAll('button:not([data-tracked])'))
          b.setAttribute('aria-pressed',String(b===btn));
        body.replaceChildren();
        const label = dictForm + (secondary && secondary!==dictForm ? ' · ' + secondary : '');
        if (word.tracked) {
          if (!removals.delete(word)) removals.set(word,btn);
          showTracked(btn,removals.has(word));
          updateDone();
          status.textContent=removals.size ? 'Done will untrack the marked entries in Migaku. Tap again to undo.' : hint();
          return;
        }
        status.textContent = 'Track ' + label + ' in Migaku?';
        const confirm = button(body,'Track ' + label,async b=>{
          if (!valid() || pending || token!==selection) return;
          pending=done.disabled=b.disabled=true;
          b.textContent='Saving ' + dictForm + '…';
          status.textContent='Checking Migaku’s word list…';
          const answer = await save({entries:[word],tracked:true});
          pending=false;
          if (!valid()) return;
          done.disabled=false;
          if (token!==selection) return;
          body.replaceChildren();
          if (answer.ok) {
            word.tracked = true;
            showTracked(btn);
            update();
            status.textContent=answer.syncPending
              ? 'Tracked on this device · ' + label + '. Sync is still pending.'
              : '✓ Tracked · ' + label;
          } else {
            btn.setAttribute('aria-pressed','false');
            status.textContent=answer.error || 'Could not verify tracking. Reopen Track to check.';
          }
          if (dialog.scrollTop>0) dialog.scrollTop=0;
        });
        confirm.id='confirm';
      }
      // A missed sentence says nothing about which word was difficult.
      const words=options.filter(w=>!w.individual);
      const suggested=!manual && words.length===1 && words[0].target ? words[0] : null;
      let section;
      for (const word of options) {
        const group=word.individual ? 'Individual kanji' : word.target ? 'Target' : 'On this card';
        if (section!==group) {
          section=group;
          choices.append(createElement('div','section',section));
        }
        const b=button(choices,word.dictForm,btn=>select(word,btn));
        if (word.secondary && word.secondary!==word.dictForm) b.append(createElement('small','',word.secondary));
        if (word.tracked) showTracked(b);
        else if (word===suggested) select(word,b);
      }
    }
    return {dialog,title,sentence,status,choices,body,button,done,showTracking};
  }

  // Load just the selected card. Never infer a trackable word from its title or ID.
  async function collectionWords(channel) {
    const reply=data=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify(data)}));
    const unavailable=why=>reply({error:'Card unavailable. '+why});
    try {
      const input=JSON.parse(channel.dataset.selection);
      const view=input.detail && detailCard();
      const {id,deck}=view || input;
      const {path}=input;
      const valid=()=>{
        if (channel.dataset.cancel || location.pathname!==path ||
            !document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) return false;
        if (!input.detail) return /^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(path);
        const now=detailCard();
        return !!view && now?.id===id && now.deck===deck && now.fields===view.fields;
      };
      const app=document.getElementById('app')?.__vue_app__;
      if (!valid() || !app) return unavailable('Open Japanese Collection first.');
      if (!Number.isSafeInteger(id) || !id || !Number.isSafeInteger(deck)) return unavailable('Invalid card or deck ID.');
      const url=await studyModule();
      if (!url) return unavailable('Migaku’s card reader is still loading.');
      const {default:api}=await import(url);
      const user=app.config?.globalProperties?.$pinia?._s?.get('user');
      // A missing search result is inconclusive, including for mined cards.
      // Honor explicit locks and re-read the exact card before each save.
      let hit;
      try {
        const rows=await api.CardMgr_search({query:'',queryField:'',kind:'CARD_IDS',cardIds:[id],
          deckIds:[],typeIds:[],offset:0,limit:50,lang:'ja'});
        hit=rows?.find(r=>String(r.card?.cardId ?? r.card?.id)===String(id));
      } catch { /* Both deck types support direct lookup. */ }
      const c=hit?.card, course=hit ? hit.type==='CourseCard' : view?.course ?? input.course;
      const accessible=x=>x && !x.del && !x.seedDel && !x.isLocked &&
        (x.deckId==null || String(x.deckId)===String(deck)) && (!x.language || x.language==='ja');
      if (!valid()) return unavailable('Collection changed. Reopen Track.');
      if ((hit && (!accessible(c) || hit.isLocked)) || (course && !c?.isSample && user?.isFreeTrial))
        return unavailable('Migaku reports a locked, removed or moved card.');
      if ((view && course!==view.course) || (input.course && !course) || (hit && !course && hit.type!=='CustomCard'))
        return unavailable('The card type changed. Refresh Card stats.');

      // Exclude translations, notes, stories and media from the parser.
      const discard=['audio','video','images','svg','story','components','mnemonics','notes',
        'sentenceTranslation','literalTranslation','definitions','variants','charImage','fontImage','extraInfo'];
      let detail;
      try {
        detail=course ? await api.CardMgr_getCourseCard({id,x:true,discard}) : await api.CardMgr_get({id});
      } catch { return unavailable('Migaku could not read this card. Try opening its title.'); }
      if (!valid() || !detail || String(detail.id ?? detail.cardId)!==String(id))
        return unavailable('Migaku could not confirm the card ID.');
      if (!course && String(detail.deckId)!==String(deck))
        return unavailable('The deck no longer matches. Refresh Card stats.');
      if (!accessible(detail) || (course && !(detail.isLocked===false || detail.isLocked===0 || c?.isSample)))
        return unavailable('Migaku could not confirm access to this card.');
      function clean(raw) {
        if (typeof raw!=='string') return '';
        const tpl=document.createElement('template');
        tpl.innerHTML=raw.replace(/<br\s*\/?>|<\/(?:p|div|li)>/gi,' ');
        tpl.content.querySelectorAll('rt,rp,script,style,svg,iframe,object').forEach(n=>n.remove());
        return tpl.content.textContent.replace(/\[[^\]]*\]/g,'').replace(/\s+/gu,' ').trim().slice(0,1200);
      }
      const targets=new Set(), sentences=new Set();
      function collect(set,raw) {
        const value=clean(raw);
        if (/[\p{Unified_Ideograph}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(value)) set.add(value);
      }
      collect(targets,detail.targetWord || detail.char || c?.targetWord);
      collect(sentences,detail.sentence);
      if (!course && detail.fields) {
        let template=detail.cardType;
        const typeId=detail.typeId ?? detail.cardTypeId ?? c?.typeId;
        if (Array.isArray(detail.fields) && !template && typeId!=null) {
          try { template=await api.CardTypeMgr_get({id:typeId}); } catch { /* Word relations still work. */ }
        }
        for (const [key,field] of Object.entries(detail.fields)) {
          const spec=template?.fields?.[key];
          const labels=[key,...[spec,field].flatMap(f=>[f?.component,f?.name,f?.key,f?.type]),spec]
            .filter(x=>typeof x==='string').map(x=>x.toLowerCase().replace(/[\s_-]/g,''));
          const value=field?.value ?? field;
          if (labels.some(s=>/^(targetword|targetwords|word|vocabulary|単語|表現|zielwort)$/.test(s))) collect(targets,value);
          else if (labels.some(s=>/^(sentence|examplesentences?|context|sentencefield|例文|文|satz|beispielsatz)$/.test(s))) collect(sentences,value);
        }
      }
      if (!valid()) return unavailable('Collection changed. Reopen Track.');
      const {words,add,parse,individuals,resolve}=trackingWords();
      const relations=JSON.parse(input.relations || '[]');
      // Kanji Academy cards use char. Do not select a related compound in its place.
      const kanjiCard=course && detail.char && !detail.targetWord;
      // Keep the exact reading and part of speech when Migaku recorded a target.
      for (const [term,reading,pos,target] of relations) {
        if (target && !kanjiCard) add(term,reading,pos,{target:true});
      }
      if (!words.length && targets.size) await parse(api,[...targets],false,true);
      if (!sentences.size && !targets.size && !relations.length) collect(sentences,detail.primaryField || c?.primary || detail.title);
      await parse(api,[...sentences].slice(0,14));
      for (const [term,reading,pos,target] of relations) {
        if (!target && (reading || !words.some(w=>w.dictForm===term))) add(term,reading,pos);
      }
      if (view && !input.track) {
        // A raw phrase is safe for breakdown, never for a tracking save.
        for (const text of [...targets,...sentences]) {
          for (const [part] of text.matchAll(/\p{Unified_Ideograph}{1,10}/gu)) {
            if (!words.some(w=>w.dictForm.includes(part))) add(part,'','',{displayOnly:true});
          }
        }
        return reply({words});
      }
      if (!words.length) return reply({error:'No Japanese dictionary words found on this card.'});
      await individuals(api);
      const stamp=JSON.stringify([id,deck,course,[...targets],[...sentences]]);
      if (!valid() || (input.change && stamp!==input.stamp)) return unavailable('The card changed. Reopen Track.');
      const result=await resolve(api,{change:input.change},valid);
      reply(input.change ? result : {...result,id,deck,stamp,sentence:[...sentences].join('\n')});
    } catch { reply({error:'Could not verify this card or its tracking. Refresh Card stats and try again.'}); }
  }
  // SPDX-License-Identifier: GPL-3.0-only
  // Check a complete inflection against a known dictionary entry.
  // The small lists cover common verbs when a token has no detailed class tag.
  function verbForms() {
    const ichidan = new Set(('食べる 見る 見せる 見つける 見える 聞こえる 教える 覚える 忘れる 考える 感じる 信じる ' +
      '起きる 寝る 着る 似る 降りる 借りる できる 出来る 過ぎる 生きる 受ける 変える ' +
      '出る 出かける 入れる 開ける 閉める 始める 続ける 止める 決める やめる 捨てる あげる くれる 助ける ' +
      '答える 調べる 比べる 集める 付ける つける 疲れる 遅れる 逃げる 慣れる 別れる 落ちる 足りる ' +
      '伝える 迎える 触れる 知らせる 避ける 晴れる 消える 生まれる 負ける 見つめる 間違える 連れる').split(' '));
    const godanRu = new Set(('帰る 入る 走る 知る 切る 要る 取る 通る 乗る 作る 踊る 終わる 分かる わかる なる ' +
      'やる 頑張る 変わる 困る 触る 始まる 怒る 謝る 戻る 送る 泊まる 座る 残る 守る 降る 掛かる かかる ' +
      '被る 眠る 太る 断る 貼る 移る 止まる 上がる 下がる').split(' '));
    // Godan shifts in a / i / te / o / e order.
    const godanEnding={u:'う',k:'く',g:'ぐ',s:'す',t:'つ',n:'ぬ',b:'ぶ',m:'む',r:'る'};
    const rows = {
      う:['わ','い','って','お','え'], く:['か','き','いて','こ','け'], ぐ:['が','ぎ','いで','ご','げ'],
      す:['さ','し','して','そ','せ'], つ:['た','ち','って','と','て'], ぬ:['な','に','んで','の','ね'],
      ぶ:['ば','び','んで','ぼ','べ'], む:['ま','み','んで','も','め'], る:['ら','り','って','ろ','れ']
    };
    // Each pair maps a complete surface ending to its grammatical form.
    const polite = [
      ['ます','Polite'],['ました','Polite|Past'],['ません','Polite|Negative'],
      ['ませんでした','Polite|Negative|Past'],['ましょう','Polite|Volitional']
    ];
    const negative = [
      ['ない','Negative'],['なかった','Negative|Past'],['なくて','Negative|て-form'],
      ['ないで','Negative|ないで'],['なければ','Negative|Conditional ば']
    ];
    const desire = [['たい','Want to'],['たかった','Want to|Past'],['たくない','Want to|Negative'],
      ['たくなかった','Want to|Negative|Past'],['たくて','Want to|て-form']];
    // です adds politeness to ない and たい endings, including their past forms.
    for (const table of [negative,desire]) {
      for (const [end,tags] of table.slice()) {
        if (end.endsWith('い') || end.endsWith('かった')) table.push([end+'です',tags+'|Polite']);
      }
    }
    const auxiliaries = [
      ['いる','ている'],['いた','ている|Past'],['いて','ている|て-form'],['いれば','ている|Conditional ば'],
      ['て','ている (short)|て-form'],['くる','てくる'],['きた','てくる|Past'],
      ['きて','てくる|て-form'],['いく','ていく'],['いった','ていく|Past'],
      ['る','ている (short)'],['た','ている (short)|Past'],['ください','Request'],
      ['しまう','てしまう'],['しまった','てしまう|Past'],['しまって','てしまう|て-form'],
      ['おく','ておく'],['おいた','ておく|Past'],['おいて','ておく|て-form'],
      ['みる','てみる'],['みた','てみる|Past'],['みて','てみる|て-form'],
      ['くれ','てくれる|Request']
    ];
    // Only accept complete endings, including voiced forms such as 読んでもらった.
    for (const [plain,past,te,stem,neg] of [
      ['くれる','くれた','くれて','くれ','くれ'],['あげる','あげた','あげて','あげ','あげ'],
      ['もらう','もらった','もらって','もらい','もらわ']
    ]) {
      const label='て'+plain;
      auxiliaries.push([plain,label],[past,label+'|Past'],[te,label+'|て-form']);
      for (const [end,tags] of polite) auxiliaries.push([stem+end,label+'|'+tags]);
      for (const [end,tags] of negative) auxiliaries.push([neg+end,label+'|'+tags]);
    }
    for (const [prefix,label] of [['い','ている'],['','ている (short)'],['き','てくる'],['いき','ていく'],['しまい','てしまう'],['おき','ておく'],['み','てみる']]) {
      for (const [end,tags] of polite) auxiliaries.push([prefix+end,label+'|'+tags]);
    }
    for (const [end,tags] of negative) {
      auxiliaries.push(['い'+end,'ている|'+tags],[end,'ている (short)|'+tags],
        ['こ'+end,'てくる|'+tags],['おか'+end,'ておく|'+tags]);
    }
    for (const [end,tags] of desire) auxiliaries.push(['み'+end,'てみる|'+tags]);

    // Match the whole construction before interpreting either negative.
    // なくてはいけない and てはいけない have opposite meanings.
    const restriction=/^(?:(?:いけ|なら)(?:(?:ない|なかった)(?:です)?|ぬ|ん)|(?:いけ|なり)ません(?:でした)?|いかん|(?:だめ|ダメ|駄目)(?:だ|です|だった|でした)?)$/u;
    const permission=/^(?:(?:いい|良い|よかった|良かった|かまわない|かまわなかった)(?:です)?|かまいません(?:でした)?|大丈夫(?:だ|です|だった|でした)?)$/u;
    function meaning(label,link,end) {
      const polite=/(?:です|でした|ません)$/u.test(end);
      const past=/(?:かった(?:です)?|だった|でした)$/u.test(end);
      return label+'|'+link+' + '+end+(polite?'|Polite':'')+(past?'|Past':'');
    }
    function obligation(end,suru=false) {
      const must=end.match(/^(なければ|なくては|ないと|なきゃ|なくちゃ|なけりゃ)(.+)$/u);
      if (must && restriction.test(must[2])) return meaning('Must',must[1],must[2]);
      if (!suru && /^ねばな(?:ら(?:ない|なかった|ぬ|ん)|りません(?:でした)?)$/u.test(end))
        return meaning('Must','ねば',end.slice(2));
      const optional=end.match(/^(なくても?|ないでも?|なくたって)(.+)$/u);
      if (optional && permission.test(optional[2]) &&
          (optional[1].endsWith('も') || !/^(?:よ|良)かった/u.test(optional[2])))
        return meaning("Don't have to",optional[1],optional[2]);
      if (/^ないで(?:ください|下さい)$/u.test(end)) return 'Negative|Request';
      // The short forms can also be literal conditions. Do not assume a duty.
      if (/^(?:なきゃ|なくちゃ|なけりゃ)$/u.test(end)) return 'Conditional (short)|'+end;
    }
    function modal(surface,neg,te,suru) {
      if (surface.startsWith(neg)) {
        const result=obligation(surface.slice(neg.length),suru);
        if (result) return result;
      }
      if (suru && surface.startsWith(neg.slice(0,-1)+'せねば'))
        return obligation(surface.slice(neg.length));
      if (!surface.startsWith(te.slice(0,-1))) return;
      const link=te.at(-1), short=link==='で'?'じゃ':'ちゃ';
      const tail=surface.slice(te.length-1);
      for (const join of [link+'は',short]) {
        if (tail.startsWith(join) && restriction.test(tail.slice(2)))
          return meaning('Must not',join,tail.slice(2));
      }
      if (!surface.startsWith(te)) return;
      const rest=surface.slice(te.length);
      const mo=rest.startsWith('も');
      const end=mo ? rest.slice(1) : rest;
      // てよかった often means “glad I did”, with no permission involved.
      if (permission.test(end) && (mo || !/^(?:よ|良)かった/u.test(end)))
        return meaning('OK to',link+(mo?'も':''),end);
      // Keep the auxiliary visible in longer forms such as ておかないといけない.
      for (const [prefix,tag] of [['おか','ておく'],['い','ている'],['しまわ','てしまう'],['こ','てくる'],['いか','ていく']]) {
        if (!rest.startsWith(prefix)) continue;
        const result=obligation(rest.slice(prefix.length));
        if (result) return 'て-form|'+tag+'|'+result;
      }
    }

    function base(lemma, pos) {
      if (!/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]{2,30}$/u.test(lemma)) return;
      const tag=pos.trim().toLowerCase();
      if (tag && !/^(?:動詞|verb|v|v1|v5[ukgstnbmr]?|vk|vs)(?:$|[-: ,・])/u.test(tag)) return;
      const root=lemma.slice(0,-1), last=lemma.at(-1);
      // Reject incompatible parts of speech and conjugation classes.
      if (/(?:^|,)\s*(?:noun|名詞|adjective|形容詞|助詞|助動詞)/.test(tag)) return;
      if ((/^vk/.test(tag) && !['くる','来る'].includes(lemma)) ||
          (/^vs/.test(tag) && !lemma.endsWith('する')) ||
          (/^v[15]|[一五]段/.test(tag) && /(?:する|^来る|^くる)$/.test(lemma))) return;
      const known=ichidan.has(lemma) || godanRu.has(lemma);
      if (!tag && !known && !/^(?:行く|来る|する|聞く|書く|歩く|泳ぐ|遊ぶ|読む|飲む|思う|言う|買う|会う|使う|話す|待つ|持つ|死ぬ)$/.test(lemma)) return;
      // stem, negative stem, te-form, volitional, conditional, causative, (ra)reru, godan potential
      if (lemma==='する' || /^(?:[\p{Unified_Ideograph}々]{2,}|[ァ-ヺ][ァ-ヺー]{1,9})する$/u.test(lemma)) {
        const n=lemma.slice(0,-2);
        return ['し','し','して','しよう','すれば','させ','され'].map(s=>n+s);
      }
      if (lemma==='来る' || lemma==='くる') return lemma==='来る'
        ? ['来','来','来て','来よう','来れば','来させ','来られ']
        : ['き','こ','きて','こよう','くれば','こさせ','こられ'];
      // Avoid homophonous kana-only stems and exceptional conjugations.
      if (!/\p{Unified_Ideograph}/u.test(lemma) && !known && !['いく','いう'].includes(lemma)) return;
      if (/(?:する|ずる|問う|請う|乞う|有る|在る|下さる|仰る|為さる|御座る|いらっしゃる)$/.test(lemma)) return;
      const one=ichidan.has(lemma) || /^v1\b|一段/.test(tag);
      const five=godanRu.has(lemma) || /^v5|五段/.test(tag);
      if (one && five) return;
      if (tag.startsWith('v5') && godanEnding[tag[2]] && godanEnding[tag[2]]!==last) return;
      if (one) {
        if (last!=='る') return;
        return [root,root,root+'て',root+'よう',root+'れば',root+'させ',root+'られ'];
      }
      if (last==='る' && !five) return;
      const row=rows[last];
      if (!row) return;
      const [a,i,regular,o,e]=row;
      const te=/(?:行く|いく)$/.test(lemma) ? 'って' : regular;
      return [i,a,te,o+'う',e+'ば',a+'せ',a+'れ',e].map(s=>root+s);
    }

    return function match(lemma, pos, surface) {
      // Reuse a verified complete inflection, including a contracted auxiliary.
      // Leave negative なくても and permissions such as てもいい intact.
      if (/[ただ]ら$/u.test(surface)) {
        const tags=match(lemma,pos,surface.slice(0,-1));
        if (tags?.at(-1)!=='Past') return;
        tags[tags.length-1]=tags.includes('Negative') ? 'Conditional たら' : 'たら-form';
        return tags;
      }
      if (/[てで]も$/u.test(surface)) {
        const tags=match(lemma,pos,surface.slice(0,-1));
        if (tags?.at(-1)==='て-form') return [...tags,'ても'];
      }
      // たり / だり attaches to the complete た-form, including auxiliaries.
      // It does not itself put the sentence in the past. Only a following
      // する can supply tense here, e.g. 読んでいたりした.
      const listing=surface.match(/[ただ]り(する|して|した|します|しました|しない|しなかった|している|していた|してる|してた)?$/u);
      if (listing) {
        const tags=match(lemma,pos,surface.slice(0,listing.index+1));
        if (tags?.at(-1)!=='Past' || tags.includes('たり-form')) return;
        tags[tags.length-1]='たり-form';
        const ending=listing[1];
        if (ending) {
          tags.push('する');
          if (ending!=='する') tags.push(...match('する','vs',ending));
        }
        return tags;
      }
      const parts=base(lemma,pos);
      if (!parts) return;
      if (surface===lemma) return ['Plain'];
      const [stem,neg,te,volitional,conditional,cause,voice,potential]=parts;
      // Check the entire candidate. No longest-prefix fallback on an unfamiliar ending.
      function inflect(stem,neg,te) {
        const past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た');
        if (surface===te) return 'て-form';
        if (surface.length>=neg.length+3) {
          const result=modal(surface,neg,te,lemma.endsWith('する') && neg===parts[1]);
          if (result) return result;
        }
        // ちゃう / ちまう follow て. Their voiced counterparts follow で.
        const contracted = te.endsWith('で') ? ['じゃ','じま'] : ['ちゃ','ちま'];
        for (const prefix of contracted) {
          const short=te.slice(0,-1)+prefix;
          if (!surface.startsWith(short)) continue;
          const suffix=surface.slice(short.length);
          if (suffix==='う') return 'て-form|てしまう (short)';
          if (suffix==='った') return 'て-form|てしまう (short)|Past';
          if (suffix==='って') return 'て-form|てしまう (short)|て-form';
        }
        if (surface===past) return 'Past';
        for (const [start,table] of [[stem,polite],[neg,negative],[stem,desire],[te,auxiliaries]]) {
          if (!surface.startsWith(start)) continue;
          const found=table.find(([end])=>surface===start+end);
          if (found) return (table===auxiliaries ? 'て-form|' : '')+found[1];
        }
      }
      if (!lemma.endsWith('する') && surface.startsWith(stem+'もし')) {
        const ending=surface.slice(stem.length+2);
        const emphatic=[...negative,...polite].find(([s,tags])=>s===ending && tags.includes('Negative'));
        if (emphatic) return ['Stem','も + する',...emphatic[1].split('|')];
      }
      const imperative=lemma.endsWith('する') ? stem+'ろ' :
        lemma==='来る' || lemma==='くる' ? neg+'い' : stem===neg ? stem+'ろ' : conditional.slice(0,-1);
      if (surface===imperative) return ['Imperative'];
      if (surface===volitional) return ['Volitional'];
      if (surface===conditional) return ['Conditional ば'];
      if (surface===stem+'ながら') return ['ながら'];
      const plain=inflect(stem,neg,te);
      if (plain) return plain.split('|');
      // Only godan verbs have this distinct potential. 稼ぐ → 稼げる then
      // inflects like an ichidan verb. The bare e-stem is still a command.
      if (potential && surface.startsWith(potential) && !ichidan.has(potential+'る') &&
          /\p{Unified_Ideograph}/u.test(lemma)) {
        if (surface===potential+'る') return ['Potential'];
        if (surface===potential+'れば') return ['Potential','Conditional ば'];
        const more=inflect(potential,potential,potential+'て');
        if (more && !more.startsWith('Want to')) return ['Potential',...more.split('|')];
      }
      // Mark the *ending*, never infer passive, potential or honorific meaning.
      const voiceForm=(voice===stem+'られ' || lemma==='くる') ? 'られる' : 'れる';
      for (const [derived,label] of [[cause,'Causative'],[cause+'られ','Causative|られる'],
          [voice,voiceForm]]) {
        if (!surface.startsWith(derived)) continue;
        if (surface===derived+'る') return label.split('|');
        const more=inflect(derived,derived,derived+'て');
        if (more) return [...label.split('|'),...more.split('|')];
      }
    };
  }

  // Preserve token offsets in the original line. Never combine separate fields,
  // hidden answers, furigana or the headword and its example sentence.
  function visibleVerbLines(root, includeKanji = false) {
    const lines=[];
    let line;
    function walk(node,owner) {
      if (lines.length>24) return;
      if (node.nodeType===3) {
        const value=node.nodeValue.replace(/[\u200b\u2060\ufeff]/g,'');
        if (!value || (!line && !value.trim())) return;
        if (!line) { line={text:'',tokens:[]}; lines.push(line); }
        if (line.text.length>500) return;
        if (owner) {
          const last=line.tokens.at(-1);
          if (last?.owner===owner) last.end+=value.length;
          else {
            const d=owner.dataset;
            line.tokens.push({owner,start:line.text.length,end:line.text.length+value.length,
              lemma:d.mgkTerm.trim(),pos:d.mgkPartOfSpeech || ''});
          }
        }
        line.text+=value;
        return;
      }
      if (node.nodeType!==1 || node.matches('rt,rp,style,script,svg')) return;
      if (node.matches('br,button,input,textarea,select')) { line=null; return; }
      // Hidden pitch/reading ornaments inside a token are not field breaks.
      if (node.matches('[hidden],[aria-hidden=true]')) { if (!owner) line=null; return; }
      const style=getComputedStyle(node);
      if (style.display==='none' || style.visibility!=='visible' || style.opacity==='0') { if (!owner) line=null; return; }
      const token=node.hasAttribute('data-mgk-term') ? node : owner;
      const block=!token && /^(block|flex|grid|list-item|table-cell)$/.test(style.display);
      if (block) line=null;
      for (const child of node.childNodes) walk(child,token);
      if (block) line=null;
    }
    walk(root);
    return lines.slice(0,24).filter(l=>l.text.length<=500 && (includeKanji || /[ぁ-ゖ]/.test(l.text))).map(line=>{
      // Plain-text cards can also contain Migaku's inline kanji[reading].
      const ruby=/(?<=\p{Unified_Ideograph})\[[ぁ-ゖァ-ヺー]+\]/gu;
      if (line.text.includes('[')) {
        for (const token of line.tokens) {
          token.start=line.text.slice(0,token.start).replace(ruby,'').length;
          token.end=line.text.slice(0,token.end).replace(ruby,'').length;
        }
        line.text=line.text.replace(ruby,'');
      }
      return line;
    });
  }

  // Plain-text fields sometimes have no rendered tokens. Ask the same local
  // Japanese parser as Track, only on demand. Accept a tokenization only when
  // the surfaces reproduce the visible line character for character.
  async function parseVerbLines(channel) {
    const reply=lines=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify({lines})}));
    try {
      const {texts}=JSON.parse(channel.dataset.selection);
      const url=await studyModule();
      if (!url || channel.dataset.cancel) return reply([]);
      const {default:api}=await import(url);
      if (channel.dataset.cancel) return;
      const groups=await api.EnhancedTokenProcessor_getEnhancedTokenMany({lang:'ja',texts,config:{cnCharPref:null}});
      const lines=texts.map((text,i)=>{
        const tokens=groups[i];
        if (!Array.isArray(tokens)) return [];
        for (const get of [t=>t.text,t=>t.surface,t=>t.tokenData?.text,t=>t.tokenData?.surface,t=>t.token]) {
          const parts=tokens.map(get);
          if (!parts.every(s=>typeof s==='string' && s.length) || parts.join('')!==text) continue;
          let end=0;
          return tokens.map((t,j)=>{
            const start=end;
            end+=parts[j].length;
            const wi=t.wordInfo, terms=t.tokenData?.terms;
            const term=terms?.length===1 ? terms[0] : null;
            return {start,end,lemma:wi?.dictForm || term?.term || '',pos:wi?.partOfSpeech || term?.pos || ''};
          });
        }
        return [];
      });
      reply(lines);
    } catch { reply([]); }
  }

  // Keep the index as a single string. No stream APIs are needed in the
  // userscript sandbox. Split only the rows needed by this card.
  function verbLexicon() {
    return "\nア sイサツ sイデンティファイ sイドリング sイブ sウトクライ sウトプット sウフヘーベン sキアキ sクセス sクセプト sクセラレイト sクセラレート sクティベート sクビ sクロコルドン sグリー sサイン sシスト sシッダイズ sタック sダプト sッピール sップ sップス sップデート sップリケ sップロード sテンド sディクト sドバイス sドヴァイス sナウンス sピール sピールズ sプライ sプリケ sプローチ sペンド sマルガメート sミューザン sメリカナイズ sライメント sラインメント sルバイト sレインメント sレンジ sロケート sンガジェ sンコール sンザイレン sンシン sンソク sンマ sース\nイ sイワケ sグノア sケズ sシキ sタク sタズラ sデアル sディア sミ sメチェン sメージ sメーヂ sルミネーティング sンキョ sンクリメント sンクルード sンサート sンストゥール sンストール sンスパイアー sンスペクト sンタビュウ sンタビュー sンタラクション sンタラプト sンタヴュー sンターラクション sンターラプト sンチキ sンテグレイト sンテグレート sンデキシング sンバイ sンフォーム sンプット sンプリメント sンプルーブ sンポート\nウ sィンク sインク sイービング sェィヴ sェイブ sェイヴ sェーブ sェーヴ sエス sエーブ sエーヴ sォッチ sオッチ sコノィエ sコノイエ sワキ sワサ sンヌン\nエ sキサイト sキップメント sクステンション sクストラクト sコ sスカレート sスケープ sスコート sッチ sディティング sミュレート sラー sレクト sンコ sンシュウ sンジョイ sンスト sントリ sントリー sンパワメント sンパワーメント sンリッチ\nオ sウバ sウヴァ sエツ sオヨロコビ sシッコ sシャレ sッケ sッケー sナ sナニー sフ sファー sプティマイズ sペ sミット sン sンエア sンエアー sンブ sーガナイズ sーケイ sーケー sーソライズ sーダ sーダー sーバ sーバー sーバーシュート sーバーヒート sーバーライト sーバーライド sーバーラップ sーバーラン sープン sーリョー sーヴァ sーヴァー sーヴァーラップ\nカ sイカク sイケイ sイゼン sイホー sイヤク sウタウ sウンセリング sウンターバランス sウント sキコ sクゴ sケヒキ sゲン sスタマイズ sセキ sッコ sッティング sット sットウ sップリング sツアゲ sツト sツドウ sテゴライズ sバー sプリング sムバック sムフラージュ sモフラージュ sラメリゼ sリキュース sレイスキー sンケイ sンケー sンゲキ sンシャ sンジン sンチョー sントク sンニング sンパ sンパイ sヴァ sヴァー sーブ sール sーヴ\nガ sイド sッテン sマン sード\nキ sス sゼツ sック sッス sツス sノボリ sハツ sャッチ sャプチャ sャプチャー sャラメリゼ sャンセル sャンプ sヤンプ sョウジュ sョウセイ sョヒ sョーギ sョードー sョーフ sンク sンチョー sープ\nギ sックリ sマン\nク sウシュウ sッキン sッキング sラウニング sラスタリング sラッキング sラッシュ sラッシュド sラッド sリア sリアー sリエイト sリエート sリック sリツク sリヤ sリヤー sリンチ sリーニング sリーブ sロウ sロス sローズ sローニング\nグ sラインド sラデュエート sリル sルーピング sレイイシュ sレップ\nケ sァ sア sアー sイコ sイゾク sイタイ sイベツ sイレン sガ sッコン sッサイ sレケレ sンエツ sンカ sンソン sータイ sーベツ\nゲ sッツ sット sンメツ\nコ sウソク sウリュウ sクハク sコロ sスプレ sピイ sピペ sピー sミット sミニケーション sミュニケーション sミュニケート sメンツ sメント sラボ sラボレーション sラージュ sレクト sロナイズ sンサバティズム sンティニュー sンデンス sントロール sントロールズ sンバート sンパイル sンパレータ sンプリート sンプレッション sーキング sーチ sーティング sーデ sーディネイト sーディネート sーフン sール sールズ\nゴ sウチン sウル sタゴタ sーカン sール\nサ sイク sイクリング sイクル sイソク sイン sカダチ sシオサエ sジェスト sタ sボタージュ sポート sルベージ sンセイ sンプリング sーキュレート sーティフィケート sービス sーブ sーヴィス\nザ sゼン sットー sンキ sンゲ\nシ sェーク sカト sゴト sッケイ sット sッパイ sップ sツレイ sツレン sフト sミュレーション sミュレート sャウト sャセイ sャットアウト sャットダウン sャッフル sャトリング sャフル sャント sャンプー sュウリ sュミレーション sュート sョッピング sョーアップ sョート sョートカット sョーバイ sロクロ sワヨセ sンクロ sンクロナイズ sンボライズ sンボー sード sール\nジ sェネレイション sェネレーション sェネレート sギ sマン sャグリング sャスティファイ sャッグル sャッジ sャマ sャンケン sャンプ sョイント sョギング sョーバ sヨイント sラーレ\nス sィッチ sィブル sィング sイッチ sイッチバック sイッチング sイツチ sイブル sイング sイープ sウィッチ sウィンギング sウィング sカウト sキップ sキツプ sキミング sキャン sクイズ sクラップ sクロール sクープ sケッチ sケープ sケーリング sコアリング sコーピング sタッフィング sタンバイ sタート sダレ sティ sテイ sテップ sテツプ sテー sトック sトップ sトライピング sパイ sパイク sパーク sパート sピン sピーチ sピードアップ sプリット sプリツト sプレィ sプレイ sプレー sペクトラム sポイル sポイルズ sポーツ sマッシュ sマッシング sムージング sライス sライディング sライド sリスリ sリップ sリッポン sローダウン sーパーバイズ sーパーヴァイズ\nズ sル sーム\nセ sイカツ sイケイ sイバイ sイブ sイヴ sキバライ sキバラヒ sックス sッティング sット sットアップ sツト sレクト sンガク sンタク sンタリング sンダツ sンテイ sンバツ sーキ sーブ sールス sーヴ\nゼ sイタク sッコウ sネレーション sータク\nソ sウクワツ sウゴウ sッコー sテー sフィスティケイト sフィスティケート sーティング sート\nタ sイアタリ sックル sッチ sッピン sッピング sテノリ sンギング sンテー sンニング sーン\nダ sイアル sイエット sイジェスト sイビング sイブ sイヤル sイヴ sイヴィング sウン sウンロード sッキング sッコ sッシュ sツモー sビング sラク sンス sンピング sンプ sーシ\nチ sェインジ sェック sェックアウト sェンジ sェンジズ sエック sクテン sクデン sソー sャイク sャッキング sャット sャップ sャランケ sャレンジ sャージ sャーター sャーム sュウ sュウシャ sュウタイ sュー sューニング sューンナップ sョイス sョウシュウ sョウダイ sョップ sョンボ sーク\nツ sイート sギハギ\nテ sイクアウト sイクオフ sイコウ sイスティング sキトウ sキトー sコイレ sスツ sスト sッパイ sル sルネット sークアウト sースティング sーピング\nデ sィスカウント sィスカッション sィファイン sィベート sィペンド sイト sキャンティング sコボコ sコーディング sコード sザイン sジケート sスカッション sッサン sディケート sバッグ sビュウ sビュー sビユー sファイン sフォルメ sフラグ sフレート sプロイ sモ sモンストレイション sモンストレーション sリバー sンワ sヴュー sート\nト sウブン sス sッピング sツピング sライ sラバース sラバーユ sランスファー sリミング sリートメント sレース sレード sレーニング sンズラ sンチヤク sンネル sーサク sータル\nド sタキャン sッキリ sッキング sライブ sライヴ sラグ sラッグ sラポジ sリブル sロップ sロップアウト sープ\nナ sカヌキ sットク sデナデ sビ sミダ sリッシュ sンパ sヴィ\nヌ sリヌリ\nネ sグレクト sトサ sンブツ sーミング\nノ sオト sッキング sック sックアウト sックダウン sベライズ sミネイト sミネート sヴェライズ sート sーマライズ\nハ sイキ sイキュー sイキング sイジャック sイライト sグ sッグ sッスル sッテン sップン sナウタ sナシ sミガキ sミング sメハメ sリコ sンチング sンティング sント sンブル sンラン sーモナイズ\nバ sイト sイパス sウンド sクシン sクハツ sクロ sスケ sスケット sック sックアップ sックアツプ sッティング sツク sランス sリスト sンザイ sンザーイ sント sンドル sーゲン sースト sーベキュー\nパ sケ sス sック sッケージ sット sトロール sラフレーズ sラメタライズ sレード sン sンク sンチ sージ sーソナライズ\nヒ sイキ sコー sッツ sット sバク sンシュク\nビ sジュアライズ sックリ sツクリ sバーク sブラート sョーキ sンボー\nピ sックアップ sッチング sラミッディング sンハネ sーアール sーリング sール\nフ sァイナライズ sァイナランズ sァイリング sァイル sァウル sァクス sァクタリング sァック sァックス sァンブル sァール sアイル sアックス sィックス sィッツ sィット sィニッシュ sィルタリング sィーチャー sィーチュア sィードバック sィーバー sィーヴァー sイット sウイン sェイシング sェラ sェーシング sォロー sォーカス sォーマット sォール sオロー sオーマット sライト sランベ sリーズ sルスイング sンパツ\nブ sックマーク sラッシング sリッジ sリッヂ sリンク sリーフ sリーフィング sレゼント sレンド sレーク sロウ sロック sロツク sロー sロードキャスト sンラン sート\nプ sッシュ sラス sラニング sランニング sリインストール sリンツ sリント sレイ sレインストール sレエントリー sレス sレゼンテーション sレゼント sレッシング sレビュー sレー sログラミング sログラム sロッティング sロット sロツテイング sロツト sロテクト sロテスト sロデゥース sロデュース sロポーズ sロモート sール\nヘ sキエキ sタ sタッピ sッジ sッディング sディング sンタイ sンレイ\nベ sンキョー\nペ sアリング sイ sイント sーシング\nホ sイップ sイツプ sウコウ sカク sッピング sップ sテイ sニュウ sバリング sフク sワイトニング sンロウ sームステイ sームステー sールディング sールディングズ\nボ sイコット sイル sンディング sーク sーコー sーリング\nポ sイ sシェ sジショニング sジションニング sップ\nマ sイナス sインスイーパ sエオキ sサツ sジギレ sスキング sスタベーション sスター sスターベーション sタギキ sタタキ sッサージ sッチ sッチング sップ sドル sネ sネージ sバタキ sヒ sビキ sリアージュ sンエン sンセー sーキング sーク sージ\nミ sカタ sキシング sス sスクラシファイド sスプリント sスリード sソギ sックス sツクス sート\nム sンチュ\nメ sイク sイル sイワク sインテナンス sェル sッキ sツキ sモ sンテナンス sンワリ sーキャップ sーク sール sーワク\nモ sウロク sディファイ sニター sノ sンタージュ\nヤ sケド sユ sリクリ sリトリ\nユ sウカイ sーワク\nヨ sウショク sコノリ sコバイ sリミチ sーイ sーゴ sーロッパナイズ\nラ sイセンシング sクガキ sッピング sップ sミネート sン sンキング sンク sンシッド sンダマイズ sンディング sンボウ\nリ sアライズ sカバリ sカバリィ sカバリー sカバー sカヴァリー sクエスト sクルート sコイル sコン sコンファーム sコール sサイクル sサイズ sサーチ sザーブ sザーヴ sジェクト sスコアリング sスト sストア sストラ sスペクト sセット sタイア sタイヤ sターン sダイヤル sダイレクト sチャージ sデザイニング sデザイン sニュアル sニューアル sハビリ sバイバル sバウンド sバビリー sバンド sバース sビュー sビルト sビルド sピ sピート sファイン sフィニッシュ sフォーム sフレイン sフレッシュ sフレーン sプ sプリント sプレイ sプレー sプレース sベンジ sホーム sポート sマスター sメイク sメーク sユース sライト sラックス sランキング sリース sリーフ sレー sロード sンク sンクス sンス sヴァイバル sヴァイヴァル sヴェンジ sヴュー sーク sース sード sーリング\nル sポ\nレ sイアウト sイプ sキシカライズ sクチャー sクチュア sコグナイズ sコーディング sシーブ sジスタンス sジスト sス sスペクト sヂスタンス sッカー sビュー sピート sポート sリーズ sンサ sンタル sンタルズ sヴゥー sヴュー sヴユー\nロ sギング sシュツ sス sッキン sッキング sック sツク sビング sン sーカライズ sースト sード sーマナイズ sーミング sーリング sール\nワ sイプアウト sインドアップ sックス sッチ sツクス sリツギ sルノリ sルフザケ sープ\nヴ sィジュアライズ sィブラート sィヴラート\n一 s任 s喝 s報 s変 s定 s巡 s座 s戦 s所 s括 s掃 s揖 s撃 s擲 s新 s暼 s服 s望 s決 s目 s睡 s瞥 s礼 s笑 s緒 s緖 s考 s致 s見 s覧 s言 s読 s貫 s蹴 s転 s閃 s顧 s驚\n万 s化 s引 s才 s歳\n丈 s量\n三 s唱 s嘆 s思 s振 s歎 s省 s転\n上 iがり掛け iがり詰め gがり込む iがり込め gがる iげ iげ掛け iげ連ね gす iせ iり出 iり掛け gり歩く gり移る iり詰め gる s下 s京 s伸 g向く s向 s告 g回る s場 s塗 s奏 s市 s府 g廻る s接 g擦らす g擦る i放れ s昇 s映 s書 s木 s梓 s洛 s演 s申 s疏 s程 s納 s船 s蔟 s覧 s訴 s述 s達 s陸\n下 gがる iげ gげ止まる gげ渋る gげ渡す gげ込む gさる iされ gす iり gり付く iり掛け gり歩く gり着く gり立つ gる gろし取る gろす s乗 s付 i卑 g向く s向 s命 s問 g回る s垂 s城 s塗 s天 s宿 s山 s座 g廻る s手 g押す g掛かる s書 s校 s獄 s痢 s知 g種張る s船 s艦 s落 s行 s見 s請 s賜 s車 s達 s野 s阪 s附 s降 s馬\n不 s倫 s参 s夜 s承 i貞 s貞寝 g貞腐る i貞腐れ s足\n与 iえ gえ去る gえ合う gえ返す gり知る gる g太る s薬\n世 i慣れ s襲 s話 i離れ i馴れ\n両 s分 s割 s断 s替 s立\n並 iび出 gび囃す gび座る gび建つ iび据え iび換え iび替え gび立つ gび行う iび連ね gび進む gぶ iべ iべ上げ iべ代え iべ入れ gべ合う iべ変え gべ尊ぶ gべ打つ iべ挙げ iべ掛け iべ換え iべ替え gべ替わる gべ直す gべ祭る iべ立て gべ返る iべ重ね gべ飾る iみ居 gみ立つ gみ重なる s列 i外れ s存 s座 s称 s立 s置 s航 s行 s走 s進\n中 s休 s傷 s和 s座 s断 s次 s止 s毒 s略 s絶 s継 s耕 s退\n丸 gまる iめ gめ延ばす gめ括る gめ込む iめ込め s寝 s干 s染\n丹 s精\n主 gる s催 s働 s動 s唱 s宰 s導 s張 s演 g立つ s管\n乖 s離\n乗 iせ iせ代え iせ変え iせ替え gっかる iっけ gらす gり上がる iり上げ iり付け iり代え gり入る iり入れ gり出す iり出で iり分け gり切る gり取る gり合う gり合わす iり合わせ gり回す iり変え gり変わる gり外す gり崩す gり廻す gり慣らす iり抜け iり捨て gり掛かる iり掛け iり換え gり放す gり放つ iり替え gり替わる iり棄て gり歩く iり比べ iり沈め gり潰す iり疲れ gり移す gり移る gり組む gり継ぐ iり超え iり越え gり越す gり踊る gり込む iり進め gり過ごす iり違え gり馴らす gる s務 s算 s船 s艦 s車 s降 s除 s馬\n乘 gる\n乙 s駁\n九 s拝\n乞 iい受け iい求め iい請け gう\n乱 gす iれ iれ出 gれ合う gれ咲く iれ崩れ gれ打つ gれ掛かる iれ掛け gれ散る gれ浮く gれ狂う gれ立つ gれ舞う gれ飛ぶ gれ騒ぐ s伐 s作 s入 s売 s妨 s射 s心 s打 s掘 s暴 s獲 s用 s発 s立 s舞 s読 s費 s造 s酔 s闘\n乳 s化 g繰る\n乾 gかす gき上がる gく gし固まる gし殺す gす iび i g上がる g反る s固 s杯 i涸び s溜 s燥 s留 s盃\n亀 s裂\n亂 s暴\n了 gう iえ s察 s得 s承 s知 s簡 s見 s解\n予 s告 s報 s定 s察 s想 s感 s断 s期 s洗 s測 s熱 s知 s示 s約 s納 s習 s見 s覚 s言 s防\n争 gい合う iい疲れ gい読む gう s奪 s覇 s論 s議 s闘\n事 iえ i切れ g変わる i寄せ g故る g欠く i足り\n二 s乗 s盗 s転\n云 iい伏せ iい伝え gい切る gい募る gい取る gい古す gい合う gい寄る gい張る iい当て iい捨て iい換え gい放つ iい棄て gい残す gい渡す gい澱む iい知れ gい継ぐ iい聞かせ iい聴かせ gい表わす gい触らす iい逃れ gう gわす s云 s為\n互 s生 s訓 s評 s選\n亘 gる\n亙 gる\n亜 gぐ\n亡 gくす gくなす gくならす gくなる iび gび去る gぶ gぼす s佚 s命 s失\n亢 s奮 s進 s陽\n交 gう iえ iえ用い gざる gじり合う gじる iぜ iぜ合わせ gぜ返す gわし合う gわす iわり乱れ gわり合う gわる s付 s代 s会 s信 s叉 s合 s尾 g尾む s差 s戦 s接 s換 s易 s替 s歓 s流 s渉 s用 s綏 s迭 s通 s遊 s配 s錯 s闘 s際 s雑 s驩\n亨 iけ s有\n享 iけ s受 s有 s楽\n京 s進\n人 s選 s集 i馴れ\n仄 gめかす gめく s聞\n仆 gす iれ\n介 s入 s助 s在 s意 s抱 s立 s護 s錯\n从 gう\n仏 s参\n仕 iえ gる g上がる i上げ s事 i付け i入れ g出かす g出す i分け s分 g切り直す g切る s合 i向け s官 s度 i懸け g掛かる i掛け i替え s末 i止め g残す i留め i立て g立て上がる i立て上げ i立て替え g立て直す g組む i舞い掛け g舞い込む g舞う s訳 g込む g返す s送 g送る s進 i遂げ\n他 s出 s界 s薦 s行 s言\n付 gき出す iき初め gき合う gき合わす iき合わせ gき従う iき掛け gき添う gき纏う gき纏わる gき纒う gき随う gく gけさす iけ gけ上がる iけ下げ gけ倦む gけ入る gけ出す iけ加え gけ加わる gけ合う iけ合わせ gけ回す gけ変わる iけ延び gけ廻す gけ怠る iけ掛け iけ揃え gけ放す iけ替え iけ添え gけ狙う gけ直す gけ落とす gけ足す gけ込む s与 s会 s保 s加 s合 s和 s嘱 s属 s帯 s従 s番 s着 s置 s言 s託 s記 s設 s議 s載 s録 s随\n代 iえ gわり合う gわる s任 s位 s作 s入 s参 s弁 s払 s拝 s書 s替 s決 s理 s用 s筆 s納 s置 s署 s行 s表 s襲 s言 s診 s読 s講 s謝 s議 s辨 s辯 s願 s香 s駐\n令 s達\n以 gつ\n仮 gす s作 s借 s定 s封 s想 s托 s授 s植 s現 s眠 s睡 s葬 s装 i託け s託 s設\n仰 gぎ待つ gぎ消す iぎ見 gく gぐ iけ gけ反らす gけ反り喘ぐ iけ反り悶え gけ反り返る gけ反る gせ付かる iせ付け gせ渡す iせ聞け gる g向く i向け s天 s崇 s慕 s承 s望 s瞰 s瞻 s臥 s視 g言る s首\n仲 s介 s次 s立 i絶え s裁\n件 s制 s引\n任 gす iせ iせ掛け s免 s命 s官 s用\n仿 s製\n企 iて gて及ぶ gむ s劃 s及 s図 s画 s畫\n伊 s訳\n伏 gし拝む iし止め gし沈む gし転ぶ gす iせ止め s在 s流 s臥\n伐 gつ gり倒す gり払う gり残す gり開く gる s倒 s採 s木 s開\n休 gます gまる gむ iめ gらう s会 s刊 s場 s学 s廃業 s廷 s心 s息 s憩 s戦 s校 s業 s止 s演 s眠 s神 s耕 s職 s航 s診 s講 s載 s部 s錘 s電 s養 s館\n会 iい付け iい掛け gう gわす s合 s同 s商 s得 s戦 s敵 s晤 s葬 s見 s計 s話 s読 s談 s議 s釈 s食\n伝 iい下り gい歩く iい流れ iい落ち iい降り gう iえ gえ励ます iえ受け gえ合う iえ広げ iえ広め gえ残す gえ継ぐ gえ聞く gえ行う iわり下り gわり伝わる gわり残る iわり流れ iわり落ち gわり響く gわる s世 s写 s動 s受 s奏 s存 s宣 s導 s承 s授 s搬 s播 s来 s染 s線 s習 s聞 s言 s諭 s送 s道 s達\n伯 s仲\n伴 gう iれ s奏 s行 s走 s随\n伸 gし上がる iし上げ gし掛かる iし掛け gし歩く gし被さる gす iばし掛け iばし高め gばす gびゆく iび gび上がる gび伝わる iび出 gび広がる gび悩む gび拡がる gび揃う iべ s展 s張 s拡 s暢 s線 s縮 s長\n伺 iい出 gい知る iい知れ gう s候\n似 iせ i g付く g合う g寄る g通う\n佇 gつ gみ歩く iみ眺め gむ s望 s立\n位 s置\n低 gまる iめ s下 s出 s吟 s唱 s回 s徊 s減 s落 s迷 s頭\n住 gまう gます gまわす iみならえ gみ付く iみ付け iみ侘び iみ分け gみ古す gみ慣らす gみ成す gみ暮らす iみ替え gみ替わる gみ止まる gみ着く iみ着け gみ継ぐ gみ荒らす gみ込む iみ離れ gむ s寺 s居\n体 s動 s得 s感 s操 s現 s認 s験\n余 gす gる\n作 gらす gり上がる iり上げ iり付け iり備え gり出す iり分け gり合う gり増す gり売る iり変え iり定め gり巡らす gり廻らす gり成す gり戻す iり拵え iり教え iり替え iり溜め gり為す gり直す iり立て iり育て gり贈る gり足す gり込む gり飛ばす iり食べ gり飾る gる s仏 s刀 s動 s図 s字 s成 s文 s曲 s案 s業 s歌 s為 s用 s画 s興 s表 s製 s詞 s詩 s陶\n佩 gく iび s用\n佯 s攻\n併 iせ備え gせ営む iせ掲げ iせ述べ gせ送る gび進む gぶ iわせ s任 s催 s出 s合 s吞 s呑 s営 s存 s有 s照 s用 s発 s祀 s科 s称 s立 s算 s結 s置 s行 s記 s設 s読 s課 s走 s載 s進 s録 s願\n使 iい伝え gい余す gい倒す iい分け gい古す gい回す gい惜しむ gい慣らす iい捨て iい掛け gい枯らす gい残す gい殺す iい比べ gい潰す iい較べ gい込む gう gわす s令 s嗾 s役 s用 s送 s駆\n來 s朝 s訪\n例 iえ s示 s証\n侍 gく gる s坐 s座 s立\n侘 iび\n供 iえ gえ祀る gえ祭る s与 s出 s奉 s応 s用 s給 s膳 s血 s覧 s託 s賄 s述 s食 s養\n依 gり憑く gり頼む gる s倚 s嘱 s存 s属 s托 s拠 s託 s頼\n侮 gり欺く gり笑う gる s蔑 s辱\n侵 gし取る gす gる s伐 s入 s冦 s出 s害 s寇 s掠 s攻 s潤 s犯 s略 s蝕 s食\n便 gる s乗 s乘 s秘\n係 gわる s争 s属 s留 s船 s連\n促 iし立て gす s呼 s成 s進\n俗 s化\n保 gつ s佐 s全 s助 s存 s守 s定 s形 s持 s有 s温 s湿 s留 s管 s続 s續 s育 s衛 s証 s證 s護 s釈 s障 s養 s香\n俟 gつ\n信 gじ合う gじ込ます gじ込む s仰 s任 s伏 s受 s奉 s心 s愛 s憑 s托 s拠 s據 s服 s用 s知 s託 s認 s順 s頼\n修 gまる iめ s了 s交 s好 s学 s得 s復 s成 s整 s業 s正 s煉 s理 s省 s祓 s築 s練 s繕 s習 s行 s補 s訂 s造 s錬 s飾 s養\n俯 gき泣く gき翳る gく iけ g向く s瞰\n個 s装\n倍 s加 s増 s旧\n倒 iけ gし込む gす gれもがく iれ gれ伏す iれ折れ gれ掛かる gれ撓る gれ死ぬ gれ臥す iれ落ち gれ込む s伏 s叙 s壊 s幕 s潰 s産 s立 s置 s錯 s閣\n倔 s起\n倚 gる s藉\n借 gす iり iり上げ gり倒す gり入る iり入れ gり写す gり出す gり取る iり受け gり増す iり換え iり替え gり越す gり足す iり集め gる s入 s問 s換 s替 s用 s覧 s財 s金\n倣 gい去る gう\n値 g切る g引く s引\n倦 iき gき足る iみ疲れ iみ草臥れ gむ s怠\n倩 s視\n倶 s発\n倹 s約\n偃 s臥\n偏 gむ gる s倚 s向 s在 s心 s愛 s重 s食\n停 gまる iめ s会 s年 s戦 s會 s止 s泊 s波 s滞 s留 s船 s車 s電 s頓\n健 s闘\n偲 gぶ\n側 iめ s屈 s弯 s湾 s聞 s臥\n偵 s察 s知\n偶 s有 s発 s語\n偸 gむ\n偽 gり売る gり飾る gる s作 s瞞 s称 s装 s証 s造\n傅 iき立て gく s育\n傍 s受 s聴 s観 s証\n傑 iれ s出\n傘 s加\n備 iえ iえ付け iえ合わせ gえ持つ gえ置く gわる s蓄\n傚 gう\n催 iし掛け iし立て gす s促 g合う s吐 s告 s行\n傭 iい入れ gう s船\n傲 gる\n傳 iえ gわる\n傷 iけ gむ iめ g付く i付け s嗟 s害 s心 s神\n傾 iき倒れ gき掛かる iき掛け gく gぐ iけ iげ iれ gれ込む s倒 s斜 s注 s聴\n僂 s指\n働 gかす iき上げ gき合う iき掛け gき暮らす gく\n僭 s称\n僻 gむ s在\n儉 s査\n儚 iび gむ\n償 gう gわす s却 s還\n優 gる iれ s先 s勝 s待 s悠 s越 s退 s遇\n儲 gかる iけ s蓄\n儼 s存\n允 s可\n元 s加 s服\n兄 s事\n充 gたす iち iち充ち iち満ち iち溢れ iち足り gつ iて s員 s塞 s塡 s填 s実 s当 s添 s満 s溢 s用 s血 s足 s進 s電\n兆 iし掛け gす\n先 s制 s勝 s勤 s占 s取 s報 s導 s後 s攻 s決 s発 s着 g立つ i立て g細る s著 s行 s議 g走る s述 s送 s達 s遣 i駆け s駆 i駈け\n光 gらす iり初め gり煌めく gり輝く gり返る gる s被\n克 gつ s従 s復 s服\n兌 s換\n免 iれ iれ出 s官 s役 s租 s税 s職 s荷 s許 s訴 s責 s除\n入 gらす iり上げ iり乱れ gり交じる iり交ぜ gり会う iり分け iり合わせ iり掛け gり替わる gり浸る gり混ざる gり混じる iり混ぜ gり組む gり腐る gり込む gり雑じる gる iれ iれ上げ gれ交じる iれ代え gれ代わる iれ分け gれ去る iれ合わせ iれ変え gれ変わる iれ揚げ iれ換え gれ換わる iれ替え gれ替わる gれ溶かす gれ直す gれ足す gれ込む gれ返す gれ違う iれ違え s京 s会 s信 s党 s内 s出力 s出金 s力 s北 s厩 s唐 s営 s団 s国 s園 s地 s坑 s城 s堂 s場 s塾 s学 s宋 s定 s室 s寂 s寇 s寮 s寺 s封 s射 s局 s居 s山 s峰 s島 s幕 s庁 s府 s庫 s廠 s廷 s所 s手 s明 s朝 s札 s村 s来 s林 s校 s棺 s植 s構 s殖 s段 s水 s洛 s洞 s浴 s渠 s港 s湯 s滅 s漁 s牢 s獄 s番 s省 s着 s社 s稿 s竺 s籍 s線 s舎 s荷 s行 s貢 s賞 s質 s車 s輿 s道 s選 s部 s金 s釣 s鋏 s門 s閣 s院 s隊 s集 s電 s館\n全 s休 s勝 s壊 s廃 s快 s托 s摘 s敗 s治 s滅 s潰 s焼 s癒 s納 s託 s訳 s通 s開\n公 s刊 s募 s告 s売 s布 s撰 s有 s演 s示 s称 s約 s表 s言 s許 s訴 s認 s転 s述 s選 s開\n共 s作 s催 s働 s同 s唱 s存 s愛 s感 s振 s有 s栄 s棲 s沸 s演 s生 s用 s立 s編 s聴 s謀 s起 s通 s闘 s震 s食 s鳴\n兵 s諌\n具 iえ gえ持つ gわる s備 s有 s現 s申 s足 s陳\n兼 iね iね仕え gね備う iね備え gね備わる iね具え gね合う iね合わせ iね揃え s任 s併 s修 s備 s務 s勤 s営 s売 s学 s官 s帯 s担 s掌 s摂 s有 s業 s用 s職 s行 s補\n冀 gう s望 s求\n内 s倒 s借 s偵 s傾 s分 s切 s助 s勤 s包 s向 s含 s命 s在 s報 s奏 s定 s属 s応 s接 s攻 s服 s検 s決 s済 s用 s申 s省 s示 s約 s聞 s職 s蔵 s見 s覧 s観 s訌 s診 s談 s諾 s謁 s転 s通 s達 s閲 s顧 s食\n円 s居 s満 s熟\n冊 s立\n再 s任 s会 s刊 s変 s婚 s嫁 s審 s建 s思 s拝 s挙 s掲 s来 s染 s検 s演 s燃 s版 s現 s生 s発 s築 s編 s縁 s考 s臨 s興 s製 s訂 s訪 s訳 s評 s話 s認 s説 s読 s調 s論 s議 s變 s販 s起 s転 s送 s選 s醸 s録 s開\n冐 s黷\n冒 gす s涜 s瀆 s険 s險\n写 gし出す gし出だす gし取る iし変え gし描く iし換え iし止め gし込む gす gる s像 s書 s生\n冠 s水 s絶\n冥 s交 s想\n冩 s生\n冬 s眠 g籠もる\n决 iめ s鬪\n冴 iえ gえ返る gえ静まる\n冶 s鉄\n冷 iえ gえ上がる gえ固まる gえ込む gえ返る iまし固め gます iめ gめ止む gやかす iやし固め gやす s凍 s却 s房 s笑 s罵 s蔵 s評 s遇\n凄 gむ\n准 iえ\n凋 gむ iれ s落\n凌 gぐ s辱 s駕\n凍 iえ gえ付く iえ掛け gえ死ぬ iて gて付く gて返る iみ gみ付く gらす gり付く iり詰め gる s上 s死 s結\n凝 gらす gり付く gり固まる iり固め iり考え gる s固 s滞 s着 s立 s結 s縮 s聚 s血 s視 i視め s議 s集\n凡 s退\n処 s分 s刑 s断 s方 s決 s理 s罪 s置 s罰 s遇\n凪 gぐ\n凭 iせ gせ合う iせ掛け iれ gれ合う gれ掛かる iれ掛け\n凱 s旋\n凸 s凹 s起\n凹 gます gむ\n出 gさす gしゃばる iし与え gし合う iし広め gし惜しむ gし抜く iし掛け gし渋る gす gっ張る iで gで立つ i s世 g交す s京 s仕 g会う g会す g会わす i來 s入 g入る s入国 s入港 s兵 s力 s動 s勢 s勤 s句 g合う g向く s向 s品 g喰す g回る s国 s土 s場 s塁 i外れ s奔 g始まる s定 s家 s展 s山 s帆 s席 s庁 s店 s府 s座 s庫 s廬 s廷 g廻る s張 g張る s役 s征 s御 i懸け g戻る s所 g払う i抜け s捐 g掛かる i掛け g揃う s撃 s札 g来す s来 i来 g来上がる g来合う g来掛かる i来掛け s板 s校 s棺 g歩く s水 s没 g渋る s渠 s港 s漁 s演 s火 s炭 s版 s猟 s獄 s現 s瓶 s生 s産 s発 g盛る g直す s社 s稿 s立 s精 s納 s航 s船 s芽 s荷 s血 s講 s譲 s費 s資 s走 i迎え s迎 s退 g逢う g遇う g遇わす s遊 g遭う s郷 s金 s陣 s陳 s離 i離れ s頭 s題 s願 s馬 s駕\n刃 s傷 g向かう\n分 iかち与え gかち合う gかち持つ iかち考え gかち選ぶ gかち配る gかつ gかり合う gかる iかれ iかれ出 gかれ異なる gかれ重なる iけ gけ上る iけ与え gけ入る iけ入れ gけ合う gけ持つ gけ攀じる iけ替え gけ登る gけ配る iけ隔て iり掛け s与 s乗 s争 s光 s冊 s出 s列 s別 s割 s化 s取 s合 s周 s地 s塊 s売 s娩 s家 s宿 s封 s属 s屯 s岐 s布 s担 g捕る s掌 s散 s断 s有 s村 s析 s枝 s業 s水 s泌 s派 s流 s溜 s球 s界 s留 s県 s立 s筆 s節 s籍 s納 s置 s荷 s蔵 s蘖 s裂 s解 s設 s譲 s賦 s路 s載 s轄 s遣 s配 s離 s電 s類 s骨\n切 gらす gり上がる iり上げ iり下げ gり下ろす iり付け iり伏せ gり倒す gり入る gり凌ぐ gり出す iり分け gり刻む gり削ぐ gり剥がす gり割く gり割る gり去る gり取る gり合う gり回す gり回る gり塞ぐ gり墾く iり変え gり変わる gり外す gり崩す iり嵌め iり広げ gり廻す iり従え gり成す gり戻す gり払う gり折る gり抜く iり抜け gり拓く gり捌く iり捨て gり掛かる iり掛け gり採る gり揃う iり揃え iり換え gり換わる gり放す gり放つ gり散らす iり整え iり替え gり替わる iり棄て gり欠く iり止め gり残す gり殺す iり混ぜ iり溜め gり直す gり立つ iり立て gり組む gり結ぶ gり苛む iり落ち gり落とす gり裂く gり解く iり詰め gり起こす gり足す iり足り gり足る gり込む gり返す gり進む iり進め iり違え gり開く gり除く iり集め gり離す gり飛ばす gる iれ gれ上がる iれ掛け iれ落ち gれ込む s削 s土 s張 s断 s斷 s望 s死 s瑳 s盛 s磋 g羽詰まる s腹 s言 s諌 s論 s諫 s貼 s迫 s開 s除 s願\n刈 iり上げ gり乾かす gり倒す iり入れ gり去る gり取る gり干す gり急ぐ gり払う iり揃え iり束ね gり残す gり積む gり込む gり除く iり集め gる s取\n刊 s行\n刎 iね iね上げ gね倒す gね飛ばす\n刑 s戮 s死 s殺\n列 gなる iね gぶ iべ s品 s席 s挙 s立 s記\n初 gまる iめ s出 s演 s登\n判 s別 s定 s断 s斷 s明 s決 s然 s知 s示 s読\n別 iけ iけ入れ iれ gれ去る s売 s家 s封 s居 s掲 s注 s添 s納 s言 s記 s送\n利 gかす iき付け gき合う gく s殖 s用 s確\n刪 s修 s訂\n刮 gぎ取る gぎ落とす gぐ iげ gげ剥く gげ取る gげ落とす s目\n到 gり着く gる s来 s着 s著 s達\n刳 iり下げ gり出す gり取る gり抜く iり空け gり貫く gる iれ\n制 s作 s動 s圧 s定 s御 s慾 s欲 s止 s禦 s約 s裁 s覇 s限 s馭\n刷 gく gり上がる iり上げ gり増す gり込む iり重ね gる s新\n刺 gさる iし上げ iし入れ iし替え gし殺す gし苛む gし貫く gし返す gし通す gし進む iし違え s傷 s戟 s殺 s激 s突 g立つ s繍 s繡 s鍼\n刻 iみ上げ gみ付く iみ付け iみ入れ iみ加え gみ込む gむ s印 s苦 s銘\n剃 iり上げ iり下げ gり残す gり落とす gり込む gる s髪\n則 gる\n削 gぎ削る gぎ取る iぎ揃え gぎ落とす gぐ iげ iげ落ち gり倒す gり出す gり去る iり収め gり取る gり合う gり欠く gり残す gり落とす gり裂く gり込む gる iれ s合 s孔 s平 s減 s蹄 s除\n剋 gつ\n前 s借 s傾 s出 s受 s売 s定 s屈 s後 s払 s泊 s渡 s祝 s突 s納 s記 s貸 s述 s進 s駆\n剔 s出 s抉\n剖 s検 s見\n剝 gがし取る gがし起こす gがす iがれ gがれ残る iがれ落ち gき出す gき開く gぎ取る gく gぐ iけ iげ iげ崩れ iげ落ち s奪 s脱 s落 s離\n剣 s闘\n剥 gがし取る gがし奪う gがし起こす gがす iがれ iがれ掛け gがれ残る iがれ落ち gき出す gき取る gき開く gぎ去る gぎ取る gぎ奪る gぎ放す gく gぐ iけ gけ上がる iげちょろけ iげ gげ上がる iげ崩れ gげ掛かる iげ掛け iげ落ち gり取る gる s奪 s砕 s脱 s落 s離\n剪 gみ切る gむ s定 s除\n副 gう iえ s署 s葬\n剰 gす gる\n割 iき分け gく iけ iり付け gり入る iり入れ gり出す gり切る iり切れ gり増す iり広げ gり引く iり当て gり戻す gり打つ gり振る gり捌く gり落とす gり裂く gり解す gり込む gり開く iれ gれ広がる iれ落ち gれ返る s卵 s引 s愛 s拠 s腹 s裂 s譲\n創 iめ iり上げ gり出す gる s作 s出 s刊 s化 s唱 s始 s建 s成 s案 s業 s流 s生 s発 s立 s築 s製 s見 s設 s造 s開\n剽 iげ s窃\n剿 s滅 s絶\n劃 gる s一 s定\n劇 s化 s変 s戰 s論 s飲\n劈 gく\n力 gみ返る gむ iめ g付く i付け s戦 s泳 s演 s漕 s行 s説 s走 s闘\n加 iえ iえ入れ iえ合わせ gえ持つ iえ混ぜ iえ炒め iえ纏め gえ込む gわる s上 s入 s冠 s判 s勢 s味 s圧 s増 s封 s工 s担 s持 s振 s授 s減 s温 s湿 s点 s熱 s療 s盟 s硫 s筆 s算 s糖 s給 s護 s速 s配 s重 s除 s階 s飾 s餐\n劣 iえ gる s化\n助 gかる iけ iけ上げ gけ下ろす iけ乗せ gけ出す gけ合う gけ守る gけ押す gけ起こす gけ返す gけ運ぶ gけ降ろす gけ養う s力 s勢 s命 s奏 s成 s演 s言 s走 s長\n努 iめ gめ励む s力\n劫 s掠 s略\n劬 gわる\n励 gまし合う iまし支え iまし立て gます gみ合う gむ s振 s磁 s行 s言 s起\n労 gう iれ gわり包む gわり合う gわり導く gわり思う iわり慰め gわり起こす gわる s働 s動\n効 gかす gく\n勁 s殺\n勃 gち上がる gつ s発 s興 s起\n勅 s撰 s答 s裁 s選\n勇 gみ猛る gみ立つ gむ s戦 s断 s躍 s退\n勉 iめ s励 s学 s強\n動 gかす iき出 gき回る gき廻る iき掛け gき止む iき流れ iき現われ gく s作 s員 s座 s揺 s転 s顚 s顛\n勘 g付く s募 s合 s問 s定 s弁 s当 s忍 s校 s案 s破 g繰る s考\n務 gまる iめ iめ上げ\n勝 gたす gち上がる gち取る iち得 gち急ぐ gち放す gち残る gち誇る gち越す gち進む gつ gる iれ s利 s計 s訴 s負\n勞 s動\n募 gる s債 s兵 s金 s集\n勢 gい付く iい付け gい立つ gい込む iい込め\n勤 gしむ gまる iめ iめ上げ s仕 s修 s労 s務 s学 s番 s続\n勧 iめ gめ招く s化 s告 s奨 s戒 s試 s誘 s請 s諭 s賞 s進\n勾 s引 s留\n匂 gい立つ iい零れ gう gわす\n包 gまる gみ上がる iみ付け gみ取る iみ替え gみ満たす gみ直す iみ育て gみ被さる gみ覆う gみ込む gみ隠す gみ飾る gむ iめ gめ取る s卵 s含 s囲 s埋 s容 s括 s摂 s有 s蔵 s装\n匍 gいずり廻る gい上がる gい寄る gい廻る gう s匐\n匐 gい上がる gい上る gう\n化 gかす iけ gけ表わす gけ込む s体 s合 s成 s現 s生 s石 s粧 i粧び s育 s膿 s醇\n北 s上 s偏 g叟笑む s征 s流 s進 s面\n匡 s正\n匪 s襲\n匱 s乏\n匹 s敵\n区 s処 s分 g切る s別 s割 s劃 s画 s電\n匿 gう gす iれ\n區 s別\n千 s変\n午 s睡\n半 s周 s壊 s減 s濁 s焼 s転\n卑 gしむ iしめ s下\n卒 iえ s乳 s倒 s去 s園 s寮 s業 s読 s起\n卓 iれ s出 s抜 s立 s絶 s越\n協 s創 s力 s同 s和 s商 s定 s心 s応 s業 s演 s約 s調 s議 s賛 s贊\n南 s下 s中 s征 s進 s遷 s面\n単 s伝 s作 s行 s離\n博 s戯 s捜 s覧\n卜 gう s定 s居 s知\n占 gう iめ s居 s拠 s有 s筮 s領\n印 gす s刷 s刻 s加 s可 s字 s捺 s磁 s行\n危 gぶむ s惧 s懼\n即 gく s位 s吟 s売 s応 s断 s死 s決 s発 s答 s納 s行 s製 s詠 s諾\n却 iけ s下 s来 s行\n卷 s舒\n卸 s売\n卻 iけ\n厄 s腕\n厖 s大\n厚 s着 s遇\n原 s住 s因\n厭 iい避け iい離れ gう iき s倦 s悪 s気\n厳 s令 s修 s命 s存 s守 s封 s戒 s探 s禁 s誡 s談 s達 s選\n去 gく iり掛け gり行く gり逝く gる s勢 s来\n参 gり着く gる s上 s与 s仕 s会 s入 s内 s列 s劃 s加 s勤 s向 s堂 s学 s席 s府 s戦 s拝 s朝 s校 s殿 s照 s画 s看 s着 s禅 s究 s篭 s籠 s考 s覲 s観 s詣 s賀 s較 s進 s酌 s陣 s集 s館\n叉 s銃\n及 gばす gぶ gぼし合う gぼす s第\n双 gぶ\n反 gく gす gらす gり上がる gり返す gり返る gる iれ s乱 s亂 s側 s則 s命 s問 s噬 s対 s射 s對 s復 s応 s抗 s撃 s撥 s攻 s映 s発 s目 s省 s航 s芻 s落 s覆 s訳 s訴 s証 s論 s趨 s転 s逆 s響 s駁 s騰\n収 iまり掛け gまり込む gまり返る gまる iめ iめ入れ gめ取る iめ整え iめ率い s公 s取 s受 s城 s奪 s容 s得 s拾 s攬 s斂 s束 s歛 s獲 s用 s監 s穫 s納 s縮 s蔵 s賄 s載 s録 s集 s音 s領 s養\n取 iっちめ iっ捕まえ gっ捕まる gらす iり上げ iり上せ iり下げ gり下ろす gり乱す iり交ぜ gり交わす gり仕切る gり付く iり付け iり代え iり伝え gり佩く iり備え gり入る iり入れ gり出す iり出で iり分け gり去る iり参らせ iり収め gり合う gり合わす iり合わせ gり回す gり囲む gり壊す iり変え gり外す iり寄せ gり崩す gり巻く iり広げ gり廻す iり当て gり急ぐ gり憑く gり懸く iり懸け gり成す gり戻す gり払う gり扱う iり抑え iり押さえ gり拉ぐ gり持つ iり挙げ gり捌く iり捨て gり捲く gり掛かる iり掛け gり揃う iり揃え iり揚げ iり換え gり放す gり放つ gり散らかる gり散らす iり替え gり替わる iり棄て iり極め gり構う gり次ぐ gり止まる iり止め gり残す gり殺す gり毀す iり決め gり消す iり混ぜ iり添え gり済ます iり溜め gり潰す gり澄ます iり用い iり留め gり直す gり着く iり着け iり立て iり篭め iり籠め gり紛らす iり紛れ gり組ます gり組む gり結ぶ gり継ぐ gり締まる gり縋る gり縛る gり繕う gり纏まる iり纏め gり置く iり背け gり落とす gり行なう gり計らう iり詰め gり誤る iり調べ gり負う gり賄う gり賺す gり越す iり足り gり込む iり込め gり返す gり退く iり退け gり逃がす gり進む iり進め iり逸れ gり運ぶ iり違え iり鎮め gり降ろす gり除く iり除け iり集め gり離す gり零す iり静め gる iれ iれ掛け s引 s得 s捨 s材 s水 s用 s穴 s経\n受 gかる iけ iけ付け iけ伝え iけ入れ gけ出す iけ収め iけ取め gけ取らす gけ取る gけ合う gけ味わう gけ嗣ぐ iけ容れ iけ応え gけ戻す gけ持たす gけ持つ iけ支え iけ替え iけ止め gけ流す gけ渡す iけ留め iけ答え iけ納め gけ継ぐ gけ繼ぐ gけ負う gけ込む gけ返す s付 s任 s信 s像 s刑 s命 s学 s容 s審 s尿 s忍 s戒 s戻 s授 s検 s業 s注 s洗 s渡 s理 s用 s禅 s粉 s精 s納 s給 s胎 s行 s託 s訴 s診 s註 s諾 s講 s賞 s贈 s配 s附 s難 s電 s領 s験\n叙 iべ s任 s勲 s説 s述\n叛 gく s乱 s逆\n叡 s慮\n叢 gがる s生 g立つ\n口 gずさむ i付け s供 s受 s吟 s唱 s外 s承 s授 i接け s撃 s演 s称 s答 g籠もる s約 s誦 i説き立て g説き落とす g説く s論 g走る s述 s達 g馴らす\n古 gす iび iぼけ\n句 s作 g切る\n叩 gきのめす iき上げ gき下ろす iき付け iき伏せ gき伸ばす gき倒す gき出す iき分け gき切る gき割る gき合う gき回す gき壊す gき売る gき延ばす gき払う gき折る iき捨て gき撲る gき斬る gき殴る gき殺す gき毀す iき比べ gき消す iき混ぜ gき潰す gき直す gき破る gき移す iき立て iき締め gき落す iき落ち gき落とす gき起こす gき踏む iき載せ gき込む gき返す gき離す gき飛ばす gく s打 s頭\n叫 gき散らす iき立て gく iげ gびよばる gび上がる iび上げ gび合う gび回る iび掛け iび立て gび返す gぶ s号 s騒\n召 gし上がる iし上げ gし使う iし入れ gし具す gし出す gし取る iし寄せ gし帰す iし抱え gし招く iし捕らえ gし捕る iし替え iし立て iし込め gし返す iし連れ iし集め gす s募 s喚 s天 s致 s見 s還 s集\n可 s決\n台 s積 s頭\n叱 iり付け gり励ます gり罵る gり飛ばす gる s咜 s咤 s斥 s正 s責\n右 s傾 s折 s袒 s顧\n叶 gう iえ\n号 gく s令 s叫 s哭 s泣\n司 gる s令 s会 s式\n吃 gる s驚\n合 gう gわさる gわす iわせ iわせ入れ gわせ写す iわせ含め gわせ学ぶ gわせ持つ iわせ求め gわせ焚く iわせ用い gわせ示す gわせ祭る gわせ結ぶ gわせ行う gわせ読む gわせ飲む gわせ飾る s一 s体 s作 s併 s冊 s册 s力 s同 s唱 s囲 s図 s圍 s奏 s宿 s州 s意 s成 s戦 s掌 s有 s本 s格 s歓 s流 s点 s焦 s着 s祀 s算 s築 s綴 s致 s葬 s衆 s計 s評 s議 s邦 s駒\n吊 gり上がる iり上げ gり下がる iり下げ gり下す gり出す gり合う iり支え iり替え gり溜まる gり落とす gり込む gる gるし上がる iるし上げ gるし下がる gるす gる下がる iる下げ iれ\n同 s乗 s伴 s化 s参 s坐 s定 s室 s宿 s封 s居 s席 s座 s情 s意 s感 s期 s栖 s梱 s棲 s流 s生 s盟 s籍 s船 s苦 s行 s衾 s視 s調 s車 s通 s道 s陣\n名 iけ g乗らす i乗り出で i乗り出 g乗り合う i乗り掛け g乗る i付け i告り出 g告る g宣る g指す s状\n吐 gかす iき付け gき出す iき出 gき戻す iき捨て iき掛け gき散らす iき棄て gき腐る gき落とす gく s乳 s出 s瀉 s精 s血 s露\n向 iい流れ gかい合う iかい合わせ gかい走る gかい進む gかう gかす gかわす gき合う gき合わす iき変え gき変わる iき掛け iき替え gき直す gき直る gき返る gく gけさす iけ gけ合う iけ変え iけ替え gけ直す gけ返す s上 s首\n君 s臨\n吞 gみ下す gみ干す gみ込む gむ\n吟 s味 s唱 s行 s詠 s誦\n吠 iえ gえ付く gえ哮る gえ喚く gえ掛かる gえ散らす gえ狂う gえ猛る gえ立つ iえ立て gえ返す\n否 gむ s定 s決 s認\n含 gまる iみ入れ gみ持つ gみ笑う gむ iめ iめ合わせ s味 s哺 s嗽 s意 s有 s浸 s漱 s蓄\n吶 s喊\n吸 iい上げ gい付く iい付け iい入れ gい出す gい取る iい寄せ gい戻す iい掛け gい殺す iい溜め iい点け gい着く iい立て gい込む gい返す iい集め gう gわす s入 s収 s引 s排 s水 s湿 s煙 s着 s蔵 s集 s音\n吹 gかす iきこぼれ gきちぎる iきちぎれ gき上がる iき上げ iき下り gき下る gき下ろす gき乱す iき付け gき会う gき倒す iき倒れ gき入る iき入れ gき冷ます gき出す iき出で iき出 iき分け iき初め gき割る gき募る gき去る gき合う iき合わせ gき咽ぶ gき嬲る iき寄せ gき崩す gき巡る gき巻く gき弱る gき当たる iき当て gき惑う gき戻す gき払う gき折る iき抜け iき掛け gき揺らす gき撓る gき攫う gき散らす gき晒す gき晴らす iき暮れ iき曲げ iき替え gき止む iき止め gき残す gき殴る iき比べ gき流す iき流れ iき消え gき消す gき淀む gき溜まる gき滲む iき着け gき破る gき立つ iき立て gき継ぐ gき脱がす gき荒む gき荒らす iき荒れ iき落ち gき落とす gき裂く iき起き gき起こる gき込む gき返す gき返る gき迷う gき送る gき通う gき通す gき通る gき進む gき運ぶ iき過ぎ iき降り gき降ろす gき靡かす gき靡く gき飛ばす gき飛ぶ gき鳴らす gく gけ上がる gっ切る iっ切れ iっ掛け s奏 s挙 s聴 g雪く s鳴\n吻 s合\n吼 iえ\n呆 iけ iれ gれ返る\n呈 iげ s上 s出 s示 s色\n呉 iれ\n告 iげ gげ知らす iげ知らせ gげ送る gる s別 s期 s発 s白 s知 s示 s解 s訴 s諭\n呑 gます gみ下す gみ干す gみ明かす gみ残す gみ潰す iみ潰れ iみ疲れ iみ足り gみ込む gむ s吐 s噬\n呕 s吐\n呟 iき捨て iき掛け gき残す gき返す gく\n周 gる s回 s延 s旋 s游 s知 s章 i章て s綴 s航 s遊\n呪 gい殺す gい返す gう s咀 s縛 g詛う s詛\n味 iわい分け iわい染み gわい楽しむ gわい知る gわう gわわす s到 s得 s方 s見 s解 s読\n呵 gる\n呶 s号 s呶 g鳴る\n呷 gる\n呻 gきもがく iき倒れ gき合う gき悩む gき泣く iき流れ gき苦しむ gく gる s吟\n呼 gばす gばわる iび上げ gび下ろす gび交わす iび付け iび入れ gび出す iび分け gび叫ぶ gび合う gび回る gび売る iび変え iび寄せ gび寄越す iび当て gび慣らす gび成す iび戒め gび戻す gび招く iび捨て iび掛け iび換え gび敬う iび替え iび止め gび歩く iび求め iび用い iび疲れ iび立て gび習わす gび表わす gび覚ます iび覚ませ gび親しむ gび起こす gび込む iび迎え gび返す iび連れ iび違え gび醒ます gび降ろす iび集え iび集め gび騒ぐ gぶ s号 s吸 s応 s称 s集\n命 s中 s令 s名\n咀 gう s嚼\n咄 s喊\n咆 iえ s吼 s哮\n和 iえ iえ混ぜ gぐ gみ合う gむ iらぎ掛け gらぎ浸る gらぐ iらげ s刻 s協 s合 s楽 s睦 s衷 s解 s訳 s読 s談 s諧\n咎 iめ iめ出で iめ立て\n咏 gう\n咥 iえ gえ込む\n咨 gる\n咫 s尺\n咬 iえ gます gみちぎる gみ散らす gみ殺す gみ裂く gむ\n咯 s痰\n咲 gかす gかせ置く gき上る iき乱れ iき充ち iき出で iき出 iき初め gき匂う gき広がる iき惚け gき戻る gき掛かる iき掛け gき揃う gき残る gき渋る iき満ち iき溢れ iき盛 gき競う gき継ぐ gき綻ぶ iき群れ gき誇らす gき誇る gき賑わう gき返る gき連なる gき進む gき開く gき集う gき香る gく\n咳 iき上げ gき入る gき込む gく s嗽\n咽 iせ gせ返る iび上げ gび合う gび泣く gび返る gぶ\n哀 gしみ嘆く gしむ gれむ s号 s哭 s悼 s惜 s愍 s訴 s願\n品 s切 s定 s評 s隲\n哄 s笑\n哨 s戒\n哭 gき叫ぶ gく\n哮 iえ gり立つ gる\n哺 s乳 s育\n唄 gい踊る gい過ごす gう gわす\n唆 gす\n唱 gう iえ gえ込む s和 s導 s道\n唸 gらす iり出 gり合う iり立て iり落ち gり返す gり飛ばす gり飛ぶ gる\n唾 s棄\n啀 gみ合う gむ\n啄 gき廻す gく gみ漁る gみ落とす gむ\n商 gう s売 s定 s談 s議 s量\n問 iい出で gい合わす iい合わせ gい問う iい尋ね iい掛け gい正す gい直す iい詰め gい質す gい返す gう s合 s擬 s注 s答 s罪 s診 s責\n啓 gく s上 s培 s発 s發 s示 s蒙 s誘 s開\n啖 gらう\n啜 iり上げ gり取る gり哭く gり泣く gり込む gる\n啼 gき騒ぐ gく s泣\n喀 gく s血\n喃 s語\n善 gがり泣く gがり狂う gがり狂わす gがる iがる悶え s処 s導 s感 s戦 s施 s用 s護\n喋 gべくる gらす gり合う iり掛け gり散らす iり疲れ gり立つ iり立て iり草臥れ gり込む gる s喋 g舌る g言る\n喘 gぎ叫ぶ iぎ求め gぎ狂う iぎ生き gぎ苦しむ gぐ\n喚 gき叫ぶ gき散らす gき歌う gき歩く iき疲れ iき立て gき込む gき返す gき騒ぐ gく gび戻す gび起こす gび返す gび醒ます gぶ s呼 s問 s起\n喜 gばす gび勇む gび叫ぶ gび合う gび味わう iび悶え gび憩う gび戦く iび戯れ iび掛け gび楽しむ gび歌う iび溢れ gび祝う gび笑う iび迎え gび退く iび集め gぶ s悦 s捨\n喝 s取 s破 s道 s釆 s采\n喧 s伝 s嘩 s華\n喩 iえ\n喪 gう gくす s失 s心 s神\n喫 gう gむ s煙 s驚\n喰 gいちぎる gい下がる gい付く gい入る gい散らす iい止め gい歩く gい殺す gい滅ぼす gい潰す gい緊る iい締め gい荒らす gい込む gい違う gう iべ gむ gらい付く gらい込む gらう gらわす gわす\n営 gむ s巣 s建 s救 s業 s繕 s造\n嗄 iび gらす iれ\n嗅 gがす gぎ付く iぎ付け gぎ出す iぎ分け gぎ取る gぎ合う gぎ回す gぎ回る gぎ廻る iぎ当て gぎ捜す iぎ捨て gぎ歩く iぎ覚え gぐ\n嗔 gる\n嗚 s咽\n嗜 gむ iめ s好\n嗟 s嘆 s歎\n嗣 gぐ\n嗤 gう s笑\n嗽 gぐ\n嗾 iけ\n嘆 iき侘び gき叫ぶ gき合う gき悲しむ gき明かす gき暮らす gく gじ合う s息 s称 s美 s賞 s願\n嘉 s尚 s納 s賞\n嘔 gく s吐\n嘖 gむ\n嘗 gめしゃぶる gめずり取る gめずり合う gめずり回す gめずる iめ gめ上がる iめ上げ iめ入れ gめ取る gめ合う gめ味わう gめ回す gめ回る gめ減らす gめ溶かす gめ穿る gめ舐る iめ足り gめ転がす gめ返す\n嘯 gく s集\n嘱 gむ s望 s目 s託\n嘲 gり倒す gり呟く gり嗤う gり笑う gる g嗤う s弄 g笑う s笑 s罵 s謔\n嘶 iえ gく\n噎 iせ gせ返る gび泣く gぶ\n噛 gます gみしだく gみちぎる gみ下す gみ付く gみ倒す iみ分け gみ切る gみ割る gみ取る gみ合う gみ合わさる gみ合わす iみ合わせ iみ堪え iみ寄せ iみ捨て gみ殺す gみ潰す gみ砕く gみ破る iみ締め gみ縛る gみ裂く gみ込む gみ鳴らす gむ gり付く gり取る gり合う gり掛かる gり散らす\n噤 gむ\n噪 gぐ\n噬 gむ\n噴 gかす iきこぼれ gき上がる iき上げ gき出す iき出 gき立つ gき零す gき飛ばす gく gけ上がる s出 s射 s流 s火 s霧\n嚇 gかす gす s怒\n嚔 iひ\n嚙 gます gみしだく gみちぎる gみ付く iみ分け gみ切る gみ割る gみ取る gみ合う gみ殺す gみ潰す gみ砕く gみ破る iみ締め gみ裂く gみ鳴らす gむ gる\n嚥 gみ下す gむ s下\n嚮 s導\n嚼 iみ分け gむ\n囀 gり返す gり遊ぶ gる\n囁 gき合う iき掛け gき聞かす gき返す gく\n囃 iし立て gす\n囓 gり取る gる\n囘 s想 s歸\n四 s囲 s散 s顧\n回 gさす iし入れ iし広げ iし掛け iし絡め gし込む gし飲む gす gらす gりくねる gり回る gり巡る iり掛け gり歩く gり込む gる s付 s内 s収 s向 s国 s奏 s帰 s復 s心 s想 s憶 s折 s旋 s游 s漕 s生 s申 s礼 s答 s航 s覧 s訓 s診 s読 s議 s護 s転 s送 s遊 s達 s避 s附 s頭 s顧\n因 gむ gる s由\n団 s居 s栾 s欒 s結\n困 gしむ gらす gり入る gる s却 s惑 s憊 s窮\n囲 gい込む gう gむ gる s撓 s繞 s障\n図 iり知れ gる s式 i抜け s殺 s示 s解 s記 s説 i逆上せ s顕\n固 gまり合う iまり掛け gまる iめ s化 s執 s守 s定 s持 s着 s結 s辞\n国 s存\n圖 gる s解 s記\n土 s着 s著 s葬\n圧 iし当て gし戻す gし曲がる gし殺す gし潰す gし転がす gし遺る gし重なる gす s伏 s倒 s入 s勝 s延 s抑 s排 s接 s搾 s服 s死 s殺 s潰 s片 s着 s砕 s締 s縮 s迫 s送 s雪\n在 gす gり付く iり合わせ iり経 gる s中 s京 s任 s位 s住 s勤 s国 s園 s城 s天 s学 s宅 s官 s室 s宿 s席 s庁 s府 s庫 s廷 s役 s日 s朝 s校 s洛 s獄 s留 s社 s籍 s職 s荷 s郷\n地 s巻\n均 iし入れ gす s分 s霑\n坐 gす gらす iり付け iり掛け iり構え iり疲れ gり直す gり直る gり込む iり込め iり飽き gる s乗 s徹 s洲 s礁 s禅 s視 s食\n垂 gらし込む gらす iれ gれ下がる iれ下げ gれ回す gれ掛かる gれ流す iれ流れ iれ篭め iれ籠め iれ落ち gれ落とす gれ被さる gれ込む iれ込め gれ重なる s下 s涎 s示 s範\n垢 i抜け\n垣 i間見え i間見\n埋 gかる iけ gまる iめ gめ出す gめ去る gめ合わす iめ合わせ gめ均す gめ弔う gめ戻す iめ掛け iめ棄て gめ残す iめ立て gめ込む gめ隠す iもれ s伏 s匿 s存 s植 s没 s納 s経 s置 s葬 s蔵 s設 s骨\n執 gり仕切る gり成す gり持つ gり行なう gる s刀 s務 s奏 s心 s着 s筆 s著 s行 s達\n培 iい育て gう s植 s殖 s養\n基 gづく s因\n堅 iめ s信 s守 s持\n堆 gまる s積\n堕 iち gとす gろす s在 s胎 s落\n堙 s滅\n堪 iえ gえ忍ぶ gる s忍 s能\n堰 iき上げ iき止め gき返す gく\n報 iい gう gる s償 s効 s告 s奨 s復 s知 s祭 s謝 s賽 s道\n堵 s列\n塁 s打\n塊 gまる\n塔 s乗\n塗 iし付け iし入れ gす gりくる gりこくる gりたくる gり上がる iり上げ iり付け gり伸ばす iり分け gり回す iり固め iり変え gり変わる iり広げ gり戻す iり捨て iり換え iり替え gり替わる gり残す gり消す gり潰す gり直す iり立て iり籠め iり詰め gり足す gり込む iり込め gり返す gり返る iり進め iり重ね gり隠す gる iれ s布 s抹 s擦 s沫 s油 s粧 s装\n塞 gがる iき上げ iき止め gぎ合う iぎ止め gぎ込む gく gぐ s栓 s源\n塡 gまる iめ gめ込む s充 s補\n塩 s化 s梅 s漬 s蔵\n填 gまる iめ gめ込む s補\n塾 iれ\n墓 s参\n増 iえ gえ広がる gえ蔓延る gさる iし加え gす gやす s作 s価 s便 s俸 s兵 s刊 s刷 s加 s反 s収 s台 s員 s圧 s多 s大 s幅 s床 s強 s徴 s患 s悪 s投 s援 s植 s殖 s水 s波 s派 s減 s率 s産 s発 s益 s税 s築 s結 s給 s置 s補 s設 s販 s資 s車 s速 s進 s配 s醸 s量 s長 s頭 s額\n墜 iえ iち iっこち gとす s死 s落\n增 s殖\n墨 s守 s書\n墾 gく\n壁 s書 s豎\n壊 gえ去る gす iれ iれ崩れ gれ掛かる iれ掛け s乱 s変 s廃 s死 s滅\n壓 gし潰す s潰\n壟 s断\n士 s冠\n壮 s語\n声 s援 s明 s言\n売 iり上げ iり付け gり余す gり出す iり切れ iり勧め gり叩く gり回る gり崩す iり広め gり急ぐ gり悩む gり惜しむ gり戻す gり払う iり抜け gり捌く gり歩く gり残す gり渋る gり渡す gり煽る gり狙う iり立て gり繋ぐ gり買う gり越す gり込む iり逃げ gり逃す gり飛ばす gる iれ gれ残る s却 s戻 s春 s淫 s約 s販 s買\n変 iえ gえ乱す gわり行く gわる s位 s光 s動 s化 s名 s奏 s容 s形 s心 s性 s態 s成 s換 s改 s敗 s易 s更 s死 s異 s移 s節 s約 s色 s装 s説 s調 s貌 s質 s身 s転 s通 s速 s造 s遷 s針 s革\n夋 s巡\n夏 s眠\n夕 i暮れ\n外 gし取る gす gらす iらせ iれ s出 s切 s化 s反 s在 s征 s挿 s接 s泊 s注 s遊 s食\n多 s作 s用 s発 s言 s読 s謝 s食\n夜 s勤 s営 s襲\n夢 s想 i見\n大 i人び s別 s勝 s同 s呼 s喝 s息 s悟 s成 s挙 s捷 s損 s敗 s書 s病 s破 s笑 s観 s言 s赦 s酔 s食\n天 g下る g照らす g翔る s逝 g降る\n太 gらす iり掛け gる\n夭 s折 s死 s逝\n失 iい掛け gう gくす gくなる iせ gわす s効 s却 s墜 s心 s念 s恋 s探 s敗 s敬 s明 s望 s格 s業 s権 s火 s礼 s神 s禁 s笑 s策 s職 s脚 s落 s血 s言 s認 s走 s跡 s踪 s透 s速 s錯 s陥\n夾 gむ s叉 s撃\n奄 s有\n奇 s襲\n奉 gる s仕 s伺 s体 s公 s加 s呈 s告 s唱 s奏 s奠 s安 s慰 s戴 s拜 s拝 s持 s授 s掲 s斎 s献 s祀 s祝 s私 s答 s納 s置 s職 s行 s読 s護 s讃 s賀 s賛 s賽 s迎 s送 s遷 s還 s醸 s體\n奏 gく iで s上 s功 s効 s楽 s聞 s薦 s覧 s請 s議\n契 gる s合 s約\n奔 iり出 gる s出 s命 s走 s逸 s馳 s騰\n奠 s都\n奢 gる\n奥 gまる\n奨 iめ s励 s導 s揚 s順\n奪 gい去る iい収め gい取る gい合う gい戻す iい治め gい獲る gい盗る gい起こす gい返す gい還す gう gり返す gる s却 s取 s回 s掠 s略 s還\n奬 iめ s順\n奮 gい立たす gい立つ gい起こす gい起つ s励 s戦 s激 s発 g発む s起 s躍 s進 s闘\n女 s装\n好 gき合う gき好む gく gむ s感 s投 s演 s発 s転 s遇\n妄 s信 s動 s執 s想 s愛 s評\n妊 gむ s娠\n妙 s演\n妥 s協 s当 s結\n妨 iげ s害 s碍 s礙\n妬 gく iけ iみ荒れ gむ\n妻 gす iせ s帯\n始 iまり掛け gまる iめ iめ掛け s動 s末 s業\n委 gす iせ iね gね祈る s任 s嘱 s棄 s縮 s託 s譲\n姦 gる s淫 s通\n威 gかす gす s伏 s喝 s嚇 s圧 g張り散らす g張る s服 s迫\n娩 s出\n娯 gしむ\n娶 gす iせ gる\n婚 gぐ s入 s姻 s嫁 s約\n媒 s介 s妁 s立 s酌\n媚 iび gび諂う\n媾 s和\n嫁 gぐ g入る\n嫉 gく gむ s妬 s悪 s視\n嫋 iび\n嫌 gい憎む gう s忌 s悪 s気\n嬉 gぶ s戯\n嬲 gり殺す gる\n子 s育\n孕 gむ\n存 iじ上げ gじ寄る s命 s在 s立 s続 s置\n孝 s行 s養\n孤 s立\n学 iび伝え gび取る gび合う gび直す gび知る iび究め gび育む iび覚え gび進む gぶ s修 s問 s習 s道\n孫 s引\n孵 gす gる s化 s卵\n學 gぶ s問\n宅 s送 s配\n宇 s回\n守 iり伝え gり勝つ gり合う iり固め gり導く iり窶れ iり立て gり継ぐ iり育て gり育む gり貫く gる s備 s禦 s秘 s護\n安 gまる gらう gらぐ s住 s名 s坐 s堵 s定 s座 s心 s息 s打 s撫 s産 s眠 s着 s神 s置 s臥 s途 s镹 s養\n完 s了 s備 s勝 s売 s封 s工 s成 s投 s敗 s歩 s治 s泳 s済 s熟 s登 s納 s結 s航 s訳 s読 s走 s遂\n官 s治 s給 s許\n定 iまり掛け gまる iめ gめ置く gめ行う s位 s住 s年 s植 s着 s立 s置 s義\n宛 iて\n実 gらす gる s働 s写 s動 s在 s存 s射 s感 s施 s査 s検 s測 s演 s現 s用 s習 s行 s装 s見 s証 s践 s験\n客 s死 s観 s觀\n宣 gう iべ iべ伝え gる s下 s伝 s告 s布 s戦 s揚 s撫 s教 s明 s言 s誓\n宥 gす iめ gめ帰す gめ摩る gめ賺す s免 s和 s恕\n宰 s制 s領\n害 iめ\n家 s事 s出 s居 s蔵\n容 iれ s喙 s認 s赦\n宿 gす gる s営 s次 s泊 s直 s衛 s陣\n寂 iび iび嗄れ iれ s滅\n寄 iせ iせ付け gせ合う iせ合せ iせ懸け iせ掛け iせ立て gせ返す gせ集まる iせ集め gび起こす gり付く gり倒す iり分け gり切る gり合う gり合わさる gり固まる gり掛かる iり掛け iり揃え gり沿う gり添う gり直す gり立つ iり立て gり縋る gり進む gり集う gり集まる gる s与 s付 s住 s宿 s寓 s捨 s書 s植 s港 s生 s留 s稿 s航 s蔵 s託 s贈 g越す s進 s道 s附 s食\n密 s会 s告 s売 s奏 s封 s接 s栓 s植 s殺 s漁 s猟 s生 s着 s約 s航 s葬 s行 s訴 s談 s輸 s送 s通 s造 s閉 s集\n富 gます iみ栄え gむ\n寐 g転ぶ\n寒 iえ\n寓 s居 s目\n寛 gぐ iげ s恕 s解\n寝 iかし付け gかす iかせ iかせ付け iこけ iせ iせ付け gそべる gむ i i乱れ g付く g倒す g入る g取る i呆け i惚け i比べ g盗る g直す g縮まる i腐れ i草臥れ i覚め i起き i足り g転がす g転がる g転ぶ g込む g返る g過ごす i違え g鎮まる g静まる\n察 gし合う s病 s知\n寤 iめ\n實 s感 s證 s践\n審 gく s判 s問 s尋 s査 s理 s訊 s議\n寫 gす\n寵 s愛 s辱\n寸 s断 s裂 s見\n対 s交 s処 s向 s坐 s塁 s審 s局 s峙 s座 s当 s応 s戦 s抗 s捍 s敵 s晤 s校 s比 s決 s治 s照 s生 s立 s置 s話 s談 s論 s質 s陣 s面 s顔\n寿 gく gぐ\n封 iじ上げ gじ込む iじ込め s入 g切る s印 s口 s止 s殺 s水 s緘 s鎖\n専 s任 s修 s属 s従 s心 s念 s攻 s断 s有 s決 s注 s用 s管 s行\n射 gし入る iし落ち gし貫く gし込む gち倒す gち放つ gち殺す gち砕く gつ i g倒す s入 g出す s出 g切る i向け i当て s影 g払う g抜く i掛け s撃 g放す g斃す s映 i止め g殺す s殺 i留め i立て i竦め s精 g落とす g貫く g込む g返す g通す\n專 s攻 s斷\n尊 gぶ s信 s奉 s崇 s敬 s称 s稱 s重\n尋 gき返す gく iね gね出す gね合う iね合わせ gね回る gね巡る iね当て gね捜す gね歩く iね求め gね漏らす iね試み gね返す gね遣る gめ行く s問 s繹\n對 s審 s抗 s立 s話\n導 iき入れ gき出す gき変える gき込む gく s入 s出 s引 s水 s波\n小 s便 g切る s別 s売 s憩 g戻す s破 g突く g衝く s計\n少 s憩 s考\n尖 iみ付け gむ gらかす gらかる gらす gり勃つ gり立つ gる\n尚 gぶ\n尤 iめ\n尨 s大\n就 gく iけ s任 s位 s労 s園 s学 s官 s寝 s封 s床 s役 s業 s産 s眠 s職 s航 s蓐 s褥 s養\n尻 g込む\n尽 gかす iき iき掛け gくす iれ s力 s瘁\n尾 iけ gけ回す gけ狙う s行\n局 s在 s注 s限\n居 gすくむ iた堪れ gり合わす g並ぶ g付く s住 s候 g合う g合わす i合わせ g坐る g座る g据る s村 g残る i流れ i溢れ s留 g直る s眠 g眠る g着く s睡 g竦まる g静まる g馴染む\n屈 iげ gまる gみ掛かる iみ掛け gみ込む gむ iめ gめ込む s伏 s伸 s従 s托 s折 s指 s撓 s曲 s服 s託 s譲 s起\n届 gく iけ iけ出で iけ出\n屍 s姦\n屏 s息 s禁\n展 gく iけ iげ iべ s圧 s墓 s延 s張 s望 s示 s翅 s覧 s観 s開\n属 s望 s目 s託\n屠 gり去る gる s殺 s腹\n屡 s報 s述\n層 s別 s積\n履 gき古す gき回す iき変え iき捨て iき掛け iき替え iき比べ gき潰す gき継ぐ iき違え gく gみ行う gむ s修 s習 s行 s践 s踐\n屯 s営 s服 s死 s聚 s集\n山 s居 s崩 s積 s籠\n屹 s立\n峙 gつ\n峻 s別 s拒\n崇 iめ gめ祭る iめ立て s拝 s敬\n崛 s起\n崩 iし入れ gし去る iし掛け gす iれ gれ伏す iれ倒れ gれ去る iれ折れ gれ掛かる iれ掛け gれ残る iれ流れ gれ立つ iれ落ち gれ込む s壊 s御 i折れ s潰 s落\n嵌 gまりこむ gまる iめ gめ合わす iめ合わせ iめ替え gめ込む s入\n嵩 iず gむ g張る\n巡 gらす iり上げ gり会う iり出 gり合う iり合わせ gり巡る gり帰る gり戻る gり歩く iり流れ gり照らす gり踊る gり逢う gり還る gる s回 s察 s幸 s廻 s拝 s検 s業 s歴 s演 s狩 s礼 s禮 s航 s行 s見 s視 s覧 s遊 s邏 s閲\n巣 gくう s引 g立つ g籠もる\n工 gむ s事 s作 s夫 s面\n左 s傾 s右 s折 s眄 s袒 s遷\n巧 gむ\n差 gさる iし上げ gし上る gし下ろす iし並べ iし付け gし代わる iし任せ gし伸ばす iし伸べ gし俯く gし入る iし入れ gし出す iし出で iし出 iし初め iし加え gし合う gし向かう iし向け gし含む gし回す iし固め iし変え iし寄せ gし寄る iし広げ iし延べ gし廻す gし引く gし当たる iし当て gし戻す iし押さえ gし招く gし挟まる gし挟む gし掛かる iし掛け iし控え iし換え iし支え gし昇る iし替え gし替わる iし染め iし止め iし添え gし渡す iし留め gし示す iし立て gし継ぐ gし繰る gし置く gし翳す iし落ち gし落とす gし覗く gし許す iし越え gし越す gし込む gし迫る gし送る iし違え gし遣る gし遣わす gし障る iし離れ gし響く gし飾る s免 s入 s別 s図 s圖 s押 s遣 s配\n己 i惚れ\n已 gむ iめ\n巻 gかす gき上がる iき上げ gき下ろす gき付く iき付け iき入れ gき出す iき収め gき取る iき合わせ gき塗る iき変え gき戻す gき戻る iき掛け iき揚げ iき換え gき散らす iき替え iき止め iき留め iき立て iき納め gき結ぶ iき綴じ iき締め gき縢る gき落とす gき起こす gき起こる gき込む gき返す gき返る gき降ろす gく s締\n市 s販\n布 gく s令 s告 s教 s石 s置 s衍 s設 s達 s陣\n帆 i掛け s走\n希 gう gむ s望 s求 s釈\n帥 s先\n師 s事 s承\n席 s巻 s捲\n帯 iび s出 s刀 s剣 s同 s磁 s電\n帰 gす gらす gり付く iり出で iり掛け gり着く gる s一 s京 s仏 s任 s伏 s休 s住 s依 s入 s化 s厩 s去 s参 s合 s営 s国 s城 s塁 s天 s嫡 s宅 s寓 s寮 s属 s山 s岡 s島 s店 s府 s庵 s房 s投 s日 s服 s朝 s来 s東 s洛 s浜 s港 s滅 s省 s着 s社 s米 s納 s結 s耕 s臥 s航 s船 s艦 s英 s藩 s謬 s趨 s農 s還 s邸 s郷 s降 s院 s陣 s隊 s韓 s順 s館\n常 s任 s住 s備 s傭 s免 s勤 s用 s直 s置 s襲 s設 s食 s飲 s駐\n幇 s助\n干 gく gし上がる iし上げ iし並べ iし固め iし広げ gし殺す gし砕く gす i g上がる s与 s出 i割れ g反る s拓 i涸び s渉 s犯\n平 iめ gらぐ iらげ g伏す s伏 s分 s叙 s均 s定 s復 s方 s癒 s章 s臥 s行 s衡 s身\n年 g取る g寄る i老い g老る\n幻 s惑 s想 s滅\n幽 s栖 s棲 s死 s送 s閉\n広 gがり巡る gがり散る gがる gげさす iげ iげ並べ gげ持つ iげ深め iげ重ね iまり栄え gまる iめ iめ伝え s告 s言\n庇 gい合う iい宥め gう s護\n床 s掘 s締\n底 s入 s屈 s止 s触 s通\n店 s仕舞 s卸 s番\n度 gる s外 i外れ g重なる\n座 gらす iりこけ iり付け iり変え iり崩れ iり掛け iり構え iり疲れ gり直す gり直る gり込む iり込め iり飽き gる s乗 s州 s徹 s礁 s禅 s視 s談 s食\n庵 s住\n庶 g幾う s幾\n廃 iめ gる iれ iれ崩れ s刊 s合 s嫡 s学 s弛 s朝 s棄 s業 s止 s滅 s立 s絶 s退 s除 s頽 s黜\n廉 s売\n廓 s清\n廢 s止 s除\n延 gばす iび gび上がる gび広がる iび広げ gび急ぐ gび悩む iび惚け gび拡がる iび長け iべ s伸 s命 s引 s期 s泊 s滞 s焼 s発 s着 s納 s見 s長\n建 gち上がる gち並ぶ gつ iて iて並べ gて出す gて増す gて売る gて放す iて替え gて替わる gて混む gて直す gて込む gて連なる iて連ね s国 s成 s白 s立 s築 s言 s設 s議 s造 s郡 s都\n廻 gす gらす gり巡る gり歩く gる s付 s向 s国 s旋 s游 s漕 s航 s覧 s診 s転 s送 s遊 s達 s避 s附 s頭\n弁 iえ gえ知る iじ立て s償 s別 s明 s済 s疏 s解 s論 s識 s護 s難 s駁\n弄 gい転がす gう gくり回す gくる gぶ gり倒す gり回す iり撫で gる\n式 s微\n弑 s害 s殺 s虐 s逆\n弓 s射 g引く\n弔 gう s問 s慰 s魂\n引 gかす gきちぎる iきちぎれ gきはぐる iきはだけ gきもぎる gきもぐ gき上がる iき上げ gき下がる iき下げ gき下ろす iき付け iき会わせ gき伸ばす gき倒す iき停め iき側め gき入る iき入れ gき写す gき出さす gき出す gき出だす iき分かれ iき分け gき切る gき剝がす gき剝ぐ gき剥がす gき剥く gき剥ぐ gき割る gき包む gき去る gき取らす gき取る iき受け gき合う gき合わす gき吊る iき吊れ gき回す gき外す iき寄せ gき寄る gき帰す gき帰る iき広げ gき延ばす gき廻す iき当て gき戻す gき戻る gき手繰る gき払う gき抜く iき抜け iき抱え gき括る iき捕え iき据え iき掛け gき掴む iき揃え iき提げ iき揚げ iき換え gき摺る gき攣る iき攣れ gき攫う gき放す gき放つ gき散らす iき曲げ iき替え iき束ね iき止め gき歪む iき歪め gき残す gき殺す iき比べ gき毟る gき浚う gき添う gき渡す iき溜め gき潰す iき留め gき直す gき破る gき移す gき移る gき立つ iき立て gき篭もる gき籠もる gき結ぶ gき絞る iき絡げ gき継ぐ gき続く gき緊まる iき緊め gき締まる iき締め gき縛る gき繕う iき纏め gき落とす gき被る gき裂く gき裂ける iき詰め iき請け gき起こす gき越す iき較べ gき込む gき込もる gき返す gき退く iき退け iき連れ iき違え iき避け iき開け gき降ろす iき隠れ gき離す gき鳴らす gこずらう gっこ抜く gっぱたく gっ付く gっ張る gっ担ぐ iっ括め iっ捕まえ iっ捕らえ gっ掛かる iっ掛け gっ掴む gっ掻く gっ搔く gっ繰り返す gっ繰り返る gっ越す gっ込ます gっ込む iっ込め s倒 s接 s援 s決 s湯 s火 s照 s率 s用 s算 s致 s見 s証 s證 s責 s越 s退\n弘 gまる iめ s教 s法 s通\n弛 gむ iめ s張 s緩\n弥 gる g増さる g増す g次り倒す g次る s漫 s綸 s縫\n弯 s曲\n弱 gまる iめ iり掛け gる s化\n張 gらす iり上げ gり付く iり付け gり伸ばす gり倒す gり出す iり出 gり切る gり合う gり合わす iり合わせ gり回す gり回る iり固め gり巡らす iり巡らせ gり廻す gり廻らす gり戻す iり曲げ iり替え gり殺す gり渡す iり立て iり裂け iり詰め gり足す gり込む iり込め iり重ね gり飛ばす gる s行\n強 iい iい付け gがる gまる iめ gめ合う s制 s化 g含む s圧 s奪 s姦 s弁 g張る s打 s振 s攻 s殺 s熱 s直 s行 s襲 s要 s記 s訴 s調 s談 s請 g請り取る g請る s論 s辯 s迫\n弾 gかす gき出す iき出 gき合う iき替え iき比べ gき落とす gき語る gき返す gき過ごす gき飛ばす gき飛ぶ gき鳴らす gく gけさす iけ iけ出 gけ散る gけ返る gけ飛ぶ gます gみ上がる iみ掛け gみ揺らぐ gみ立つ gむ s劾 s圧 s奏\n彈 gく\n彌 g増さる g増す g次る s漫 s綸 s縫\n彎 s入 s曲\n当 gたらす iたり擦れ gたり散らす gたる iて iて付け gて吹く gて嵌まる iて嵌め gて押す gて擦る gて照らす gて込む s惑 s直 s籖 s籤 s選 s面\n形 g作る s容 s成 g造る\n彩 gる s色\n彫 gむ iりつけ gり上がる iり上げ iり下げ iり付け gり出す iり分け gり刻む gり囲む gり残す gり起こす iり足り gり込む gり透かす gり進む iり進め gる s刻 s字 s琢 s金\n影 s響\n彷 s彿 g徨く s徨 s復 s浪\n役 g立つ i立て\n往 gき交う gき着く gき還る gく gる s復 s来 s生 s訪 s診 s返 s還\n征 gく gる s伐 s服 s略 s覇 s討\n徂 s来\n徃 s來\n待 gたす iち付け iち伏せ iち侘び gち倦む iち入れ iち受け gち合う gち合わす iち合わせ iち控え gち明かす gち暮らす gち望む gち楽しむ iち構え iち焦がれ iち疲れ iち眺め iち草臥れ iち設け iち迎え gつ s命 s望 s機 s遇 s避\n律 s動 s唱\n後 gずさる gらす iらせ iれ s伝 s傾 s屈 s悔 s援 s置 s見 g込む s述 s退 g退る s送 s進 s逸\n徐 s航 s行\n徒 s死 s渉 s費 s過 s長 s食\n従 iい用い gう iえ gく iけ gわす s事 s属 s軍\n得 i g乗る s度 s心 s点 s票 i耐え s道\n徘 s徊\n從 gう s事\n御 g坐る g座る s方 s洒落 i覧じ\n復 gる s交 s仇 s位 s元 s党 s円 s刊 s刻 s原 s古 s号 s命 s員 s售 s唱 s姓 s学 s席 s帰 s旧 s業 s権 s權 s活 s籍 s縁 s習 s職 s興 s航 s誦 s調 s讎 s讐 s辟 s配\n循 s守 s環 s行\n微 s分 s動 s吟 s増 g温む g笑う s笑 g笑み返す g笑む s行\n徳 s化\n徴 gす s兵 s労 s募 s収 s取 s求 s用 s発 s税 s罰 s集\n徹 gす gる s夜 s底 s照 s見\n心 s中 g付く s会 i得 i懸け g打つ i掛け g搏つ s服 s痛 g行く s配 s酔 s願\n必 s修 s敗 s発 s読\n忌 gみ嫌う iみ恐れ gみ慎む gみ籠もる iみ避け gむ s諱 s避\n忍 gばす iばせ gび会う gび入る iび入れ iび出で iび出 iび受け gび寄る gび歩く gび泣く gび漂う gび笑う gび込む gび逢う gぶ s受 s従 s耐 s苦\n忖 s度\n志 gす s向 s望 s願\n忘 gれさす iれ gれ去る iれ掛け s却 s失\n忙 iて s殺\n応 iえ gえ返す s募 s化 s召 s呼 s唱 s対 s射 s待 s戦 s接 s援 s札 s用 s答 s訴 s談 s諾 s酬\n忠 s告 s諌 s諫\n快 s勝 s復 s投 s気 s演 s癒 s眠 s談 s諾 s走\n念 iじ上げ s仏 s佛 s持 s誦 s願\n忿 s怒\n怒 gらす iり付け gり悲しむ gり狂う gり立つ gり罵る gる s号 s張 s罵 i鳴り上げ i鳴り付け g鳴り合う g鳴り散らす i鳴り立て g鳴り込む g鳴り返す g鳴り飛ばす g鳴る\n怕 iれ\n怖 iじけ iじ iれ gれ入る\n思 gい上がる iい乱れ gい付く iい付け gい余す gい余る gい侮る gい倦む gい入る iい入れ gい出す iい出で gい切る gい到る gい及ぶ gい取る gい合う gい合わす iい合わせ gい回す iい固め iい変え iい定め gい寄る gい屈す gい巡らす gい巡る iい広め gい廻らす gい当たる iい当て gい忍ぶ gい悩む gい惑う gい慣らす iい慰め gい成す gい抱く iい捨て iい掛け gい描く gい断つ gい明かす iい染め iい極め gい止まらす gい止まる iい止め gい残す gい残る iい比べ iい決め gい沈む gい泛かぶ iい泛かべ gい浮かぶ iい浮かべ gい浸る gい為す iい焦がれ iい焦 gい煩う gい留まる iい留め iい疲れ gい痛む gい直す gい知らす gい知る gい立つ gい紛らす gい置く gい耽る gい至る iい見 gい計る iい設け iい詰め gい誤る iい諦め gい起こす iい較べ gい込ます gい込む gい辿る gい返す gい迫る gい迷う iい連ね gい過ごす iい違え gい遣る iい重ね iい鎮め iい隔て iい馳せ gう iし入れ iし召し分け gし召す iし埋もれ iし惚れ iし捨て iし染み iし染め iし絶え iし萎れ gす gわす s弁 s念 s惑 s惟 s慕 s料 s案 s考 s量\n怠 iけ gる s屈 s業 s納\n怡 gしむ s楽\n急 gかす iかせ gき立つ iき立て gき込む gぎ帰る gぎ歩く gく gぐ s伸 s冷 s募 s告 s報 s増 s変 s死 s派 s減 s熱 s航 s落 s行 s襲 s設 s転 s轉 s迫 s追 s送 s逝 s造 s進 s騰\n性 s交\n怨 gむ s嗟 s嫉\n怪 iしみ咎め iしみ恐れ gしむ s我 s死 s演\n怯 iえ gえ上がる gえ戦く iじ恐れ iじ疲れ gむ iれ\n怺 iえ\n恃 gむ\n恊 s議\n恋 gい恋う gい慕う iい求め iい焦がれ gい返す gう gし付く iし掛け s愛 s慕 s着\n恍 iけ\n恐 gれたじろぐ iれ gれ入る gれ嫌う iれ怯え gれ悩む gれ慄く gれ慎む gれ憎む gれ憚る gれ戦く gれ畏まる gれ祭る gれ竦む s喝 s嚇 s怖 s悦 s懼 s縮 s迫\n恙 gむ\n恢 s弘 s張 s復\n恤 gむ s兵\n恥 gじらう iじ gじ入る gじ悲しむ gじ憤る iじ畏れ gじ赫く\n恨 gみ合う gみ嘆く gみ怒る gみ憤る gむ\n恩 s借\n恫 s喝\n恭 s悦 s賀 s順\n息 gむ g吹く g巻く g張る g急く g衝く g詰まる\n恵 iまれ iみ与え gむ s与 s投 s撫 s送\n悃 s願\n悄 iれ i気 g気込む g気返る\n悋 s気\n悔 iい gい悲しむ iい改め gい返す gやむ s俊 s悛 s悟\n悖 gる s反 s戻\n悟 gらす gり済ます gり澄ます gり知らす gり表す gる s入 s得 s言\n患 gい付く iい出で gう\n悦 gび勇む gび憩う gび退く gぶ s服 s楽\n悩 gます gみもがく gみ抜く gみ明かす gみ苦しむ gみ躊躇う gむ s乱 s殺\n悪 iたれ iびれ gむ s化 s戯 s投 s用 s罵\n悲 gしみ嘆く gしむ s嘆 s愁 s慟 s憤 s歎 s観\n悶 iえ gえ喘ぐ gえ悩む iえ悶え gえ死ぬ gえ泣く gえ狂う gえ苦しむ gえ踊る s死 s着 s絶 s躁\n悸 iれ\n悼 gみ悲しむ gむ s惜\n情 s死\n惑 gい歩く gう gわす s乱 s問 s溺\n惓 gむ\n惘 iれ\n惚 iけ iれ gれ合う gれ込む i気\n惜 gしみ合う gしむ s敗\n惟 i\n惠 s撫\n惧 iれ\n惨 s敗 s死 s殺 s落\n惱 gむ\n想 gい出す gい到る gい巡る gい抱く gい描く iい浮かべ gい起こす iい重ね gう s像 s出 s到 s及 s定 s望 s見 s豫 s起\n惹 gかす iき入れ iき寄せ gき起こす s起\n愁 iえ s嘆 s歎 s訴\n愉 gします gしむ s悦\n愍 gれむ s察 s笑\n意 s味 s図 s圖 s見 s訳 s識\n愕 gかす gく\n愚 g図る s弄 g痴る s考\n愛 gしむ gし合う iで gで楽しむ s吟 s唱 s好 s寵 s惜 s慕 s撫 s玩 s用 s着 s翫 s聴 s育 s蔵 s誦 s読 s護 s賞 s重 s顧 s飲\n感 gじさす gじ入る gじ取る gじ合う iじ掛け gじ直す g付く s作 s佩 s光 s動 s化 s取 s受 s合 s吟 s嘆 s奮 s孚 s得 s心 s応 s恩 s悟 s愴 s服 s染 g染る s歎 s泣 s激 s知 s精 s覚 s覺 s謝 s賞 s銘 s電\n愧 iじ s死\n愬 iえ\n慄 gう iえ gえ上がる gく gわす\n慈 gしみ合う iしみ育て gしみ育む gしむ s養\n慌 gてふためく iて gて惑う gて腐る gて込む gて返る gて驚く\n慎 gみ従う iみ恐れ iみ畏れ gむ s思\n慕 gい寄る gい望む iい求め gう\n慙 s愧 s死\n慚 s愧\n慟 s哭\n慢 s延 s心 s罵\n慣 gらす iれ iれ初め gれ合う iれ用い gれ親します gれ親しむ gわす iわせ s熟 s用\n慥 iかめ\n慨 gく s嘆 s歎\n慫 s慂\n慮 gる\n慰 gむ iめ gめ励ます gめ労わる gめ合う s労 s問 s安 s撫 s留 s藉 s諭 s謝\n慴 iえ iれ s伏 s憚\n慶 gぶ s祝 s賀\n慷 s慨\n慾 g張る s求\n憂 iえ gえ戦く s喜 s悶 s慮\n憎 gみ厭う gみ合う gみ嫌う iみ恐れ gみ恨む gみ笑う iみ足り gむ s悪\n憐 gれみ労わる gれみ悲しむ gれみ笑う gれむ s察\n憑 gく iけ gる s依 s拠\n憔 iれ s悴\n憚 gる\n憤 gる s怒 s慨 s死 s激 s発 s起\n憧 iれ gれ止む s憬 i憬れ\n憩 gう gむ\n憫 gれむ s察 s笑\n憬 iれ\n憶 gい出す gい起こす gい返す gう iえ s測\n憾 gむ\n懇 s望 s談 s請 s願\n懈 s怠\n應 s召 s用\n懊 s悩\n懐 iい浮かべ gかしむ gく iけ s中 s古 s妊 s抱 s柔 s疑 s胎\n懲 iらしめ gらす iり s戒 s罰\n懴 s悔\n懶 iけ\n懸 gかる iけ iけ捨て gけ放す gけ隔たる iけ隔て iけ離れ s吊 s垂 s念 s想 s架 s濁 s絶 s隔\n懺 s悔\n懼 iれ\n懾 s伏\n戀 s愛\n戎 s装\n成 gし掛かる gし置く iし遂げ gす gらす gり上がる gり下がる gり代わる gり勝る gり合う gり変える gり変わる gり掛かる iり掛け gり替わる gり済ます gり立つ gり込む iり遂げ gる s人 s仏 s功 s型 s存 s就 s形 s敗 s業 s熟 s稿 s立 s端 s約 s育 s道 s長\n我 s慢\n戒 iめ gめ合う iめ高め s告 s心 s慎 s飭\n戡 s定\n戦 gい取る gう gがす iき震え gぎ立つ gく gぐ gわし合う gわす s争 s勝 s慄 s捷 s栗 s死 s歿 s没 s病死 s闘 s鬪\n截 gち切る iち切れ gち割る gつ gる s取 s断 s斷\n戮 s殺\n戯 iけ gけ掛かる gらす iれ gれ付く gれ合う gれ回る gれ掛かる gれ笑う gれ遊ぶ\n戰 s争 s慄 s栗 s歿 s爭\n戴 gく\n戸 g惑う\n戻 iし入れ iし加え gす gらす iり出 gり掛かる iり掛け gり着く gる s入\n所 s在 s属 s屬 s持 s掌 s有 s望 s期 s立 s管 s蔵 s轄\n扇 iぎ入れ gぎ返す gぐ s動 s情\n扈 s従\n手 s交 g仕舞う g伝う g伝わす s入 s写 s刷 g古摺らす g古摺る i向え g向かう i向け g子摺らす g子摺る s当 g慣らす i慣れ i懐け i懸け s抄 g折る g招く g挟む i掛け i控え s攫 g放す s書 g渡す s渡 s紡 s紬 s継 s続 i繰り上げ i繰り寄せ g繰り戻す g繰り込む g繰る s術 s記 s配 g間取る g離す i馴れ\n才 s覚 g走る\n打 gたす gちかます gちのめす iちまけ gち上がる iち上げ gち下す gち下ろす iち付け gち仰ぐ gち任す iち任せ gち伏す iち伏せ gち伸ばす gち倒す iち倒れ gち倦む gち克つ gち入る iち入れ gち出す iち分け gち切る gち刻む gち剝がす gち割る gち勝つ gち取る gち叩く gち合う gち合わす iち合わせ gち向かう gち囃す gち回す iち固め gち壊す iち変え gち外す gち嬲る gち守る iち寄せ gち寄る gち寛ぐ gち崩す gち帰る iち広げ iち建て gち張る gち弾く gち当たる iち当て iち従え gち急ぐ gち戻す gち払う gち折る gち抜く gち拉ぐ gち振る iち捨て iち据え gち掛かる iち掛け gち揃う gち揚がる iち揚げ gち放す gち放つ gち散らす iち数え gち斃す gち断つ iち明け gち晴らす iち暮れ iち替え gち枯らす iち棄て iち樹て gち欠く iち止め gち歩く gち殺す gち毀す gち沈む gち消す gち減らす gち湿る gち滅ぼす gち漏らす gち潰す iち疲れ gち直す iち眺め gち砕く gち破る iち空け iち突け iち立て iち絶え gち継ぐ gち続く iち群れ iち興じ iち萎れ gち落とす iち被せ gち被る iち見 iち解け gち語る gち負かす iち負け gち貫く iち越え gち越す gち跨がる gち込む gち返す iち退け gち逃がす iち連れ iち進め gち違う iち違え gち遣る gち重なる gち開く iち開け gち降ろす gち除く gち集う gち震う iち震え iち震わせ gち霞む gち靡く gち響く iち顫え gち飾る gち騒ぐ gち驚く gち鳴らす gち鳴る gっこ抜く gったくる gった切る gっちゃらかす gっちゃる gっぱなす iっ付け iっ倒れ iっ壊れ iっ掛け gっ欠く gっ潰す iっ潰れ iっ続け gっ飛ばす iっ魂消 gつ s倒 s刻 s捕 s撲 s擲 s水 s点 s破 s算 g裂く s設 s診 s開 s電\n払 iい上げ iい下げ gい出す gい去る gい取る gい合う gい噛る gい崩す gい戻す gい打つ iい捨て gい残す iい清め gい渡す gい落とす gい込む iい退け gい除く iい除け gい飛ばす gう gわす s底 s拭 s開\n托 s塔 s鉢\n扞 s格\n扠 g措く g置く\n扣 iえ s除\n扮 s装 s飾\n扱 iい付け gう iき上げ gき下ろす gき使う gき取る iき混ぜ iき立て gき落とす iき雑ぜ gく gぐ\n扶 iけ gけ起こす s助 s持 s植 s殖 s翼 s育 s養\n批 s准 s判 s正 s評 s難\n扼 s殺 s腕\n承 iけ gけ継ぐ gる s伏 s合 s引 s服 s知 s継 s繼 s認 s諾\n抃 s舞\n抄 gく s出 s記 s訳 s錄 s録\n抉 iじ上げ iじ入れ gじ放す iじ開け gり出す gり刻む gり取る gり回す iり広げ iり拡げ iり捨て gり掘る iり立て gり込む gり返す gり飛ばす gる iれ s剔\n把 gまる s持 s捉 s握\n抑 iえ iえ付け gえ込む gぐ s制 s圧 s止 s留\n抓 iけ gむ gる\n投 iげ iげ上げ gげ下ろす iげ与え iげ付け gげ伏す gげ倒す iげ入れ gげ出す iげ出で iげ分け gげ勝つ gげ合う gげ戻す gげ打つ iげ捨て iげ掛け iげ棄て gげ渡す iげ皺め gげ落とす gげ込む gげ返す gげ遣る gげ配る gげ飛ばす s下 s与 s了 s企 s入 s出 s函 s合 s売 s宿 s射 s影 s擲 s映 s書 s棄 s獄 s球 s石 s票 s稿 s薬 s資 s身 s錨 s開票 s降 s餌\n抖 s擻\n抗 gう s争 s告 s命 s弁 s戦 s拒 s米 s言 s議 s酸\n折 gりずらす iり上げ iり下げ iり乗せ gり入る gり取る gり合う gり回す gり屈む iり屈め iり掛け gり敷く gり曲がる iり曲げ iり束ね iり混ぜ iり焼べ gり畳む gり直す iり立たせ gり込む gり返す gり返る gり重なる iり重ね gり開く iり食べ gる iれ gれ伏す gれ入る gれ合う iれ崩れ gれ撓む gれ曲がる iれ欠け gれ臥す iれ裂け gれ込む gれ返る gれ重なる gれ飛ぶ s中 s伏 s半 s損 s檻 s毀 s衝 s衷\n抛 iげ gり出す iり投げ iり捨て gり込む gる s擲 s棄\n抜 gかす gかる iきん出 iき側め gき出す iき出 gき去る gき取る iき合わせ gき差す gき打つ gき払う iき捨て gき放す gき放つ gき晒す gき返す iき連ね iき集め gく iけ gけ上がる iけ上げ gけ代わる gけ入る gけ出す iけ出で iけ出 gけ去る gけ変わる iけ失せ gけ替わる iけ落ち gけ通る gけ遣る s刀 s刺 s剣 s去 s擢 s根 s歯 s爪 s粋 s糸 s萃 s重 s針 s錨 s魂\n択 gぶ gる\n披 gく s歴 s瀝 s見 s読 s講 s閲 s露 s髪\n抬 iげ iげ掛け s頭\n抱 iえ iえ上げ gえ下ろす iえ入れ gえ取る gえ持つ gえ直す gえ起こす gえ込ます gえ込む gえ降ろす gかす iき上げ gき下ろす gき付く iき伏せ gき倒す iき入れ iき出で gき包む gき取る gき合う iき合わせ gき回す iき寄せ iき抱え gき捕る iき支え iき暖め iき替え iき止め gき渡す iき温め iき留め gき直す gき着く iき竦め iき締め gき縋る gき起こす gき込む gき返す iき飽き gく s卵 s合 s懐 s括 s持 s擁\n抵 s抗 s梧 s膠 s触\n抹 s殺 s消\n押 iさえ iさえ付け gさえ負う gさえ込む gしこくる gしずらす iしひしゃげ gし上がる iし上げ gし上る iし下げ gし並ぶ iし並べ gし仆す iし付け iし伏せ gし倒す iし傾け gし入る iし入れ gし出す iし分け gし切る gし割る gし動かす gし包む gし匿す gし及ぼす gし叩く gし合う iし向け gし回す iし固め gし圧す gし坐る iし垂れさせ iし堪え gし塞ぐ iし寄せ iし尋ね gし巻く iし広げ iし広め iし当て gし戴く gし戻す gし払う iし抑え gし抱く gし拉ぐ iし拡げ gし拭う iし捕まえ iし掛け gし揉む gし揺すぶる gし揺らす gし揺るがす iし撫で iし曲げ iし止め gし歩く gし殺す iし沈め gし流す iし流れ gし浸す gし渉る gし渡る iし溢れ gし滑らす gし滑る gし潰す iし潰れ gし照る gし犇めく iし留め gし登る iし着せ gし破る gし移る iし空け iし立て iし籠め iし締め gし縮まる iし縮め gし落とす iし薦め gし被さる iし被せ gし計る gし詰まる iし詰め iし負け gし走る gし踏む gし転がす gし込む iし込め gし返す gし迫る iし退け gし通す gし通る gし進む iし進め gし遣る gし重なる iし鎮め gし開く iし開け iし除け iし隔て gし隠す gし頂く gし飛ばす gし黙る gす gっ取る iっ嵌め iっ捏ね gっ放す gっ放る gっ殺す gっ被す iっ魂消 s下 s印 s収 s土 s売 s妨 s捺 s航 s送 s領\n抽 gき出す s出 s籤 s象 s選\n担 gい立つ gい運ぶ gう iぎ上げ gぎ下ろす gぎ出す gぎ込む gぐ iげ gわす s任 s保 s当\n拆 gす\n拈 gり出す gり示す gる s出 s却 s弄 s来\n拉 gぎ潰す gぐ iげ s北 s致 g致る\n拌 gす\n拍 gつ s動 s手\n拐 gう s取 s帯\n拒 gぐ gむ gる s否 s斥 s止 s絶 s食\n拓 gく iけ s植 s殖\n拔 gく s抄\n拗 iけ iじくれ iね gらす iらせ iれ s糸\n拘 gわる s執 s引 s提 s束 s泥 s留 s禁 s置\n招 gき下ろす iき入れ iき寄せ iき用い gき込む gき返す gき降ろす iき集め iぎ寄せ gく iじ入れ gじ込む iび寄せ gぶ s併 s喚 s待 s来 s聘 s致 s請 s降 s集\n拝 gます gみ倒す gみ取る gみ祭る gむ s伏 s借 s受 s呈 s命 s察 s情 s手 s承 s揖 s火 s眉 s礼 s聴 s見 s観 s読 s請 s謁 s賀 s趨 s跪 s辞 s陽 s領 s顔\n拠 gる s出 s金\n拡 gがる gげさす iげ iげ深め gまる iめ s充 s大 s布 s幅 s延 s張 s散\n括 iし上げ iり付け iり入れ iり寄せ gる iれ s弧 s約\n拭 iい付け gい去る gい取る gう iき乱れ gき倒す gき取る gき払う iき改め gき残す iき浄め gき消す iき清め gき磨く gき落とす gき込む gく\n拮 s坑 s抗\n拱 gく gむ s手\n拵 iえ iえ替え gえ直す\n拷 s問\n拾 iい上げ iい入れ gい出す iい加え gい取る gい持つ iい掛け gい残す iい育て iい集め gう s得 s集\n拿 s捕\n持 gたす gち上がる iち上げ gち下る iち付け iち代え iち会わせ iち伝え iち備え gち入る gち出す gち去る gち古す gち合う gち合わす iち合わせ gち回る iち堪え iち変え gち寄る gち崩す gち帰る gち戻る gち扱う iち抱え iち掛け iち換え iち替え gち来たす gち歩く iち添え gち直す gち直る gち越す gち込む gち返す gち返る gち運ぶ gち降る gつ gて余す gて囃す gて成す gて扱う s久 s参 s続 s重\n挂 s冠 s錫\n指 iし付け iし入れ gし出す gし勝つ iし向け gし延ばす iし当て gし挟まる gし挟む iし掛け iし替え iし添え gし示す iし立て gし継ぐ gし翳す gし込む s令 s南 s名 s向 s呼 s命 s嗾 s図 s定 s導 g差す s弾 s揮 s摘 s教 s斥 s点 s示 s顧\n按 s分 s排 s摩 s腹 s配\n挌 s闘\n挍 s合\n挑 gみ合う gみ戦う gみ掛かる gむ s戦 s撥 s発\n挙 gがる iげ iげ列ね gる s上 s兵 s式 s手 s用 s示 s行 s証\n挟 gます gまる iみ上げ iみ付け iみ入れ gみ切る gみ刻む gみ取る iみ留め gみ込む gむ s撃\n挨 s拶\n挫 gく iけ iけ掛け s傷 s折 s滅\n振 gい落とす gらす gりかぶる gりたくる gりちぎる gりもぎる gりもぐ iり上げ iり下げ gり下ろす gり乱す iり乱れ iり付け gり仰ぐ iり入れ gり出す iり分け gり切らす gり切る gり動かす gり叩く gり合う gり向かす gり向く iり向け gり回す gり廻す iり当て gり戻す gり払う iり投げ gり捌く iり捨て iり掛け gり撒く gり放す gり放つ iり替え gり替わる iり棄て gり止む iり混ぜ gり照らす gり立つ iり立て gり絞る gり翳す iり落ち gり落とす gり解く iり起き gり起こす gり込む gり返す gり返る gり降ろす gり離す gり飛ばす gり鳴らす gる iるい捨て gるう iるえ gる舞う gる舞わす iれ s作 s励 s動 s勵 s張 s盪 s粛 s興 s蕩 s起\n挵 iり出\n挺 s身 s進\n挽 gく s回 s砕\n挾 gむ\n挿 gさる iし交ぜ iし入れ gし挟む iし替え gし飾る gむ iれ s入 s訳 g頭す\n捉 iえ gえ成す gえ直す gえ返す iまえ gまる iらえ\n捌 gかす iき入れ iき分け gく iけ\n捏 iち上げ gねくる iね gね上がる iね上げ gね合わす iね合わせ gね回す gね回る gね返す s和 s造\n捕 gえ掛かる gえ移す iまえ iまえ掛け gまる gむ iらえ iらまえ gらまる iらわれ iり押さえ gり逃がす gる s捉 s掴 s殺 s獲 s縛 s護 s逐 s食\n捗 gる g取る\n捜 gし出す iし出で gし回る iし当て gし歩く iし求め iし疲れ iし集め gす s査 s求 s索\n捥 gぎ上がる iげ落ち\n捧 iげ gげ持つ s呈 s持 s読\n捨 iて gて去る gて置く s象\n捩 iじくれ iじれ gじれ曲がる gじ上がる iじ上げ iじ伏せ gじ倒す iじ入れ gじ切る gじ合う gじ向く iじ向け gじ外す gじ戻す gじ曲がる iじ曲げ iじ空け gじ絞る gじ込む iり上げ gり倒す iり入れ iり出 gり取る gり合わす iり合わせ gり捩る gる iれ gれ上がる gれ合う\n据 iえ iえ並べ iえ付け iえ替え gえ直す gえ置く s付 s銃\n捲 iき上げ iき入れ iき揚げ gき散らす gき起こす gき起こる gき込む gき返す gく iし上げ iし掛け iし立て gらす gり上がる iり下げ gり下ろす gり取る iり立て gり返す gり返る iり退け gる iれ gれ上がる iれ出 gれ返る gれ開く\n捷 gつ s利\n捺 gす s印 s染\n捻 gくり回す gくる iくれ gくれ曲がる iじくれ iじれ gじれ曲がる iじ上げ iじ伏せ gじ倒す gじ切る iじ向け gじ曲がる iじ曲げ gじ込む iり上げ gり倒す gり入れる gり出す gり回す gり戻す gり殺す gり潰す gり示す gる s出 s挫 s転\n掃 gい落とす gき下ろす gき出す gき取る iき寄せ iき捨て iき撫で gき散らす gき消す iき清め gき落とす gき返す iき集め gく s射 s攘 s海 s滅 s蕩 s討 s除\n授 gかる iけ iけ与え s与 s乳 s受 s姓 s戒 s業 s精 s與 s賞\n掉 iり立て\n掌 gる s握 s理\n掏 gり取る gり替わる gる\n排 s便 s出 s列 s卵 s尿 s撃 s斥 s気 s水 s泄 s煙 s膿 s臨 s菌 s血 s除 s風\n掘 gらす gり上がる iり上げ iり下げ iり付け gり出す iり出で iり分け gり取る gり回す iり固め gり崩す gり帰る iり広げ iり当て gり抜く iり捨て gり散らす iり替え gり残す gり潜る gり穿つ iり窪め gり貫く gり起こす gり込む gり返す gり進む iり進め gり開く iり開け gる iれ s削 s採 s設 s進 s鑿 s開\n掛 gかり合う iかり詰め gかる iけ iけ並べ gけ合う gけ合わさる gけ合わす iけ合わせ gけ回す gけ崩す gけ廻す gけ戻す gけ持つ iけ捨て iけ換え gけ放す iけ替え gけ残る gけ流す gけ渡す gけ直す gけ継ぐ gけ足す gけ込む iけ連ね gけ違う iけ違え gけ隔たる iけ隔て iけ離れ s算 s買 s錫\n掠 iめ gめ去る gめ取る gり取る gる iれ gれ戦く s取 s奪\n採 iり上げ iり入れ iり挙げ gり置く iり集め gる iれ s便 s决 s取 s寸 s尿 s択 s掘 s撮 s暖 s決 s油 s炭 s点 s用 s石 s種 s納 s血 s訪 s譜 s金 s鉱 s錄 s録 s長 s集 s食\n探 gし出す gし回る gし廻る iし当て gし散らす gし歩く gし残す iし求め iし疲れ iし集め gす iね iめ iり入れ gり出す gり取る gり合う gり回す gり回る iり当て gり歩く iり求め gり辿る iり集め gる s偵 s勝 s察 s尋 s査 s梅 s検 s求 s測 s知 s究 s索 s聞 s花 s見 s訪 s針 s険\n掣 s肘\n接 gぎ合わす iぎ合わせ gぐ s伴 s写 s到 s収 s受 s合 i吻け s吻 s地 s客 s尾 s岸 s待 s戦 s渉 s着 s種 s続 s舷 s衝 s見 s触 s近 s遇 s雪\n控 iえ s訴 s除\n推 gう iし上げ gし及ぼす iし広め gし測る gし移る iし立て gし計る iし詰め iし進め gし量る gし開く gす iめ s任 s参 s奨 s定 s察 s度 s戴 s拡 s挙 s挽 s敲 s断 s服 s測 s理 s知 s称 s移 s算 s考 s薦 s計 s認 s諒 s論 s賞 s輓 s辞 s進 s選 s重 s量 s開\n掩 gい塞ぐ gい隠す gう s蔽 s護\n措 s定 s弁 s置\n掬 iい上げ iい入れ gい出す gい取る iい掛け gい落とす gい込む gう gぶ gみ出す\n掲 iげ gげ持つ gげ渡す gげ置く s上 s出 s揚 s示 s載 s額\n掴 iまえ gます iませ gまり合う gまり立つ gまる iみ上げ gみ出す gみ取る gみ合う iみ変え iみ捨て gみ掛かる gみ散らす iみ止め gみ殺す gみ潰す gみ直す iみ締め gみ起こす gみ返す gみ食う gみ齎す gむ\n掻 gい乾かす gい出す gい取る gい拭う gい摘む iい撫で gい潜る gい繕う gい繰る iい退け gい遣る iき上げ gき上る gき下ろす iき並べ gき乱す iき乱れ iき入れ gき出す iき分け gき切る gき削る gき取る gき口説く iき合わせ gき回す iき垂れ gき壊す iき寄せ gき崩す iき広げ gき慣らす gき抉る gき抱く gき捜す iき捨て gき探る iき揚げ iき撫で gき攫う gき散らす gき暗す iき暮れ gき曇る gき毟る iき消え gき消す iき混ぜ gき漁る gき潰す gき濁す gき直す gき破る gき穿る gき立つ iき立て gき荒らす gき落とす gき裂く gき起こす gき込む iき退け gき進む iき集め iき雑ぜ gき鳴す gき鳴らす gく gっ払う gっ捌く gっ掃く gっ飛ぶ s爬 s破\n揃 gう iえ gえ持つ iえ調べ\n揉 gみしだく iみ上げ gみ下す gみ出す iみ出 gみ合う gみ合わす iみ合わせ iみ固め gみ嬲る gみ押す gみ拉く iみ捏ね gみ搾る gみ摩る gみ消す gみ潰す iみ立て gみ絞る gみ解す gみ転がす gみ込む gみ返す gみ騒ぐ gむ iめ gめ返す s捏 s捻\n描 gかす gき出す iき分け iき掛け gき直す gき足す gき込む gく s写 s出 s画 s破\n提 iげ s供 s出 s唱 s挈 s携 s撕 s案 s示 s言 s訴 s議 s起 s醒\n插 s入\n揖 s譲\n揚 gがる iげ s棄 s水 s発 s言 s錨 s陸\n換 iえ gわる s価 s入 s地 s気 s水 s物 s算 s羽 s装 s言 s金\n握 gらす gり倒す gり取る gり合う gり合わす iり合わせ gり回す iり変え gり掛かる iり掛け gり擦る iり替え gり殺す gり潰す gり直す iり締め iり詰め gり込む gり返す gる s手 s髪\n揣 s摩\n揭 iげ\n揮 s毫 s灑 s発\n援 gう iけ s助 s引 s朝 s用 s護\n揶 s揄\n揷 s入\n揺 gぎ立つ gさぶり動かす gさぶり落とす gさぶる gすぶり回す gすぶり起こす gすぶり返す gすぶる iすり上げ iすり下げ gすり動かす iすり掛け iすり立て gすり落とす gすり起こす gする iすれ gらぐ gらす iらせ gらめかす gらめき上る gらめき動く gらめく gららぐ iられ iり上げ iり下げ gり動かす gり戻す iり立て gり落とす gり起こす gり返す gり零す gる gるがす iるぎ出で iるぎ出 gるぐ iれ gれ上る gれ下がる gれ動かす gれ動く gれ合う gれ惑う gれ止む gれ漂う iれ潰れ gれ返す gれ通る gれ響動めく s動 s撼 s曳 s蕩\n損 gなう iね s傷 s免 s壊 s失 s耗\n搏 gつ s動\n搔 gい摘む gい潜る iき上げ gき乱す gき出す iき分け gき切る gき削る gき取る gき回す iき寄せ gき廻す gき抱く iき撫で gき毟る iき消え gき消す iき混ぜ gき登る iき立て gき落とす iき退け iき集め gき鳴らす gく gっ払う s把 s爬\n搖 iれ s動\n搗 iき合わせ iき固め iき混ぜ gく gち割る\n搜 s索\n搦 gみ合う gむ iめ gめ取る gめ捕る\n搬 gぶ s入 s出 s送 s運\n搭 iせ s乗 s載\n携 iえ gえ持つ gわる s帯 s行\n搾 iり上げ gり出す gり取る iり固め gる s乳 s出 s取 s汁 s油\n摂 iり入れ gる s動 s取 s受 s待 s生 s養\n摑 iまえ gます gまる gみ取る gみ殺す gみ潰す gみ起こす gむ\n摘 iみ上げ iみ入れ gみ出す gみ取る iみ合わせ iみ捨て gみ採る iみ添え gみ落とす gみ読む iみ集め gむ s便 s出 s心 s挙 s採 s果 s発 s示 s芯 s芽 s記 s載 s録\n摧 s破\n摩 iり上げ gり下す gり下ろす gり切る iり切れ gり変わる gり寄る iり掛け iり替え gり替わる gる iれ gれ合う s損 s擦 s滅 s砕 s耗\n摭 gう\n摶 gつ\n摸 s倣 s写 s索 s造\n摹 s写\n摺 gり上がる gり切る gり動く gり合わす iり合わせ iり寄せ gり寄る iり抜け iり替え gり減る gり潰す gる s伏\n撃 gたす gち下ろす gち倒す gち取る gち合う gち墜とす gち壊す gち崩す gち払う gち抜く gち放す gち放つ iち止め gち殪す gち殺す gち漏らす gち砕く gち破る gち落とす gち貫く gち込む gち返す gち除く gち鳴らす gつ s墜 s攘 s沈 s滅 s砕 s破 s退\n撒 iき付け iき捨て gき散らす gき直す gく s布 s播 s水\n撓 gう gむ iめ gる i垂れ g垂れ寄る g垂れ掛かる\n撚 iり合わせ gる s糸\n撞 gく s着\n撤 s兵 s去 s収 s回 s廃 s退 s饌\n撥 gく gねかす iね gね上がる iね上げ iね付け gね戻る gね掛かる iね掛け gね散らす gね散る gね残す gね返す gね返る iね退け iね除け gね飛ばす gね飛ぶ s水\n撫 gす iで iで上げ iで下げ gで下ろす iで付け gで回す gで摩る gで擽る gで消す gで計る gで転がす gる s育\n播 gき散らす gく s殖 s種\n撮 gす gみ出す gむ gらす gり下ろす iり分け iり比べ iり溜め gり直す iり貯め gり逃がす iり進め gる s入 s影 s映\n撰 gび取る iび退け gぶ gりすぐる gる s上 s修 s択 s文 s用 s述\n撲 gつ iり付け gり倒す gり殺す gり返す gり飛ばす gる s殺 s滅\n撹 s乱 s拌\n撿 s査\n擁 s立 s蔽 s護\n擂 iり入れ iり混ぜ gり潰す gり砕く gり込む gる iれ s潰\n擅 s断 s斷\n操 gり踊る gる s作 s帆 s業 s練 s縦 s舵 s車\n據 gる\n擡 iげ iげ掛け s頭\n擢 s用\n擤 gむ\n擦 iめ gり上がる iり上げ gり下ろす gり付く iり付け gり伸ばす gり入る gり出す gり切る iり切れ iり剝け gり剥く gり剥ぐ iり剥け gり取る gり合う gり合わさる gり合わす iり合わせ gり変わる gり嬲る iり寄せ gり寄る iり抜け iり替え gり替わる gり歩く gり消す iり混ぜ gり減らす gり減る gり潰す iり立て iり落ち gり落とす iり責め gり込む gる iれ gれ交う gれ合う gれ合わす gれ違う\n擧 iげ s示\n擬 iえ s装\n擯 s斥\n擱 gく s坐 s座 s筆\n擲 gく gる\n擴 gまる s布\n擽 gり合う iり立て gる\n擾 s乱\n攀 gじり上る iじ iじ分け gじ登る\n攘 gう\n攣 gる iれ\n攪 s乱 s拌\n攫 gい取る gう iまえ gむ\n支 gう iえ gえ合う gえ持つ gく s保 s出 s度 s弁 g払う g払わす s持 s援 s給 s配\n收 iめ s獲 s納\n攷 s察\n改 iえ gまる iめ s任 s作 s修 s元 s制 s印 s号 s名 s善 s変 s姓 s宗 s定 s廃 s心 s悛 s悟 s悪 s撰 s新 s易 s替 s札 s正 s測 s版 s租 s称 s稿 s竄 s築 s組 s編 s良 s葬 s行 s装 s製 s訂 s設 s訳 s貨 s質 s造 s進 s選 s鋳 s革 s題\n攻 iめ gめ上がる gめ上る gめ下す gめ下る iめ伏せ gめ倦む gめ入る gめ取る gめ合う gめ囲む iめ寄せ gめ寄る iめ懸け gめ掛かる iめ掛け gめ殺す gめ滅ぼす gめ潰す gめ登る gめ破る iめ立て gめ落とす gめ込む gめ進む gめ陥とす s伐 s囲 s撃 s略 s究 s落\n放 gく iけ gし遣る gす gち遣る gち遣わす gつ iり上げ iり付け iり入れ gり出す iり投げ iり捨て iり棄て gり落とす gり被る gり込む gり返す gる iれ g下す s下 s任 s伐 s光 s免 s冷 s出 s卵 s吟 s射 s尿 s屁 s心 s念 s擲 g擲る s散 s映 s校 s棄 s歌 s水 s流 s浪 s火 s熱 s牧 s神 s置 s蕩 s言 s談 s送 s逐 s還 s電 s鳥\n政 s転\n故 s障\n敎 s育\n救 iい上げ gい出す gい取る iい慰め gい摂る iい清め gい癒す gう gかる iけ s亡 s出 s助 s恤 s援 s治 s済 s育 s護 s農 s養\n敕 s撰\n敗 iけ gる iれ gれ去る iれ滅び s亡 s北 s戦 s戰 s欠 s滅 s訴 s走 s退\n教 iえ iえ与え iえ伝え gえ労わる gえ合う gえ導く iえ広め iえ戒め gえ直す gえ示す gえ継ぐ iえ聞かせ iえ育て gえ育む gえ諭す gえ込む gえ馴らす gわる s化 s唆 s導 s戒 s授 s示 s練 s習 s育 s訓 s誡 s誨 s護\n敢 s行 s闘\n散 gらかす gらかる iらけ iらし入れ gらす gらばす gらばる iり乱れ gり交う iり初め gり広がる gり急ぐ gり掛かる gり敷く gり残す gり残る gり注ぐ gり浮く gり溜まる iり落ち gり込む iり透け gり降る iり零れ gる s乱 s仕 s会 s佚 s在 s大 s宿 s布 s步 s歩 s水 s点 s発 s策 s花 s華 s見 s財 s逸 s開 s骨 s髪\n敧 iて\n敬 gい慕う gい養う gう s弔 s愛 s慕 s拝 s服 s礼 s禮 s遠 s重\n数 iえ iえ上げ iえ入れ gえ取る gえ拾う iえ挙げ iえ改め iえ立て gえ込む s引\n敲 gく\n整 iい掛け gう iえ gえ直す s備 s列 s合 s地 s序 s形 s復 s斉 s枝 s流 s理 s調 s除 s頓 s髪\n敵 gう s対 s視\n敷 iき並べ iき入れ gき写す iき固め gき均す iき延べ gき直す gき詰まる iき詰め gき込む iき重ね gく s延 s衍 s設\n數 s引\n斂 s葬\n斃 gす iれ gれ伏す s死\n文 s通 s選 s飾\n斉 gう s唱 s射 s整\n斎 gい祀る gい祭る gく s戒 s行\n斗 s争 s藪\n料 gる s理 s簡\n斜 s上 s交 s行\n斟 s酌\n斡 s旋\n斥 iけ s攘 s言\n斫 gる\n斬 iり上げ iり下げ gり下ろす iり伏せ gり倒す gり刻む gり割る gり取る gり合う gり崩す gり懸かる gり払う gり折る iり捨て gり放つ gり散らす iり棄て iり止め gり殺す iり立て gり結ぶ gり苛む gり落とす gり裂く gり込む gり返す gり開く gり降ろす gり離す gり飛ばす gる iれ落ち s撃 s死 s殺 s獲 s首 s髪\n断 gち切る iち切れ gち剪る gち割る gち落とす gつ iめ gる s交 s切 s定 s念 s截 s水 s滅 s種 s筆 s絶 s続 s線 s罪 s行 s裁 s裂 s言 s郊 s長 s食 s首 s髪\n新 s任 s作 s修 s出 s収 s築 s脩 s設 s調 s造\n斷 gち切る gつ gる\n於 gく iけ\n施 gく iし与え gす s与 s入 s工 s業 s為 s用 s療 s米 s肥 s薬 s行 s術 s設 s釉 s錠\n旅 i慣れ g立つ s行\n旋 gす s回 s転\n旗 s挙\n既 s出 s存 s述\n日 s勤 s参 g和る i暮れ g焼ける s焼\n旧 iび\n旨 s好\n早 gまる iめ gる s世 s出 s婚 s寝 s弁 s死 s産 s着 s退\n昂 gがる gぶる gまる iめ s奮 s揚 s進 s騰\n昇 gり立つ iり詰め gる s任 s叙 s天 s格 s橋 s段 s殿 s級 s給 s華 s進 s降 s騰\n明 gかし合う iかし立て gかす gき足る gく iけ iけ初め gけ払う gけ掛かる iけ掛け gけ放す gけ放つ iけ放れ gけ暮らす iけ暮れ iけ染め gけ残る gけ渡す gけ渡る gけ遣る iけ離れ gし暮らす gらむ iらめ gるむ s察 s断 s滅 s示 i立て s答 s言 s記 s転\n昏 gます gむ iれ gれ残る s倒 s睡 s迷 s酔\n易 iえ\n映 iえ gし出す iし出 gし取る gし返す gす gり揺らぐ iり映え gり耀く gり輝く gり込む gる gろう s写 s射 s発\n昭 s示\n是 s正 s認 s非\n昵 s近\n昼 s寝\n時 i化 s祷 s禱 i雨れ g雨れ掛かる\n晒 gけ出す gす\n晤 gう\n晦 gます\n晩 s成 s酌\n普 s及 s請\n景 s仰\n晴 gらし合う gらす iれ gれ上がる gれ掛かる iれ掛け\n晶 s出\n暇 g取る\n暈 gかす iけ iし入れ iし染め gむ\n暖 gまる iめ gめ合う s房\n暗 gます gむ iれ s合 s唱 s殺 s示 s符 s算 s記 s誦 s譜 s躍 s転 s闘\n暝 s想 s目\n暮 gらす iれ gれ掛かる iれ掛け gれ残る gれ泥む iれ落ち\n暴 gき出す iき立て iき訴え gく gれもがく iれ iれ出 gれ動く gれ回る gれ狂う iれ疲れ gれ苦しむ iれ足り gれ込む s圧 s死 s発 s落 s行 s走 s露 s食 s飲 s騰\n曇 gらす iり掛け gる\n曝 gく iけ gけ出す gす s書 s露\n曠 s欠\n曰 gう\n曲 gがりくねる iがり掛け iがり落ち gがり走る gがり込む gがり返す gがる iげ iげ付け s折 s筆 s練 s行 s解 s言 s説 s論\n曳 iき入れ gき回す iき寄せ gき廻す iき据え s航\n更 gかす iけ gまる s始 s改 s新 s正 s生 s衣 s訂 s迭\n書 gかす gきなぞる gき上がる iき上げ gき下す gき下ろす iき与え iき並べ iき付け gき代わる iき伝え iき入れ gき写す gき出す iき分け iき加え iき収め gき取る gき古す gき合う iき増え gき変わる gき崩す gき急ぐ gき成す gき抜く iき捨て iき掛け iき換え gき換わる iき改め gき散らす iき替え iき束ね iき棄て iき止め gき残す gき殘す gき殴る iき比べ gき洩らす gき流す iき深め iき混ぜ iき添え iき溜め gき漏らす gき潰す gき現わす iき留め gき直す gき示す gき移す iき立て gき継ぐ gき綴る iき纏め gき置く gき習う gき耽る gき落とす gき表わす gき記す gき誌す iき認め gき誤る iき貯め gき贈る gき起こす gき足す iき足り gき込む gき送る iき連ね iき連れ gき進む iき進め gき遊ぶ iき違え gき遺す iき重ね iき集め gき飛ばす iき飽き gく s写 s損 s置 s見\n替 iえ gわり合う gわる\n會 s計 s談 s議\n有 gり付く iり付け gり余る gり合う iり合わせ iり触れ gる\n服 s事 s務 s喪 s属 s役 s従 s毒 s用 s罪 s膺 s薬\n朗 s吟 s唱 s笑 s詠 s誦 s読\n望 gみ仰ぐ iみ企て iみ求め iみ見 gむ s見\n朝 s貢 s賀\n期 s待\n木 s化\n末 i枯れ\n本 s復 s有\n朱 s抹 s書\n朽 iち iち崩れ gち掛かる iち掛け iち枯れ gち腐る iち衰え iち頽れ s廃 s腐\n杓 iい上げ gい込む gう\n杜 s絶\n束 iね iね合わせ iね支え iね用い gね直す s糸 s縛\n条 s播\n来 gす iたり仕え gたり宿る gたり迫る gたり集まる kる s下 s任 s会 s住 s侵 s倭 i合わせ s園 s基 s報 s場 s宅 s寇 s局 s島 s崎 s店 s往 s所 g掛かる i掛け s援 s攻 s日 s朝 s村 s校 s滬 s演 s琉 s着 s社 s聴 s航 s襲 s観 s訪 s診 s談 s貢 s遊 s阪 s院 s集 g集まる s館 g鳴く\n東 s上 s下 s征 s来 s流 s漸 s進 s遷\n杼 s換\n板 s書 s行\n枉 iげ s屈 s駕\n析 s出\n林 s立\n枘 s組\n枚 s挙\n果 iせ gたし合う gたす iて g無む\n枝 s刈 i垂れ\n枯 iび gらす iれ gれ上がる gれ伏す gれ掛かる iれ掛け iれ朽ち gれ残る iれ疲れ gれ細る iれ萎び iれ萎れ iれ落ち s死 s渇 s燥\n架 gかる iけ iけ替え gけ渡す s橋 s蔵 s設 s電\n染 iまり掛け gまる iみ gみ付く gみ伝わる gみ入る gみ出す iみ出で iみ出 gみ広がる gみ着く gみ込む gみ透る gみ通る gむ iめ gめ上がる iめ上げ gめ付く iめ付け gめ出す iめ分け iめ変え gめ成す gめ抜く iめ替え gめ残す gめ直す gめ返す s汙 s汚 s点 s筆 s糸 s絲 s色 s髪\n柔 iらげ s化\n査 iべ s収 s問 s定 s察 s覈 s証 s読 s閲\n栄 iえ iし出で s転 s進 s達\n栖 gむ s息\n校 iべ s勘 s合 s正 s注 s訂 s註 s閲\n根 g付く g差す s治 s絶\n格 s納 s闘\n栽 s培\n案 gじ出す iじ出で iじ出 iじ求め gじ煩う s内 s出 s分 s定 s配\n梃 g子摺る g摺る\n梗 s塞\n梟 s首\n梱 gる s包\n梳 gかす iき上げ gき取る gき込む gき返す gく gる\n梶 s取\n棄 iて gて去る s却 s去 s損 s権 s郷\n棒 s引\n棚 s卸 g引く\n棲 iみ分け gみ止まる gみ着く gむ s息\n棹 g差す\n植 iえ iえ交じえ iえ付け iえ代え iえ変え iえ換え iえ替え gえ残す iえ立て gえ継ぐ iえ育て gえ込む gえ退く iえ連ね gわる s字 s替 s林 s栽 s樹 s毛 s民 s皮 s菌\n椎 s尊\n検 iべ iめ s便 s出 s分 s収 s品 s問 s地 s定 s察 s尿 s屍 s挙 s札 s束 s査 s案 s死 s波 s注 s温 s疫 s痰 s眼 s知 s算 s納 s索 s覈 s視 s討 s診 s証 s認 s量 s針 s鏡 s閲\n楫 s取\n楯 g突く\n極 gまる iめ iめ付け gめ込む s言 s諌 s論 s諫\n楽 gします gしみ暮らす gしみ歩く iしみ眺め gしみ耽る gしむ s勝 s書 s観\n概 s定 s括 s査 s称 s算 s見 s観 s言 s評 s説 s論\n榜 s示\n構 iい付け gう iえ gえ持つ gえ込む s想 s成 s築\n樂 s觀\n標 gす s別 s定 s榜 s示 s記\n模 s作 s倣 s写 s擬 s索 s造\n横 iたえ gたわる g切る s射 s截 s断 s死 s溢 s着 s臥 s行 s転 g這う s這 s領\n樵 gる\n樹 iて s立\n樽 s詰\n機 s能\n檢 s査\n檻 s送\n櫛 s比\n欝 s屈 s積\n欠 gかす gき取る gく iけ iけ落ち s乏 s伸 s勤 s場 s壊 s失 s如 s席 s損 s相 s礼 s租 s航 s落 s課 s配 s食\n次 gぐ s長\n欣 gぶ s喜 s求\n欧 s化\n欲 g張る s求\n欷 gく s泣\n欹 iて\n欺 gき偽る gく gし直す gし込む gす s瞞\n欽 s仰 s慕 s羨\n款 s待\n歌 gいざわめく iい上げ gい出す iい分け iい収め gい喚く gい囃す gい回す iい変え iい奏で gい急ぐ iい掛け gい放つ iい止め iい比べ gい示す gい継ぐ gい舞う gい親しむ gい起こす gい踊る gい込む iい込め iい遂げ gい過ごす gい騒ぐ gう gわす s儛 s唱 s舞\n歎 gき悲しむ gく s嗟 s息 s称 s美 s賞 s願\n歓 gばす gぶ s呼 s喜 s待 s談 s迎 s送\n歔 s欷\n止 gす iまり掛け gまり直る gまる gみ掛かる iみ掛け gむ iめ iめ付け gめ置く s宿 s揚 s滅 s瀉 s血\n正 gす s坐 s対 s座 s心 s用 s答 s装 s視 s解 s言 s転 s面\n步 gく\n武 g張る s装\n歩 gかす iき出 gき去る gき回る gき囲う gき寄る gき廻る gき悩む gき戻る iき抜け iき掛け iき止め iき比べ gき潜る iき疲れ gき直す gき着く gき継ぐ iき繋げ iき繫げ iき草臥れ iき詰め iき足り gき進む gく gます iみ下り gみ入る gみ出す iみ出で iみ出 gみ去る gみ合う gみ寄る gみ戻る gむ s測 g行く s行\n歪 iみ捩じれ gむ iめ s曲\n歯 s元 g向かう s磨\n歴 i s仕 s任 g回る s游 s観 s訪 s遊\n歸 gる s國\n死 gなす iに別れ gに去る gに変わる gに急ぐ gに掛かる iに掛け iに絶え gぬ s亡 s傷 s別 s去 s姦 s守 s戦 s歿 s没 s滅 s産 s蔵 s闘\n歿 gくなる\n殄 s滅\n殉 iえ s教 s死 s職\n殊 s別\n残 iし伝え iし留め gし置く gす gり照らす gり留まる gる s塁 s存 s害 s業 s留 s碑 s置\n殖 iえ gやす s民\n殘 gる s碑\n殪 gす iれ\n殱 s滅\n殲 s戮 s滅\n殴 iり付け gり倒す gり合う gり掛かる gり殺す gり潰す gり落す gり込む gり返す gり飛ばす gる s打 s殺\n殺 gぎ落とす gぐ iげ gされ掛かる gし合う gす iめ gる s傷 s出 s到 s害 s戮 s減 s生 s菌\n殿 s戦\n毀 gす gる iれ s傷 s却 s壊 s損 s謗\n毒 g付く s害 s死 s殺 g突く\n比 iえ iべ gべ合う iべ合わせ s例 s喩 s定 s肩 s色 s較\n毛 g羽立つ\n毟 gり出す gり取る gり合う iり捨て gる\n毮 gり取る gる\n毳 g立つ\n民 s泊\n気 g付かす g付く s兼 g勢う s化 g取る i圧され g張る i構え s死 s絶 i触れ i触れ逆上せ g負い立つ g負う g遣う\n氣 g付く s兼\n水 s抜 s揚 s書 s死 s没 s泳 s洗 s浴 g漬く s葬 s蝕 s食\n氷 gる s冷 s結 s蔵 s解 s釈\n永 iらえ s住 s別 s眠 s続 s逝\n氾 gがる gまる s濫\n求 gまる iめ gめ倦む gめ合う gめ捜す gめ歩く gめ行く iめ進め s人 s償 s刑 s婚 s愛 s積 s職 s評\n汎 s化 s発 s称\n汐 s汲\n汗 i染み\n汚 gし倒す gす iれ gれ淀む s損 s染 s涜 s濁 s辱\n汲 iみ上げ gみ下ろす gみ乾す iみ入れ gみ出す iみ分け gみ取る gみ干す iみ換え gみ晒す gみ注ぐ gみ知る gみ継ぐ gみ込む gみ運ぶ gむ s水\n決 gまる iめ iめ付け gめ倒す gめ出す iめ定め gめ直す gめ込む s別 s壊 s定 s心 s意 s戦 s断 s済 s潰 s着 s算 s絶 s行 s裁 s裂 s議 s起 s闘\n沁 iみ gみ入る iみ出 gみ透る gみ通る\n沃 iえ s化\n沈 gます gみ入る iみ掛け iみ溺れ gみ込む gむ iめ s下 s吟 s思 s殿 s水 s没 s淪 s湎 s滞 s潜 s澱 s積 s衰 s酔 s降 s静 s黙\n沐 s浴\n沒 s落\n沙 s汰\n没 gくなる gし去る s了 s入 s却 s収 s取 s落 s頭\n沪 s別 s過\n沫 g立つ\n沮 gむ s喪 s止\n沸 gかす gき上がる gき出す iき出 gき滾る gき立つ iき起き gき起こす gき起こる gき返る gく gり立つ gる s起 s騰\n油 gぎる s断 i染み s通\n治 gす gまる iめ iめ整え iめ率い iり掛け gる s定 s水 s産 s療 s癒\n沽 s却\n沾 gす\n沿 gい従う gう\n泊 iて gまらす iまり合わせ gまり込む gまる iめ gり歩く\n泌 iみ\n法 gる s度 s認\n泛 gう gかぶ gく s称\n泝 gる s上\n泡 g立つ i立て\n波 s及 g打つ g立つ s蝕 s食\n泣 gかす iき乱れ gき付く gき伏す iき倒れ gき入る iき別れ gき募る gき叫ぶ gき咽ぶ gき喚く iき嗄れ gき噦る iき崩れ gき帰る gき悲しむ iき悶え gき戻る gき掛かる gき明かす gき暮らす iき暮れ gき止む gき歩く gき沈む iき濡れ iき狼狽え iき疲れ iき立て gき縋る gき腫らす iき腫れ gき落とす gき込む gき騒ぐ gく s訴\n泥 gむ s化 g濘む s酔\n注 gがす iぎこぼれ gぎ入る iぎ入れ iぎ分け iぎ掛け iぎ落ち gぎ足す gぎ込む gぎ返す gぎ集まる gぐ s入 s力 s加 s射 s意 s文 s水 s油 s湯 s瀉 s目 s視 s解 s記 s進 s釈\n泪 gぐむ\n泳 gがす gぎ付く gぎ出す iぎ出 gぎ去る gぎ回る gぎ寄る gぎ戻る gぎ歩く gぎ澄む iぎ疲れ gぎ登る gぎ着く gぎ群がる gぎ進む gぐ s動\n洋 s行 s装\n洒 g落のめす i落 g落込む\n洗 gい上がる iい上げ gい出す gい去る gい合う iい掛け gい晒す gい残す gい流す iい浄め iい清め gい潤す gい澄ます gい濯ぐ gい直す iい立て gい落とす iい足り iい除け gい雪ぐ gう gぐ gわす s卵 s口 s毛 s浄 s滌 s濯 s煉 s眼 s管 s練 s脳 s腸 s身 s錬 s面 s顔 s髪\n洞 s察 s見 s観\n洩 gらす gる iれ gれ伝わる gれ入る iれ出 gれ聞く\n活 iかし育て gかす gかる iき gき残る gく iけ s写 s動 s性 s歩 s用 s着 s躍\n派 s兵 s出 s生 s遣\n流 gし倒す iし入れ gし出す gし去る gし合う gし引く gし打つ iし捨て gし歩く gし消す gし落とす gし込む gし送る gす iれ iれ下り gれ下る gれ付く gれ伝わる gれ入る gれ出す iれ出で iれ出 gれ動く gれ去る gれ合う gれ回る gれ寄る gれ散る gれ歩く iれ流れ gれ淀む gれ渡る iれ溢れ gれ漂う gれ着く iれ落ち gれ込む gれ送る gれ通う iれ降り gれ飛ぶ s下 s会 s伝 s入 s出 s動 s失 s寓 s布 s放 s注 s浪 s涕 s産 s用 s行 g行らす g行る s転 s轉 s送 s通 s連 s露\n浄 iめ s写 s化 s書 s水 s霊\n浚 gう iえ s渫\n浣 gう s腸\n浪 s人 s費\n浮 gかし取る gかし回す gかす iかばれ gかび上がる iかび出で iかび出 iかび流れ gかび漂う gかぶ iかべ iかみ出で iかみ出 gかれはしゃぐ iかれ iかれ出で iかれ出 gかれ弾む gかれ暮らす gかれ歩く gかれ踊る gかれ騒ぐ gき上がる iき上げ gき出す iき出で iき出 gき沈む gき混ざる gき漂う gき立つ gき進む iき離れ gき騒ぐ gく gつく s上 s動 s揚 s気 s流 s浪 s游 g腫む s遊\n浴 iせ掛け iびせ gびせ倒す gびせ返す iび\n海 s砂 s蝕 s食\n浸 gかる iけ gす iみ gみ入る gみ出す iみ出 gみ込む gみ透る gみ通る gり入る gり込む gる s入 s出 s染 s水 s漬 s漸 s潤 s潰 s炭 s蝕 s軟 s透 s食\n消 iえ gえ入る gえ去る iえ失せ gえ掛かる iえ掛け gえ残る gえ細る gえ行く gえ飛ぶ iし入れ gし去る gし取る iし止め gし落とす gし飛ばす gし飛ぶ gす s光 s化 s却 s去 s失 s尽 s散 s殺 s毒 s沈 s滅 s火 s灯 s炎 s燈 s磨 s耗 s臭 s費 s長\n涌 gかす gき上がる iき出で iき出 gき立つ gき起こる gく s出 s現\n涕 s泣\n涙 gぐむ\n涜 s職\n液 s化\n涵 s養\n涸 iび gらす iれ gれ上がる s渇\n涼 gむ\n淀 iみ腐れ gむ\n淘 iげ s汰\n淚 gぐむ\n淪 s落\n淫 iれ s売\n深 iけ gまる iめ gめ合う s化 g増さる s考 s耕 s謝 s達\n淵 s源\n混 iえ gざり合う gざる gじり合う gじる iぜ iぜ入れ iぜ加え gぜ合わさる gぜ合わす iぜ合わせ gぜ捏ねる iぜ炒め gぜ込む gぜ返す iぜ食べ gみ入る gみ合う gむ s乱 s亂 s交 s住 s作 s信 s入 s合 s同 s和 s在 s態 s成 s戦 s植 s注 s浴 s淆 s濁 s焼 s獲 s生 s用 s紡 s結 s線 s色 s血 s製 s走 s迷 s配 s醸 s雑 s食\n淹 iれ iれ替え s留\n添 iい乗せ gい伏す gい出す gい加わる iい合わせ iい遂げ gう iえ iえ与え gわる s乗 s付 s削 s加 s寝 s書 s附\n清 gます gまる gむ iめ iめ下げ iめ高め s拭 s掃 s書 s游 s算 s聴 s記 s遊\n渇 gかす gく iれ s仰 s望 s水\n済 gす gます iませ gむ s度\n渉 gる s猟\n渋 gる s滞\n渙 s発\n減 gす gらす gり取る gり込む gる s俸 s免 s刑 s削 s反 s収 s員 s圧 s塩 s失 s封 s少 s損 s摩 s歩 s殺 s水 s滅 s点 s産 s益 s石 s税 s算 s給 s耗 s色 s衰 s資 s車 s軽 s輕 s退 s速 s配 s酸 s量 s額 s食\n渡 gし召す gし合う gす gり付く gり合う gり戻る iり掛け iり改め gり歩く gり返す gる s仏 s伯 s入 s唐 s島 s川 s御 s支 s日 s明 s来 s欧 s河 s洋 s海 s渉 s独 s米 s航 s英 s蘭 s豪 s過 s道 s韓\n渦 g巻く\n温 gまる gむ iめ gめ合う gめ浸す gめ潤す gめ直す gめ返す gもる s存 s浴\n渫 gう iえ\n測 gり合う iり比べ gり知る iり知れ gり示す gる s図 s地 s定 s算 s量\n游 gぐ s学 s泳\n湑 gむ\n湛 iえ\n湧 gかす gき上がる gき上る gき出す iき出で iき出 iき初め iき溢れ iき産まれ gき立つ iき起き gき起こす gき起こる gき返る iき零れ gく s出\n湮 s滅\n湯 g引く g掻く s治 s浴 s煎 s煮 s通\n湾 s入 s曲\n湿 gす gらす gる s布\n満 gたす iち gち余る gち広がる iち満ち iち溢れ iち足らえ iち足り gつ iて s了 s喫 s悦 s水 s腹 s足 s載 s開\n準 gい成る gう iえ s備 s拠 s用 s行\n溜 gまり込む gまる iめ gめ込む\n溢 gす iれ gれ出す iれ出で iれ出 gれ咲く iれ掛け gれ散らかる iれ流れ gれ浸す gれ滾る iれ落ち gれ輝く gれ返る s出 s水 s血\n溯 gる s上 s原 s及 s江 s源 s行\n溶 iかし入れ gかし出す gかし取る iかし合わせ gかし流す gかし込む gかす iき入れ gき延ばす iき混ぜ gき解す gく iけ gけ入る gけ出す iけ出 iけ初め gけ去る gけ合う gけ合わさる iけ合わせ iけ崩れ gけ広がる gけ残る gけ泥む iけ消え gけ混じる iけ落ち gけ込む s出 s存 s射 s接 s断 s着 s脱 s融 s解 s鋳\n溷 s濁\n溺 gらす gれもがく iれ gれ入る gれ掛かる iれ掛け gれ死ぬ gれ浸る gれ狂う s愛 s死 s没\n滅 iび gび去る iび失せ iび掛け gぶ gぼし去る gぼす s亡 s光 g入り込む g入る s公 s却 s失 s尽 s種 s紛失 s菌 s金\n滌 s除\n滑 gらす gり上がる iり下り gり光る gり入る iり出で iり出 gり去る iり抜け iり落ち gり落とす gり込む iり降り gる s奏 s空 s翔 s落 s走 s降\n滞 gまる gる s京 s在 s宿 s日 s留 s積 s空 s納 s陣\n滲 iみ gみ上がる gみ入る gみ出す iみ出で iみ出 gみ広がる gみ染まる iみ消え gみ込む gみ透る gみ通う gむ s出 s漏 s炭 s透\n滴 gらす iり出 gり止む iり流れ gり湧く iり落ち gり落とす iり零れ gる iれ s下 s加 s定\n滾 gつ gり立つ gり返る gる iれ落ち\n漁 gり付く gり回る gり歩く gり読む gる s獲\n漂 gい下る iい出 gい去る gい寄る gい巡る gい歩く iい流れ iい満ち gい着く iい逃れ gう gわす s失 s泊 s流 s白 s着 s行\n漉 iき上げ iき入れ gき直す gき継ぐ gき込む gき返す gく iし入れ gし出す iし分け gし取る gす s過\n漏 gらす gる iれ gれ伝わる gれ入る gれ出す iれ出 gれ承る iれ流れ iれ聞え gれ聞かす gれ聞く iれ落ち iれ零れ s出 s曳 s水 s泄 s洩 s液 s電\n演 iじ分け gる s出 s奏 s戯 s技 s示 s算 s繹 s習 s舌 s説\n漕 gぎ上がる gぎ下る iぎ付け gぎ入る gぎ出す gぎ出だす iぎ出 iぎ分け iぎ別れ gぎ去る iぎ回み iぎ寄せ gぎ寄る gぎ戻る iぎ抜け gぎ歩く iぎ着け gぎ至る gぎ進む iぎ進め iぎ離れ gぐ s運\n漢 s訳\n漫 iろび s吟 s步 s歩 s罵 s読 s談 s遊\n漬 gかる iけ gけ上がる gけ込む iけ重ね\n漱 iぎ清め gぐ\n漲 gらす gり出す iり溢れ gり立つ gる s溢\n漸 s増 s減 s落 s近 s進 s騰\n潅 gぐ s水 s流 s漑\n潔 iめ s斎\n潜 gまる gみ入る iみ出で iみ出 gみ蟠る iみ隠れ gむ iめ gらす gり入る iり合わせ iり抜け gり込む gる s伏 s入 s匿 s在 s幸 s心 s歿 s水 s没 s脱 s航 s行\n潤 gう gす iび gみ霞む gむ gわす s色\n潮 i垂れ s解\n潰 iえ gえ去る gさす gし去る gす iれ iれ掛け gれ死ぬ s乱 s敗 s滅 s裂 s走\n潴 s溜 s留\n澁 gる\n澄 iまし上げ gまし込む gまし返る gます gみ上がる iみ冴え iみ出で iみ出 gみ増さる gみ掛かる gみ深まる gみ返る gみ透る gみ通る gむ\n澆 s漓\n澡 gう\n澱 gみ潤む gむ\n激 gつ s励 s動 s化 s増 s変 s奮 s怒 s憤 s成 s戦 s昂 s減 s発 s突 s落 s論 s賞 s走 s越 s闘 s騰 s高\n濁 gす gらす gり立つ gる\n濃 s化 s縮 s集\n濟 gむ\n濡 gらし合う gらす iれしょぼれ gれそぼつ iれ gれ光る iれ崩れ gれ輝く gれ通る gれ開く\n濫 iれ s伐 s作 s妨 s掘 s獲 s用 s発 s立 s給 s読 s費 s造\n濯 gぎ流す iぎ清め iぎ足り gぐ\n濶 s歩\n濾 iし分け gし取る gす s別 s過\n瀆 gす s職\n瀉 s血\n瀬 g切る\n瀰 s漫\n灌 gぐ s水 s流 s漑 s腸\n灑 s掃 s水\n火 s中 s傷 s制 g取る s定 s浄 g照る s葬 s食\n灯 iし替え gす iり掛け gる\n灼 iき焦げ iき立て gく iけ iけ切れ iけ爛れ s熱\n炊 gかす gき上がる iき上げ gき出す iき分け iき合わせ gき込む gく gぐ s事 s爨\n炎 s上\n炒 gまる iめ gめ上がる iめ付け iめ合わせ iめ混ぜ iめ絡め iり上げ iり付け gる\n炙 gらす gり出す gり干す gり殺す gる\n炭 s化\n炮 gり干す\n炯 gる\n炷 gく\n炸 s裂\n点 gく iけ iし付け gす iて gる s呼 s在 s定 s描 s播 s検 s滅 s火 s灯 s燈 s眼 s綴 s訳 s閲 g頭く s頭\n為 gさる iされ iし遂げ gす gり変わる gる s事 i付け g做す g出かす g合う g残す g済ます i留め g直す i遂げ i違え\n烟 gる\n烹 i\n焙 iり立て gる s炒 s焦 s焼 s煎\n焚 gき上がる iき上げ iき付け gき出す iき染め iき焼べ iき締め gき起こす gき込む iき込め gく iべ s掠 s殺 s滅 s火\n無 gくす gくなす gくなる s化 s心 s視\n焦 gがす iがれ gがれ死ぬ iげ gげ付く gらす iらせ gり立つ gる iれ gれ込む s心 s慮 s燥 g立つ s躁\n焼 gかす gき上がる iき上げ gき亡ぼす gき付く iき付け iき入れ gき凝らす iき分け gき切る iき切れ gき割る gき固まる iき固め gき増す gき戻す gき払う iき挙げ iき捨て iき揚げ iき棄て gき殺す gき滅ぼす gき焦がす iき焦げ gき直す iき立て gき締まる iき締め gき荒らす gき落とす iき足り gき込む gき鈍す gく iけ gけ付く gけ出す iけ切れ iけ失せ iけ尽き iけ崩れ gけ掛かる gけ止まる gけ死ぬ gけ残る iけ溶け iけ焦げ gけ焦す gけ爛らす iけ爛れ iけ疲れ iけ窶れ gけ縮む iけ縮れ iけ落ち gけ遺る iべ s亡 s付 s入 s却 s失 s尽 s成 s打 s損 s死 s殺 s灼 s燬 s討 s身 s造 s鈍 s香\n煆 s焼\n煉 iり合わせ gる\n煌 gめかす gめき立つ gめき輝く gる\n煎 gじ出す iじ詰め iり付け gる iれ s熬\n煖 iめ s房\n煙 gり走る gる s滅\n煠 iで\n煤 iけ gけ建つ gけ立つ s掃\n煥 s発\n照 iらし付け gらし出す iらし分け gらし合う gらし合わす iらし合わせ gらし導く gらし込む gらし返す gらす gり上る iり付け gり合う gり徹る iり映え gり添う gり輝く gり込む gり返す gり返る gり通る gり霞む gる iれ s会 s合 s射 s応 s明 s映 s査 s準 s破 s覧 s顧\n煩 gい付く gう gわす iわせ s悶\n煮 iえ gえ上がる gえ付く gえ滾る gえ立つ gえ繰る gえ返る iえ零れ gやす i g上がる i付け g出す g切る g含む i含め g崩す i崩れ i染め g殺す g沸かす s沸 g溶かす i溶け g潰す s炊 s焚 s熟 g直す g立たす g立つ i立て i絡め i締め s繭 g詰まる i詰め i足り g込む g返す g進む g零す i零れ s食\n煽 gぐ iて iて上げ iり付け gり消す iり立て gり蹴る gり返す gる s動 s情\n熄 gむ\n熏 s染\n熔 gかす iけ iけ崩れ s接 s焼 s融 s解\n熟 gす iみ爛れ gむ iれ s察 s思 s慮 s成 s眠 s睡 s知 s練 s考 s視 s覧 s読 s談 s議 s達\n熨 gす\n熬 gる\n熱 gり立つ gる s中 s唱 s愛 s望 s演 s狂 s発 s罵 s読 s讚 s賛 s願\n燃 iえ gえ上がる gえ付く iえ尽き iえ崩れ gえ広がる gえ拡がる iえ朽ち gえ残る gえ浮かぶ gえ滾る gえ照る gえ燻ぼる gえ燻る gえ狂う gえ盛る gえ移る gえ立たす gえ立つ gえ細る iえ落ち gえ輝く gえ進む gえ頻る gす iやし立て gやす s却 s焼\n燈 gす gる\n燒 gき亡ぼす gく iけ s亡\n燗 iけ\n燥 gぎ回る gぎ立つ gぎ騒ぐ gく gぐ\n燮 s理\n燻 gし出す iし立て gす gぶる iべ gぼる gり出す gり返る gる s蒸\n爆 iけ iぜ s傷 s撃 s散 s死 s殺 s沈 s発 s睡 s破 s笑 s裂 s走 s進\n爛 iれ s熟 s発 s脱 s酔\n爪 g立つ i立て g繰る\n爭 s戰\n爲 iし遂げ g送る\n片 gす i付き掛け g付く i付け i寄せ g寄る s思 g附く i附け\n版 s刻 s行\n牛 s犁 g耳る s飲\n牢 s死 s記\n物 i寂び i慣れ s故 s納 s色 g語る i馴れ\n牴 s牾 s触 s觸\n特 s免 s出 s化 s報 s売 s定 s待 s撰 s注 s派 s発 s立 s筆 s約 s薦 s訓 s記 s設 s註 s認 s赦 s輯 s進 s選 s配 s集\n牽 s制 s引 s連\n犇 gめき並ぶ gめき入る gめき合う gめき立つ gめく\n犒 gう\n犯 gし凌ぐ gす gる s則\n狂 gい咲く gい回る gい怒る gい死ぬ gい泣く gい立つ gい舞う gう iれ gわす s乱 s信 s喜 s奔 s悶 s愛 s死 s熱\n狎 iれ s昵\n狐 s疑\n狙 iい分け iい定め gい打つ gい撃つ iい求め gい澄ます gう s撃\n狩 gり出す gり暮らす iり立て gり込む iり集め gる s猟\n独 gり言つ s任 s修 s創 s占 s吟 s唱 s坐 s奏 s学 s居 s座 s断 s演 s白 s睡 s立 s習 s航 s行 s裁 s訳 s語 s走 s酌\n狭 gまる iめ\n狼 i狽え g狽え騒ぐ s狽\n猖 s獗\n猛 iり吼え gり気負う gり狂う gり立つ gる s勉 s勢 s撃 s攻 s省 s襲 s追 s進\n猜 gう gむ s疑\n猟 s獲\n猪 s突\n献 iげ s上 s体 s呈 s本 s杯 s盃 s眼 s策 s納 s花 s血 s言 s詠 s身 s酬 s金\n猶 s与 s予\n獄 s死\n獅 s子吼\n獨 s創 s占 s立 s裁\n獲 iれ s得\n率 iい gう s先 s由\n玉 s切 s砕\n玩 gぶ s味 s弄\n珍 s蔵 s賞 s重\n珪 s化\n班 s給\n現 gれ広がる gわし示す gわす iわれ iわれ出で iわれ出 s住 s像 s出 s前 s存 s有 s示 s認 s送\n理 gる s会 s解 s髪\n琢 s磨\n環 s流 s繞\n瓦 s解\n甃 gむ\n甌 s穴\n甘 iえ gえ付く gえ寄る gえ掛かる iえ掛け gえ返す iったれ gやかす s受\n甚 g振り殺す i振り辱しめ g振る\n甜 iめ\n生 iい出 gい揃う gい立つ gい繁る gい育つ gい茂る iえ gえ上がる gえ下がる iえ伸び iえ出 gえ変わる gえ揃う iえ揃え gえ替わる gえ茂る gえ詰まる gかし合う iかし育て gかし育む gかす gかる iき iき伸び iき別れ gき動く gき向かう gき変わる iき延び gき急ぐ iき捕われ gき残す gき残る gき殘る iき永らえ gき直す iき絶え gき継ぐ iき耐え gき詰まる gき返らす gき返る iき過ぎ gき還る iき長らえ iけ gけ取る gけ捕る iけ替え gけ込む iじ掛け gす gます gまれさす iまれ gまれ付く gまれ代わる iまれ出で iまれ出 gまれ合わす iまれ合わせ gまれ変わらす gまれ変わる gまれ広まる gまれ持つ gまれ掛かる iまれ掛け gまれ育つ iまれ育て iまれ落ち iみ与え iみ付け gみ出す iみ分け gみ成す iみ控え iみ栄え gみ残す gみ生かす iみ育て gみ落とす iみ足り gむ gやす gらす gり下がる gる s下 s乾 s別 s動 s天 s存 s害 s干 s息 s成 s指 s殖 s活 s滅 s産 s育 s誕 s起 s還 s長 s食\n産 gす iまれ iまれ出 gまれ変わる iまれ落ち iみ付け gみ出す iみ分け gみ残す iみ育て gみ落とす iみ足り gむ s出 s卵 s炭 s生\n甦 gらす gる s生\n用 iい s心 s意 s捨 g立つ i立て s船 s談\n田 i舎び\n由 gる s来\n甲 g走る\n申 iし上が iし上げ gし付かる iし付け iし伝え iし入れ gし出す iし出で iし出 iし加え iし受け gし合わす iし合わせ iし向け iし含め iし授け iし掛け iし添え gし渡す iし立て gし継ぐ gし聞かす iし聞かせ iし聞け gし落とす gし越す gし込む iし述べ gし送る iし送れ gし遣わす gし開く gす s入 s告 s請 s述 s達\n男 s装\n町 s割\n画 gかす gき出す gく s一 s定 s断 s策\n畏 gまる iれ gれ入る gれ慎む gれ戦く gれ祀る s伏 s怖 s憚 s敬 s服 s縮\n留 gまる iめ gめ置く s任 s保 s出 s学 s守 s年 s意 s日 s置 s連 s錫\n畜 s養\n略 gさす gす s取 s叙 s奪 s称 s筆 s言 s記 s説 s論 s述\n畧 s取\n番 gう iえ\n異 gう gなる s化\n畳 iみ付け gみ折る iみ掛け gみ直す gみ込む iみ込め iみ重ね gむ\n疎 gむ s外 g抜く s明 s通 s開 s隔\n疏 s外 s明 s通\n疑 iい付け gい合う gい怪しむ iい掛け gう gる s惧 s懼 s着 s結 s著\n疲 gらす iらせ iれ iれ倒れ iれ斃れ gれ荒ぶ s労 i労れ s廃 s弊\n疵 g付く i付け\n疼 gき立つ gく gつく\n疾 gばす gぶ iり抜け gる s呼 s視 s走 s駆\n病 iみぼけ gみ付く gみ伏す iみ呆け iみ惚け iみ疲れ gみ着く iみ窶れ iみ耄け iみ草臥れ iみ衰え gむ iめ s木 s欠 s死 s歿 s気 s氣 s没 s臥\n痙 s攣 s縮\n痛 gみ入る gみ惜しむ iみ腫れ gむ iめ iめ付け s哭 s嘆 s心 s恨 s悼 s惜 s感 s憤 s撃 s歎 s罵 s言 s論 s飲\n痩 iけ iけ落ち iせこけ iせさらばえ iせ iせ枯れ gせ細る iせ衰え s削\n痲 s痺\n痴 iけ iれ\n痺 iれ\n瘠 iせこけ iせ\n瘦 iけ iせこけ iせ iせ枯れ gせ細る iせ衰え\n療 gす s治 s育 s養\n癌 s死\n癒 iえ gす gる s合 s着 s著\n発 gく gつ s付 s令 s企 s会 s信 s光 s兌 s出 s刊 s券 s効 s動 s受 s向 s問 s声 s売 s奮 s射 s展 s布 s心 s情 s想 s意 s憤 s振 s掘 s揚 s揮 s散 s明 s来 s根 s案 s汗 s泡 s注 s火 s炎 s煙 s熱 s狂 s現 s生 s疱 s疹 s病 s症 s癌 s着 s砲 s祥 s給 s育 s艦 s色 s芽 s行 s表 s見 s覚 s言 s話 s議 s赤 s走 s起 s足 s車 s輦 s送 s進 s達 s酵 s雷 s電 s露 s音 s願\n登 gらす gり上がる gり着く gり移る iり詰め gり返す gる s下校 s仕 s仙 s営 s坂 s城 s基 s場 s壇 s山 s庁 s庸 s拝 s攀 s板 s校 s極 s楼 s熟 s用 s行 s衙 s記 s載 s録 s降 s院 s頂\n發 s展 s布 s想 s揮 s育 s表 s見 s言 s議 s達\n白 iけ gけ返る gす iみ掛け gむ s化 s濁 s熱 s状 i茶け s黒\n百 s出\n的 s中 s当\n皆 s伐 s伝 s働 s勤 s済\n皇 s張\n皈 s国\n皮 g肉る\n皺 gむ iめ g寄る g弛む\n盈 iち s虧\n盗 gみ出す gみ去る gみ取る gみ聞く iみ見 gみ読む iみ貯め gみ込む gむ gる s伐 s作 s喰 s塁 s捺 s掘 s掠 s撮 s用 s聴 s贓 s電\n盛 gり上がる iり上げ gり下がる iり下げ iり付け iり供え iり入れ gり出す iり分け iり合わせ iり固め gり殺す iり添え gり潰す iり立て gり足す gり込む gり返す gる gれ上がる s行 s装\n盡 iき s力\n監 s修 s察 s査 s理 s督 s禁 s置 s視 s訳 s護\n盤 s踞\n目 g合う g差す i慣れ g指す i掛け s撃 s測 s皿 g盛る g眩く s睹 s礼 g立つ s算 g覚めさす i覚め g論む s迎 s送 s配 i醒め\n盲 s信 s動 s従 s愛 s爆 s進\n直 gす iり掛け gる s上 s下 s交 s仕 s叙 s営 s売 s奏 s射 s属 s帰 s感 s接 s撃 s書 s流 s立 s答 s納 s結 s航 s行 s裁 s視 i視め s覚 s覧 s観 s言 s訳 s訴 s話 s読 s談 s諌 s諫 s販 g走る s轄 s送 s通 s進 s達 s面\n相 s乗 s伝 s伴 s似 s克 s剋 s剰 s図 s姦 s当 s応 s愛 s扶 s殺 s異 s當 s続 s補 s談 s違 s関\n盾 g突く\n省 gく iみ s察 s略 s筆\n眇 gむ iめ\n看 i s取 g取る s病 s破 g破る s視 s護 g送る g過ごす s過\n真 s似 i似 g面目くさる\n眠 gらす iりこけ iり呆け iり掛け gり死ぬ iり落ち iり足り gり込ます gり込む gる i腐れ\n眩 gく gます gむ iれ s惑\n眺 iめ iめ上げ gめ下ろす gめ入る gめ合う gめ回す iめ堪え gめ廻す gめ悲しむ iめ捨て gめ暮らす gめ楽しむ gめ歩く gめ沈む gめ渡す gめ直す gめ聴く gめ親しむ gめ返す gめ透かす gめ遣る gめ飽かす iめ飽き s望 s臨\n眼 i覚め s配 i醒め\n着 iき変え gく iけ gけ足す iせ iせ掛け iせ替え i g下す s京 i付け s任 s信 g倒す i分け s到 s剣 g古す s味 g回す s地 s岸 g崩す i崩れ s工 s席 s帯 s帽 s床 s座 s弾 s彩 s想 s意 s手 i捨て i換え g散らす i映え i更え i替え s服 s果 s柄 s水 s津 g流す i温め s火 s炎 s生 s用 s目 g直す s眼 s筆 s脱 i脹れ i膨れ s船 s艦 s色 s荷 s蕾 s衣 s装 g込む s金 s陣 s陸 s隊 s雪 s電 g飾る s香\n睜 gく\n睡 iりこけ gる s眠\n督 s促 s励 s戦\n睥 s睨\n睦 gみ合う gみ和む gむ\n睨 iまえ gみ下ろす iみ付け gみ合う gみ合わす iみ合わせ gみ回す iみ据え gみ暮らす gみ殺す iみ見 gみ返す gむ iめ iめ付け gめ回す gめ廻す iめ据え gめ返す\n瞑 iり掛け gる s想 s目\n瞞 gす s着\n瞠 gく gる s目\n瞥 i s見\n瞬 gき合う gく\n瞭 s望\n瞶 iめ\n瞻 s仰\n矛 s盾\n矜 gる gれむ\n知 gらしめす gらす gらせ合う gり会う iり初め gり合う gり悩む iり掛け iり染め gる iれ gろす s執 s得 s悉 s照 s覚\n矧 gぐ\n短 s絡 s縮\n矯 iめ s正 s飾\n石 s化 s敷 g走る\n研 gぎ上がる iぎ上げ gぎ出す gぎ清ます gぎ減らす gぎ澄ます iぎ澄ませ gぎ磨く gく gぐ s修 s削 s学 s摩 s磨 s究 s覈 s鑚 s鑽\n砕 gき割る gく iけ gけ散らばる gけ散る iけ落ち gけ飛ぶ s屑 s破 s身 s鉱\n砥 gぐ s礪\n砲 s撃\n破 iき丸め iき捨て gく iけ gりちぎる gり去る gり取る iり捨て iり棄て iり深め gり継ぐ iり開け gる iれ gれ傾く gれ去る iれ壊れ gれ散る iれ落ち s却 s卵 s口 s壊 s折 s損 s摧 s断 s棄 s毀 s水 s滅 s潰 s牢 s獄 s産 s砕 s約 s綻 s行 s裂 s門 g顔う s顔\n硏 s究\n硫 s化\n硬 gる s化 s塞 s直\n碇 s泊\n碎 gく iけ\n確 iかめ gかめ合う s保 s信 s執 s定 s立 s答 s約 s聞 s言 s診 s証 s認 s證\n碾 gく\n磁 s化\n磋 gく\n磨 gかす gき上がる iき上げ iき並べ gき取る iき広め iき立て gき込む iぎ細め gく gぐ iり上げ gり消す gり減らす gり減る gり潰す gる iれ s損 s滅 s砕 s耗\n示 iし与え gし合わす iし合わせ gし残す gす s唆 s寂 s教 s現 s達\n礼 s仏 s拝 s讃 s讚 s賛 s遇\n社 s告\n祀 gる\n祈 gぐ iり上げ gり入る iり求め gる s寝 s念 s欲 s祷 s禱 s誓 s雨 s願\n祓 gい去る iい浄め iい清め gい除く gう\n祖 s述\n祗 s候\n祝 gい励ます gう s歌 s福 s賀\n神 iさび s兵 s化\n祟 gる\n祠 gる\n票 s決\n祭 iり上げ iり崇め gり込む iり込め gる s奠\n祷 gる\n禀 s申 s請\n禁 s制 s固 s圧 s忌 s慾 s断 s欲 s止 s烟 s煙 s絶 s足 s遏 s酒 s錮\n禊 gぐ\n禦 gぐ\n禮 s拝\n禱 gる\n禴 s祭\n禿 iげ gげ上がる iび\n秀 iで iれ\n私 s有 s消 s淑 s用 s蔵 s語 s議 s闘\n秋 s霜\n科 s学 s學\n秒 s殺\n秘 gし隠す iめ gめ置く gめ隠す s匿 s結 s蔵\n租 s借\n秤 s量\n称 gう iえ gえ合う gえ歌う gぶ s制 s呼 s念 s揚 s用 s美 s誉 s讃 s讚 s賛\n移 iし代え iし伝え iし入れ gし写す gし取る iし向け iし変え iし換え iし替え iし植え iし混ぜ gし記す gし込む gす gらす gり住まう gり住む gり去る gり変わる gり広がる gり拡がる gり歩く gり行く gり込む gり進む gり騒ぐ gる gろい映る gろう s乗 s住 s入 s出 s動 s城 s封 s居 s庁 s建 s御 s植 s殖 s民 s牒 s牧 s用 s監 s着 s祀 s管 s築 s籍 s葬 s行 s設 s調 s譲 s貫 s転 s轉 s送 s遷 s配 s項 s駐\n稀 s釈\n稔 gる\n稟 s告 s請\n種 s別 s植 s蒔\n稱 s讃 s賛\n稲 s光 s刈\n稼 gぎ出す gぎ回る iぎ溜め gぎ直す iぎ貯め gぐ s働 s動\n稽 s古\n穀 s食\n積 gます gみ上がる iみ上げ iみ下げ gみ下ろす gみ出す iみ分け gみ合わす iみ合わせ gみ増す gみ戻す iみ換え gみ放す iみ替え gみ残す iみ立て gみ込む gみ進む gみ重なる iみ重ね gみ降ろす gむ gもり高まる gもる gり積る gり重なる s分 s層 s算 s習 s載\n穎 s脱\n穢 gす iれ\n穫 gる iれ\n穴 s居 s開\n究 iめ s明 s済\n空 gかす gき掛かる iき掛け gく iけ iけ広げ gけ払う gけ放す gけ放つ iけ替え gけ渡す gけ開く gる g嘯く i惚け s想 s爆 s発 s襲 s費 s転 s輸 s運\n穿 gかす iき変え iき替え gき澄ます iき違え gく gち抜く gち貫く gち進む gつ gり出す gり合う iり立て iり責め gり返す gる s削 s孔 s破 s鑿\n突 gきのめす gき上がる iき上げ gき下ろす iき並べ iき付け gき伏す iき伏せ gき倒す gき入る iき入れ gき出す iき出で iき出 iき分け gき刺さる gき刺す gき動かす gき勝つ gき叩く gき合う gき合わす iき合わせ gき回す iき固め gき堕とす gき壊す gき外す gき崩す gき差す gき延ばす gき廻す gき当たる iき当て gき戻す gき抜く iき抜け gき披く iき捨て gき掛かる iき掛け gき撥ねる gき放す gき散らす iき止め gき殺す iき混ぜ gき潰す iき留め gき砕く gき破る iき空け gき立つ iき立て gき落とす gき詰まる iき詰め gき貫く iき貫け gき走る gき起こす gき転がす gき転ばす gき込む gき返す iき退け gき通す gき通る gき進む iき進め gき遣る gき開く gき降ろす iき除け gき陥とす gき離す gき飛ばす gき鳴らす gく gっ伏す gっ切る gっ張らす gっ張る gっ掛かる iっ撥ね gっ走る gび出す g付く s入 s出 s合 s喊 s撃 s発 s破 s貫 s起 s進\n窃 gみ去る gむ s取 s盗\n窄 gまる gむ iめ\n窒 gぐ s息 s死\n窓 g語き合う\n窘 iめ gめ諭す\n窪 gまる gむ iめ\n窮 gまる iめ s乏 s命 s死 s迫 s追\n窶 gす iれ gれ萎む iれ衰え\n窺 gい取る gい合う gい寄る gい澄ます gい知る iい知れ iい見 gう s知 s窬\n竄 s入\n竊 s盗\n立 gたす gちはだかる gち上がらす gち上がる iち上げ gち上る gち下がる gち並ぶ gち交じる gち交じわる iち付け gち代わる gち休らう gち会う gち会わす gち停まる gち働く gち優る gち入る iち出で iち出 iち初め iち別れ gち到る gち動く gち勝る gち去る gち合う gち向かう iち向け gち回る gち塞がる gち塞ぐ gち寄る gち尽くす gち巡る gち帰る gち当たる gち戻る gち掛かる iち掛け gち揃う gち散る gち昇る gち替わる iち枯れ iち染み iち栄え gち止まる gち歩く gち残る iち消え gち淀む gち混じる gち添う gち現わす iち現われ gち留まる gち登る gち直る gち竦む iち篭め iち籠め gち籠る iち罩め gち聞く gち聴く iち腐れ gち至る iち草臥れ iち荒れ gち行く gち表わす gち読む gち込む iち込め gち返す gち返る gち迷う gち退かす gち退く gち連なる iち遅らせ iち遅れ gち違う gち還る iち隠れ iち顕われ iち馴れ gち騒ぐ gつ iて iて並べ iて付け gて合う gて回す gて巡らす gて廻す gて引く iて掛け iて揃え iて替え iて添え gて直す gて篭る gて籠る gて貫く gて起こす gて込む iて込め gて通す iて連ね s件 s喰 s地 s売 s替 s案 s碑 s脚 s腹 s言 s証 s話 s説 s論 s身 s願 s食\n竝 gぶ iべ iべ立て\n竢 gつ\n竣 s功 s工 s成\n竦 gみ上がる gむ iめ\n端 s倪 s坐 s座 g折る\n競 gい争う gい合う gい咲く gい学ぶ gい楽しむ gい立つ gい起こる gう iべ gり上がる iり上げ gり下がる gり下る gり勝つ gり合う gり落とす iり負け gる gわす s争 s作 s合 s売 s技 s映 s泳 s演 s漕 s落 s買 s走\n竸 s技\n笑 iいかまけ iいこけ gいさざめく gい合う gい喚く iい崩れ iい恍け gい憎む iい捨て iい掛け gい止む gい流す iい疲れ gい紛らわす iい興じ gい葬る iい転げ gい輝く gい返す gい響動めく gい飛ばす gう iみかまけ iみ割れ gみ崩す iみ崩れ iみ皺め gみ綻ばす iみ零れ gむ gわす s殺 s納 s覧 s談\n符 s合\n筆 s写 s受 s問 s書 s答 s算 s記 s誅 s談 s論 s録\n等 s分 s化 s置\n筋 gくれ立つ g張る s注\n答 iえ gえ渋る gえ返す s弁 s申 s礼 s電\n策 s励 s動 s定 s応 s謀\n算 s入 s出 s定 s段 s測 s用 s筭\n箝 s口\n管 s制 s掌 s理 s貨 s轄 s領\n節 s制 s水 s減 s煙 s用 s略 s税 s米 s約 s酒 s録 s電 s食\n篆 s刻\n築 iき上げ iき掛け gき直す iき立て gき起こす gく s城 s堤 s塁 s成 s港 s造\n篏 iめ\n篩 iい入れ iい分け gい均す iい寄せ gい落とす gう\n篭 iめ gもる iり隠れ s城 s居 s絡\n簇 gがり立つ gがる s生\n簒 gう s奪\n簡 s抜 s約\n簸 i\n籌 s画\n籠 iめ gもる gり響く s城 s居 s山 s絡\n籤 s引\n米 s食\n粉 s砕 s食 s飾\n粒 g立つ\n粗 s描 s相 s食\n粘 gつく gり付く gり勝つ gり着く gる s着\n粛 s党 s学 s正 s清 s軍\n粟 g立つ\n粧 gう gし込む gる s飾\n精 iげ g出す s励 s勤 s好 s察 s撰 s査 s油 s煉 s熟 s白 s算 s米 s練 s製 s読 s通 s進 s選 s錬\n糅 i\n糊 s化 s塗\n糖 s化\n糜 s爛\n糞 s培\n糶 gる s合\n糺 gす s問 s弾 s明 s治 s返\n糾 gう gす s合 s問 s察 s弾 s明 s結\n紀 s律 s念\n約 gまる iめ s分 s定 s束 s言 s諾\n紅 s潮 s葉\n紆 s曲\n紊 iれ s乱\n納 gう iまり掛け gまり込む gまり返る gまる iめ iれ s付 s入 s刀 s受 s品 s完 s得 s本 s札 s棺 s涼 s税 s竿 s車 s金 s骨\n紐 g解く\n純 s化\n紛 gい入る gう iえ gらかす gらす iらせ iらわし慰め gらわす iらわせ iれ gれ入る iれ出で gれ込む s乱 s争 s失 s擾 s更 s糾 s議\n素 iっ恍け gっ破抜く gっ転ぶ gっ飛ばす gっ飛ぶ s乾 s干 g扱く s描 s焼 s読\n紡 gぎ出す gぎ合わさる iぎ合わせ gぐ s出 s糸 s績\n索 iめ s臭 s落\n紫 s変 g立つ\n累 s乗 s加 s増 s減 s積 s算 s計 s進 s重\n細 gまる iめ gる s分 s別 s工 s書 s砕 s評 s説 s論 s述\n紹 s介 s待 s継 s述\n終 gう iえ gらす iわり掛け gわる s了 s売 s始 s息 s業 s止 s決 s漁 s演 s焉 s熄 s結\n組 gます gみ上がる iみ上げ gみ付く iみ伏せ iみ入れ iみ分け gみ勝つ gみ合う gみ合わさる gみ合わす iみ合わせ iみ変え gみ変わる iみ建て iみ従え gみ戻す gみ拉ぐ gみ挿す iみ換え gみ敷く iみ替え iみ止め gみ渡す gみ直す gみ直る iみ立て gみ込む iみ違え gみ重なる iみ重ね gむ s成 s織 s閣\n絆 gす\n経 gつ i g上がる s営 g回る s始 g巡る s理 s由 s略 i過ぎ s過 s験\n絎 iけ\n結 iい上げ gい仕舞う iい付け gい合う gい回す gい巡らす iい巡らせ iい掛け iい替え gい直す gい繞らす iい繞らせ gう gび下す gび付く iび付け gび合う gび合わす iび合わせ iび垂れ gび掛かる iび掛け iび替え iび止め gび直す gぶ iぼれ iわえ iわえ付け gわく s像 s党 s合 s団 s婚 s実 s審 s成 s托 s晶 s束 s氷 s滞 s球 s盟 s着 s約 s索 s紮 s線 s託 s論 s集 s露 s髪 s魂\n絞 gまる iめ gめ殺す gめ落とす iり上げ iり入れ gり出す iり出 gり取る iり掛け gり落とす gり込む gり飾る gる s扼 s断 s殺 s油\n絡 gう gぐ iげ gます gまり合う gまり巡る gまる gみ付く iみ付け gみ取る gみ合う iみ合わせ gみ寄る iみ結ぼれ gみ込む gむ iめ gめ取る gめ合う iめ合わせ gめ返す iれ s繹\n給 gわる s与 s事 s仕 s付 s水 s氷 s油 s湯 s湿 s炭 s紙 s血 s費 s送 s電 s食 s養\n絮 s説\n統 iべ iべ収め gべ括る iべ治め s一 s制 s合 s帥 s廃合 s御 s括 s治 s率 s監 s裁 s計 s轄 s馭\n絵 g取る\n絶 iえ gえ入る gつ gやす iれ s交 s句 s叫 s命 s家 s息 s望 s滅 s縁 s讃 s讚 s賛 s食\n綏 s安 s撫 s服\n經 s營 s由 s過 s験 s驗\n継 iぎ分け gぎ合わす iぎ合わせ iぎ当て gぎ足す gぎ送る gく gぐ s出 s受 s承 s続 s職 s起\n続 gく iけ iけ掛け gけ行く s伸 s出 s刊 s報 s戦 s映 s演 s生 s発 s航 s落 s行 s載 s騰\n綜 s合 s覧 s説\n維 s修 s持 s推\n綯 gい交ざる gい交じる iい交ぜ gい合わさる gい合わす iい合わせ gう\n綰 iね\n網 s羅\n綴 iじ iじ付け iじ合せ gじ合わす gじ残す gじ込む iじ集め gらす gり合わす iり合わせ iり変え gり残す gり返す gる iれ\n綻 gばす iび iび掛け gぶ\n綾 gなす g取る\n綿 s亘 s亙\n緊 gまる iめ s張 s接 s着 s箍 s結 s締 s縛 s縮 s迫\n総 iべ s収 s合 s和 s括 s攬 s理 s称 s裁 s見 s覧 s計 s説 s轄\n緑 s化\n緘 gざす s口 s黙\n線 s刻 s引\n締 gまる iめ iめ上げ iめ付け gめ出す gめ切る iめ合わせ iめ固め iめ寄せ gめ括る gめ掛かる iめ掛け iめ替え gめ残す gめ殺す gめ直す gめ込む s約 s結\n編 gみ上がる iみ上げ gみ下ろす iみ付け iみ入れ gみ出す iみ分け iみ合わせ gみ回る iみ変え gみ巻く gみ延ばす gみ成す gみ戻る iみ掛け gみ残す gみ直す iみ立て gみ繋ぐ iみ詰め gみ足す gみ込む gみ進む iみ進め gむ s修 s入 s制 s成 s曲 s綴 s緝 s纂 s輯 s述 s集\n緩 gまる gむ iめ s和 s行 s衝 s解 s頬 s頰\n練 gり上がる iり上げ gり伸ばす iり出で gり合わす iり合わせ iり固め iり拵え gり歩く iり混ぜ gり直す gり込む iり鍛え gる s修 s成 s沐 s磨 s習 s行 s達\n縁 gる g付く i付け g取る s組\n縅 gす\n縊 gり出す gり殺す gる iれ s死 s首\n縋 gり付く gり合う gり寄る gる\n縒 iり上げ gり出す gり合わす iり合わせ gり継ぐ gり集まる iり集め gる iれ\n縛 iめ iり上げ iり付け gり合わさる iり合わせ gり直す iり立て gる s鎖\n縢 gる\n縦 s断 s覧 s貫 s走\n縫 gい上がる iい上げ iい並べ iい付け gい割る gい取る gい合わさる gい合わす iい合わせ iい寄せ iい当て gい戻す iい抑え iい押さえ gい挟む iい掛け iい替え iい止め gい残す gい消す iい留め gい直す iい着け iい綴じ gい縢る iい縮め gい繋ぐ gい込む gい返す iい連ね gい進む iい進め iい閉じ gう s合 s製\n縮 gかむ iかめ iくれ gこまる gこむ gまる gみ上がる gむ iめ gらす iれ gれ上がる gれ返る s写 s刷 s合 s小 s少 s尺 s梯 s減 s退\n縷 s指 s説 s述 s陳\n縺 iれ gれ取る gれ合う iれ結ぼれ gれ込む\n總 s攬 s理 s轄\n績 gぐ gむ\n繁 gり合う gる s昌 s栄 s榮 s殖 s盛 s茂\n繋 gがり合う gがる iぎ上げ gぎ合う gぎ合わす iぎ合わせ iぎ変え iぎ挙げ iぎ止め gぎ直す gぐ iげ iげ合わせ s争 s属 s留 s縛 s船\n織 gり上がる iり上げ gり下ろす gり交ざる iり交ぜ gり出す gり合わす iり合わせ iり広げ gり成す gり混ざる iり混ぜ gり継ぐ gり綴る gり習う gり表わす gり込む gり進む iり進め gり重なる gる\n繕 gう\n繙 gく s読\n繞 gらす gる\n繫 gがる iぎ合わせ iぎ止め iぎ留め gぐ iげ s争 s留 s縛\n繰 gり上がる iり上げ gり下がる iり下げ iり入れ gり出す gり取る iり合わせ gり回す iり寄せ iり広げ gり延ばす iり延べ iり当て gり戻す gり戻る gり抜く iり拡げ iり替え gり解ける gり越す gり込む gり返す gり開く gる s糸\n繼 s承 s續\n纏 gい付く iい付け gう iまり掛け gまる iめ iめ上げ iめ入れ iめ掛け gめ直す iり付け iり止め gる gわり付く gわり合う gわる s繞\n纒 gう gく iめ\n缺 gく iけ s乏 s勤 s場 s壊 s如 s席 s損 s礼 s航 s落 s課 s配 s食\n罅 i割れ\n罨 s法\n罩 iめ\n罫 g書く\n置 iかれ付け iき並べ iき代え iき入れ gき分ける gき去る iき合わせ gき坐る iき変え gき変わる gき戻す iき捨て iき据え iき換え gき換わる iき替え gき替わる iき棄て gき残す iき添え gき直す gく s局 s換\n署 s判 s名\n罵 gり叫ぶ gり合う gり喚く gり掛かる gり笑う gり返す gり騒ぐ gる s倒 s詈\n罷 iめ gり下る iり出で iり出 gり寄る gり有る gり立つ gり越す gり通る gり違う gる s免\n罹 gる s患 s災 s病\n羅 s列 s坐 s致\n美 s化 s食\n羞 gじらう iじ\n群 iがり寄せ gがり寄る iがり生え gがり立つ iがり落ち gがり走る gがり起こる gがり集まる gがる iれ gれ休む gれ咲く gれ成す gれ立つ gれ遊ぶ gれ集う gれ集まる gれ飛ぶ s居 s棲 s植 s泳 s生 s発 s立 g立つ s聚 s舞 s衆 s集 s飛\n羨 gむ s望\n義 s盟 s絶\n羽 gばたく s化 g織る\n翁 iび\n習 iい修め iい収め iい覚え gい込む gう gわす iわせ s合 s学 s得 s熟 s練\n翔 iけ gけ上がる gけ去る gび上がる gび交う gび去る gび立つ gぶ gり飛ぶ gる s破\n翫 s味 s弄\n翳 gす gる\n翹 s望\n翻 gす gる s刻 s字 s弄 s心 s意 s案 s訳 s身\n翼 s賛 s贊\n耀 iい満ち gかす gく\n老 iいさらばえ iい gい付く iい朽ち iい耄れ gい込む iい過ぎ iけ gけ込む s化 s成 s朽 s死 s熟 s衰\n考 iえ gえ付く gえ倦む gえ入る gえ出す gえ及ぶ gえ合う iえ合わせ gえ巡らす iえ悶え iえ求め gえ浮かぶ iえ溜め gえ直す iえ締め gえ耽る gえ至る iえ詰め gえ込む gえ返す gえ迷う s察 s慮 s按 s査 s案 s究 s覈 s証 s證 s選 s量\n耄 iけ s碌\n耐 iえ gえ凌ぐ gえ勝つ gえ忍ぶ gえ開く\n耕 gう gし作る gす s作 s耘 s運 s釣\n耗 gる s損\n耳 i慣れ g立つ s語 i馴れ\n耻 iじ\n耽 gる s溺 s読\n聖 s別 s刻\n聘 gく s用\n聚 iめ gる s会 s居 s散 s集\n聞 gかす gきはぐる iき付け iき伝え gき做す gき入る iき入れ gき出す iき出で iき分け gき及ぶ gき取る gき古す gき合う iき合わせ iき咎め gき嘲笑う gき噛る gき回る gき外す iき届け gき従う iき惚れ iき捨て iき掛け iき明らめ iき染め iき止め gき正す gき歩く gき残す iき比べ gき洩らす gき流す gき漁る gき漏らす gき澄ます gき狂う iき留め iき疲れ gき直す gき知る gき糺す gき継ぐ gき置く gき耽る gき落とす iき覚え gき誤る gき質す iき足り gき込む gき返す gき逃す gき進む iき逸れ gき過ごす gき違う iき違え iき集め iき飽き gき齧る gく iこえ gこし召す s知\n聨 s合\n聯 s合 s奏 s弾 s想 s立 s絡 s繋 s関\n聰 gる\n聳 iえ gえ並ぶ gえ建つ gえ立つ gやかす iやかせ s動 s立\n聴 gかす gき入る iき入れ iき分け gき及ぶ gき取る gき合う iき合わせ iき定め iき惚れ gき歩く iき比べ gき流す gき漏らす gき狂う gき込む gき返す gき逃す iき飽き gき齧る gく iこえ s取 s従 s納 s聞 s許 s診 s講\n肇 s造\n肉 g付く s薄 s迫 s食\n肖 i\n肝 s銘\n股 gがる\n肥 iえ gえ太る gやす gる s厚 s培 s大 s満\n肯 gう gき合う gく gす s定 s認 s諾 s首\n育 gち上がる gち合う gち行く gつ iて iて上げ gて直す gみ伸ばす gみ培う iみ温め iみ育て gむ s休 s成 s雛\n背 gき偽る gき去る gく iけ gけ反る gけ合う s任 s反 s叛 s射 s戻 g負い込む g負う g負わす s走 s離 s馳\n胎 s動\n胚 s胎\n胡 s坐\n胴 s震\n能 gう\n脂 gぎる g下がる\n脅 iえ iかし付け gかす iし付け gし取る gし賺す gし返す gす s従 s迫\n脆 s化\n脇 g挟む\n脈 s動 g打つ\n脊 g負う\n脚 s色\n脩 s学\n脱 gがす gぎ下ろす gぎ乱す gぎ去る gぎ取る iぎ捨て iぎ掛け iぎ揃え gぎ散らす iぎ棄て gぎ置く gぎ落とす gぐ iけ gけ出す iけ出 iけ落ち iげ iげ落ち iれ s会 s俗 s党 s出 s化 s北 s却 s去 s営 s型 s塩 s帽 s毛 s水 s湿 s漏 s炭 s牢 s獄 s皮 s盟 s着 s税 s稿 s穀 s糞 s線 s羽 s肛 s脂 s脚 s腸 s臭 s臼 s船 s色 s落 s藩 s衣 s走 s軍 s輪 s退 s隊 s離\n脹 gらす gらます gらむ iれ gれ上がる\n腐 gす gらす gり合う iり崩れ iり掛け iり爛れ iり落ち gる iれ gれ合う iれ掛け s乱 s心 s敗 s朽 s熟 s爛 s生 s蝕 s造 s食\n腑 s分\n腔 s発\n腫 gらす iれ gれ上がる gれ塞がる iれ爛れ gれ膨らむ s張 s脹\n腰 i掛け s斬\n腹 gばう g立つ i立て\n膀 s注\n膅 s発\n膝 s行 g行る\n膠 s化 s着\n膨 gらす gらます gらみ立つ gらむ iれ gれ上がる gれ返る gれ高まる s大 s張 s潤 s脹\n膺 s受 s懲\n膾 s炙\n膿 iみ爛れ gむ\n臆 s断 s測\n臈 iたけ\n臣 s事 s従 s服\n臥 gす s床\n臨 gむ s写 s場 s席 s幸 s摸 s書 s検 s模 s画 s眺\n自 s乗 s任 s作 s供 s信 s修 s傷 s刃 s刎 s判 s制 s叙 s問 s営 s嘲 s噴 s壊 s失 s存 s学 s守 s害 s尽 s弁 s律 s得 s恃 i惚れ s愛 s慢 s慰 s戒 s撰 s書 s棄 s死 s殺 s決 s沈 s活 s満 s滅 s演 s炊 s爆 s生 s白 s省 s称 s稱 s立 s答 s粛 s給 s署 s習 s蔵 s薦 s衛 s裁 s製 s覚 s覺 s記 s訴 s証 s認 s警 s讃 s讚 s負 s責 s賛 s走 s足 s転 s適 s選 s重 s首\n臭 gう gわす\n至 gり着く gる s嘱\n致 gす s事 s仕\n舁 iき上げ gき下ろす iき入れ gく gぐ\n舂 gく\n與 iえ\n興 s奮 s行 s起 i醒め s隆\n舉 iげ\n舎 s営\n舐 gめしゃぶる gめずり合う gめずり回す gめずる iめ gめ上がる iめ上げ iめ入れ gめ取る gめ合う gめ味わう gめ回す gめ回る gめ廻す gめ擽る gめ減らす gめ溶かす gめ穿る gめ貪る iめ足り gめ転がす gめ返す gり吸う gる\n舗 s装\n舞 gい上がる gい上る iい下り gい下る iい出で iい出 gい刺す gい去る iい収め gい回る gい寄る gい巡る gい戻る gい散る gい昇る gい歌う gい歩く iい清め gい狂う gい立つ iい納め iい落ち gい踊る gい込む iい連れ gい遊ぶ iい降り gい頻る gい飛ばす gい飛ぶ gう gわす s文 s踏\n舟 s出\n航 gる s戦 s洋 s海 s行 s送 s進\n般 s化\n舵 s取\n舶 s来 s載\n船 s出 s揚 s暈 s酔\n艤 s装\n色 g付く s分 s刷 i褪せ\n芝 s居\n芟 s除\n花 gやぐ s蕾 g開く\n芽 gぐむ g吹く g差す i生え g立つ\n苅 gる\n苔 gむす\n苛 gつく gます gむ iめ g立つ i立て s課\n苟 s合\n若 iび gやぐ s死 g返る\n苦 gします gしみもがく gしみ喘ぐ gしみ悩む iしみ悶え gしみ迷う gしむ iしめ gしめ悩ます gみ走る gる s労 s吟 s学 s心 s悩 s悶 s慮 s戦 s斗 g笑う s笑 s行 s辛 s闘\n英 s訳\n茂 gり上がる gり合う iり栄え gる\n茶 iけ s事 g化す s変\n茹 gだる iで gで上がる iで上げ gで溢す gで零す\n草 g生す i臥れ i臥れ掛け s食\n荒 iくれ iげ gし回る gぶる iぶれ gむ iらげ gらす gら吹く iれ gれ動く gれ回る iれ朽ち gれ狂う gれ荒む gれ騒ぐ s廃 s癈 g立つ i立て s蕪\n荘 s厳\n荷 gい出す gい立つ gい運ぶ gう gわす s作 s卸 s受 s扱 s担 s捌 s揚 s継 s造 s電\n莫 i迦げ\n菊 s合\n菜 s食\n華 gやぐ s瓶\n萌 iえ gえ上がる iえ出で iえ出 iえ初め gえ立つ gす s芽\n萍 s寄\n萎 iえ iえ疲れ iび gび返る gむ iめ iれ gれ返る s縮 s靡\n萬 s化\n落 iちぶれ iち gち付く gち凹む gち去る gち合う iち延び gち掛かる iち掛け gち散らばる gち散る iち朽ち gち止まる gち残る gち注ぐ gち溜まる gち着く iち着け gち窪む gち行く gち込む gち重なる iち零れ iっこち gっことす gとし去る gとし込む gとす s下 s伍 s剝 s剥 s命 s城 s後 s成 s手 s掌 s書 s札 s涙 s球 s盤 s着 s石 s磐 s第 s筆 g籍す s籍 s胆 s葉 s著 s選 s鉄 s雪 s雷 s飾 s馬 s髪 s魄 s鳥\n著 gく i gわす iわれ s作 g古す s増 s用 s眼 s色 s述 s録\n葛 s藤\n葡 s有\n葬 gり去る iり埋め gる\n葺 gき下ろす iき換え iき替え gく\n蒐 iけ付け iめ s荷 s集\n蒔 iき付け gき直す iき詰め gく\n蒙 gらす gる s塵 s晦\n蒸 gかす iけ gし上がる iし固め gし殺す gし煙る gし返す gす gせ返る gらす iれ gれ上がる s散 s泄 s溜 s留 s発 s着\n蒼 gむ i褪め\n蓄 iえ gまる iめ gめ込む s熱 s積 s蔵 s財 s電 s養 s髪\n蓋 gう s包\n蓬 iけ\n蔑 gます gみ罵る gむ iめ gる s視\n蔓 s延 g延る s衍\n蔚 s積\n蔵 gう gまる iめ s匿 s置 s身\n蔽 gい被さる iい被せ gい防ぐ gい隠す gい飾る gう\n蕃 s殖\n蕩 gかす iけ s尽 s攘 s減\n蕾 gむ\n薄 gまる iめ gらぐ gら笑う iれ gれ去る gれ掛かる iれ掛け s切 g曇る i汚れ s着 g笑う s遇\n薙 iぎ伏せ gぎ倒す gぎ払う iぎ立て gぐ s髪\n薦 iめ\n薨 gる iれ s去 s逝\n薫 gらす iり出で gり漂う gる s染 s灼 s育 s陶\n薬 s殺\n藉 gす iり s口\n藏 s匿\n藩 s属\n蘇 gらす iり掛け gる s活 s演 s生\n虐 iげ gむ iめ gめ殺す s使 s待 s殺\n處 s分 s罰\n虚 s喝 s構 s脱 s飾\n虞 iれ\n虫 g食う\n蚕 s食\n蛇 s行\n蛹 s化\n蜂 s起\n蝉 s脱 s蛻\n蝕 gむ s害\n蝟 s集\n融 gかす iけ gけ入る iけ出 gけ合う s合 s和 s解 s資 s通 s雪\n蟄 s伏 s居\n蟠 gる s屈 s据 s踞\n蟬 s蛻\n蠕 gく s動\n蠢 gかす gく s動\n蠱 s惑\n血 s債 s判 g塗る s戦 s書 g走る g迷う\n行 gい澄ます gう gかす gき交う gき付く gき会う iき倒れ iき別れ gき合う iき合わせ gき届く gき帰る gき当たる gき悩む gき掛かる iき掛け gき散る gき暮らす iき暮れ gき止まる gき淀む gき混じる gき渋る gき直す gき着く gき著く gき詰まる iき詰め gき通う gき逢う iき逸れ gき遇う iき過ぎ gき過ごす gき違う gき遭う gく gる gわす s休 s使 s列 s動 s吟 s商 s啓 s幸 s持 s歩 s水 s脚 s軍 s進 s道\n衒 gう\n衛 gる\n衝 iき上げ gき動かす iき破れ gき落とす iき除け gき飛ばす gく s冒 s動 s心 s突\n衡 s量\n衣 i\n表 gわす iわれ iわれ出 s出 s彰 s明 s決 s現 s発 s白 s示 g立つ s装 s裏 s記\n衰 iえ gえ弱る gえ掛かる iえ掛け s亡 s弱 s微 s滅 s老 s退 s頽\n被 gい包む gい隠す gう iけ gさり掛かる gさる iせ gらす gり直す gる s倒 s弾 s患 s曝 s災 s爆 s覆\n裁 gく gち出す gち切る gち割る iち合わせ iち揃え gち放す gち落とす gつ s决 s判 s可 s定 s断 s決 s縫 s許 s量\n裂 iき与え gき刻む gき取る gき喰う iき捨て gき破る gき開く gき食らう gく iけ gけ広がる\n装 iい分け iい立て gう gる s丁 s備 s塡 s填 s幀 s弾 s用 s着 s置 s蹄 s載 s釘 s飾\n裏 i付け g切る s層 s打 s書 g返す g返る\n補 gい合う gう s乳 s任 s佐 s作 s修 s備 s償 s充 s助 s塡 s填 s完 s導 s強 s弼 s弾 s整 s正 s添 s測 s湿 s益 s短 s筆 s給 s綴 s習 s職 s血 s訂 s記 s講 s足 s述 s間 s養\n裝 s幀 s釘\n裨 s益 s補\n裸 s出\n製 gる s作 s出 s図 s塩 s本 s材 s氷 s油 s版 s産 s粉 s表 s造 s鋼 s錬 s革\n褄 g取る\n複 s写 s刻 s合 s製\n褐 s変\n褒 gめそやす gめちぎる iめ iめ上げ gめ合う gめ囃す gめ殺す iめ称え iめ立て iめ讃え iめ讚え gめ返す s貶 s賞\n褪 iせ iせ掛け iめ s色\n褫 s奪\n褶 s曲\n褻 s瀆\n襲 gい入る gい掛かる iい立て gい迫る gう s任 s名 s封 s撃 s来 s業 s爵 s用 s職\n西 s下 s望 s漸 s遊 s靡\n要 gる s心 s撃 s望 s求 s略 s約 s言 s記 s談 s請\n覆 gい包む gい塞ぐ gい庇う gい掛かる iい掛け gい欺く gい被さる iい被せ gい防ぐ gい隠す gう gす gる s刻 s審 s没 s溺 s滅 s覈 s面 s髄\n見 iえ gえ分く iえ初め gえ透く gせびらかす iせ iせ付け gせ合う iせ掛け gなす i i上げ i下げ g下す g下ろす g付かる i付け g倣う g入る i兼ね i凝め g出だす i分け s分 g切る i初め g劣る i包め i厭き s参 g取る i取れ i受け g合う s合 g合わす i合わせ g向く i呆け i咎め g回す g回る g坐る i変え g外す i外れ g失う s学 g守る g定まる i定め i届け g巡る g座る g廻す g廻る g張らす g張る g当たる s性 i惚け i惚れ i憶え g戍る g抜く i捨て i据え i掛け i改め g放す g晴かす g晴らす i染め i棄て i極め g歩く g残す g殺す i比べ g流す g渡す g漏らす g澄ます s物 g直す s知 g知る g破る i確かめ g積もる i究め i立て i竦め g紛う i紛え g縊る g繕う g習う s聞 g舞い合う g舞う g落とす i蕩れ g表わす i覚え g計らう i詰め g誤る g護る g越す i足り i較べ g込む i迎え g返す g返る g迷う g送る g逃す g透かす g透す g通す i逸れ g過ごす g違う i違え g遣る g開く g降ろす g限る g離す g霽かす g顕わす i飽き g騒ぐ\n規 s制 s定 s律 s整 s正\n視 iえ iめ i i上げ g下ろす g入る i合わせ s姦 s察 g張る i据え g渡す g直す s聴 i詰め s認 g返す\n覗 gかす iき上げ gき下ろす iき出で iき出 gき合う iき見え iき見 gき読む gき込む gき返す gく\n覘 gく\n覚 gえさす iえ gえ親しむ gえ込ます gえ込む gます iめ iめ掛け gめ遣る gらす gり知らす gる s得 s悟 s知 s認 s醒\n覧 i\n覩 s聞\n親 gしみ睦む iしみ見え gしむ s任 s告 s和 s拝 s授 s昵 s炙 s睦 s睹 s祭 s臨 s裁 s覧 s覩 s近 s閲\n観 iえ iめ i s光 g入る s劇 s取 s察 s念 s戦 s望 s測 s照 s血 s視 s覧 s賞\n觀 s念\n角 gぐむ g張る g立つ i立て s逐 s鬪\n觝 s触\n解 gかす iき付け gき出す iき分け gき去る gき外す iき捨て iき掛け gき放す gき放つ gき明かす gき解く gき解す iき解れ gき進む gき離す gく iけ gけ合う gけ掛かる gけ散る gけ残る iけ落ち gけ込む iし入れ gし取る gす iれ s任 s体 s凍 s列 s剖 s団 s官 s放 s散 s明 s析 s毒 s氷 s決 s消 s熱 s版 s禁 s答 s約 s纜 s職 s脱 s膠 s説 s読 s釈 s錠 s除 s雇 s離 s題\n触 gらす gり合う gり歩く gる iれ gれ合う gれ合わす iれ合わせ gれ回す gれ回る iれ撫で gれ散らす gれ暖まる gれ歩く gれ親しむ gれ込む s媒 s底 s接 s発 s診 s雷\n言 iいそそくれ gい下す iい並べ iい丸め gい争う gい付かる iい付け iい代え iい伏せ iい伝え gい做す iい入れ iい出で iい出 iい分け gい切る gい勝つ gい募る iい包め gい及ぶ gい及ぼす gい取る gい古す gい吃る gい合う gい合わす iい合わせ iい含ませ iい含め iい告げ gい囃す gい回す iい変え iい定め iい宥め gい寄る iい尽き iい広め iい弘め gい張る iい当て iい慰め iい懲らしめ gい懲らす gい成す iい抜け iい拵え iい捨て gい掛かる iい掛け iい換え iい改め gい放す gい放つ gい散らす gい旧す gい暮らす iい替え iい棄て iい止め gい歩く gい残す gい洩らす gい流す gい消す gい淀む iい添え gい渋る gい渡す gい漏らす gい澱む gい現わす iい疲れ iい白け gい直す iい知れ gい破る iい立て gい紛らす iい紛らせ gい紛らわす gい継ぐ gい綴る iい縺れ gい繕う gい置く gい習わす gい聞かす iい聞かせ gい聴かす iい聴かせ gい腐る gい落とす gい表わす iい被せ gい解く gい解す gい触らす iい触れ gい訓す gい詰まる iい詰め gい誤る gい説く gい諭す gい負かす iい負け gい貶す gい賺す gい越す gい足す iい足り gい足る iい込め gい返す gい迫る iい述べ iい退け gい送る iい逃れ gい通す iい連ね iい逸れ gい過ごす iい違え gい遣る gい遺す gい開く iい附け gい騒ぐ gう gわす s上 g付かる i付け s分 s及 i惚 s明 g祝ぐ s訳\n訂 s正\n訃 gぐ iげ\n計 gらう gり出す gり取る iり比べ gり直す gり知る iり知れ gり込む gる s上 s図 s測 s画 s畫 s算 s量\n訊 iき合わせ gき直す gき質す gき返す gく gす iね gね聞く gね返す s問\n訌 s争\n討 gたす gちのめす gち亡ぼす gち倒す gち入る gち取る gち悩ます gち払う iち止め gち殺す gち減らす gち滅ぼす gち破る gち落とす iち込め iち退け gち逃がす gち還る gつ s伐 s尋 s平 s死 s究 s論 s議\n訓 iえ gみ下す gみ解く gむ s令 s告 s導 s戒 s授 s示 s練 s育 s誡 s読 s諭 s電\n託 gかる iけ gつ s身 s送\n記 iし止め gし残す gし込む gし遺す gす s入 s名 s帳 s念 s憶 s臆 s譜 s載 s述 s錄 s録\n訛 gる s伝\n訝 gしむ gる\n訣 iれ s別\n訪 gう iね gね入る iね当て gね歩く gね行く iれ s中 s仏 s台 s問 s室 s店 s日 s朝 s欧 s独 s米 s船 s英 s蘭 s露 s韓\n設 iえ iけ s備 s問 s営 s定 s立 s置 s計 s遣 s題\n許 iし助け gし合う iし用い gし置く gす s与 s可 s容 s諾\n訳 gし込む gす s了 s出 s著 s読 s譜 s載 s述\n訴 iえ iえ出 gえ合う gえ嘆く iえ掛け iえ求め gえ返す s人 s嘆 s求 s訟 s追 s願\n訶 gむ\n診 iせ iべ i s察 s断 s査 s療\n註 s文 s解 s記 s釈\n証 s印 s明 s言 s誠\n詆 gる s毀\n詐 gる s取 s害 s称\n評 s価 s唱 s定 s決 s論 s議 s釈\n詛 gう\n詠 gう iみ入れ iみ合わせ iみ捨て gみ残す iみ添え gみ贈る gみ込む gむ s出 s唱 s嘆 s歎 s進\n詣 iで gる\n試 gし味わう gし計る gす iみ i s乗 s作 s供 s傭 s写 s刷 g合う s合 s問 s射 s打 s技 s掘 s演 s用 s着 s算 s聴 s行 s製 s読 s走 s錐 s食 s飲 s香 s験 s驗\n詩 gう s作\n詫 iび gび入る iび足り gる\n詮 s索 s義 s考 s衡 s議 s鑿\n詰 gまる gむ iめ gめ合わす iめ合わせ iめ変え iめ寄せ gめ寄る iめ掛け iめ替え gめ直す gめ込む iり責め gる s問 s責\n話 gさす iし伝え iし加え gし合う iし掛け gし明かす gし止む iし止め gし歩く gし洩らす iし疲れ iし足り gし込む iし飽き gす\n該 s当\n詳 s報 s知 s解 s言 s記 s説 s論 s述 s録\n詼 gる\n誂 iえ gえ直す\n誅 s伐 s戮 s殺 s求 s滅\n誇 gり喜ぶ gる s張 s示 s称\n誉 gめそやす gめちぎる iめ iめ上げ iめ称え iめ讃え iめ讚え\n誌 iし止め gす\n認 iめ gめ合う s可 s定 s容 s知 s許 s証 s識\n誑 gかす gし込む gす\n誓 gい合う iい合わせ gう gわす s寝 s約 s言 s願\n誕 s生\n誘 iい入れ gい出す gい合う iい合わせ iい寄せ iい掛け gい起こす gい込む iい高め gう gき出す iき寄せ gく s導 s引 s惑 s拐 s掖 s爆 s発 s目 s致 s降\n語 gらう iり伝え gり倒す iり出で iり出 iり分け iり加え iり収め gり古す gり叫ぶ gり合う iり告げ gり変える iり尽き iり広め iり掛け gり描く gり明かす gり暮らす gり歩く gり残す gり笑う iり納め gり継ぐ iり聞かせ gり聞く iり訴え gり説く gり起こす gり込む iり込め gり返す iり進め gり遺す iり重ね gる\n誡 iめ\n誣 iい s告 s奏\n誤 gらす iり伝え iり用い iり虐げ gる s伝 s信 s倒 s写 s刻 s嚥 s審 s導 s断 s爆 s用 s発 s算 s聞 s解 s記 s訳 s診 s認 s読 s譯 s配 s飲\n誦 iえ gむ s経\n説 iき付け iき伏せ gき出す iき分け iき勤め iき勧め gき去る gき及ぶ iき広め gき明かす gき残す gき砕く gき示す iき立て gき聞かす iき聞かせ gき至る gき落とす iき薦め gき諭す gき起こす iき述べ gき進む iき進め gく s伏 s得 s教 s明 s服 s法 s破 s示 s経 s諭 s述\n読 gます iみ上げ gみ下す iみ伏せ gみ入る iみ入れ gみ出す iみ分け gみ取る gみ合う iみ合わせ gみ味わう gみ回す iみ変え gみ廻す iみ当て gみ惑う iみ憶え gみ戻す iみ捨て iみ掛け iみ換え gみ散らす gみ暮らす iみ替え gみ残す iみ比べ gみ流す iみ深め iみ添え gみ漁る iみ疲れ gみ直す gみ破る iみ立て gみ継ぐ gみ置く gみ習う gみ耽る gみ聞かす iみ聞かせ iみ聴かせ gみ落とす iみ覚え gみ解く gみ語る gみ誤る iみ較べ gみ込む gみ辿る gみ返す gみ進む iみ進め gみ過ごす gみ違う iみ違え gみ飛ばす iみ飽き gみ齧る gむ s了 s唱 s図 s字 s書 s破 s経 s解 s話 s誦 s過\n誰 s何\n課 iし与え s税 s金\n誹 gる s毀 s謗 s譏 s議\n調 gう iえ iべ iべ上げ gべ直す s乳 s伏 s停 s剤 s印 s合 s味 s和 s弁 s弦 s律 s息 s摂 s教 s整 s査 s熟 s理 s節 s絃 s練 s薬 s製 s質 s進 s達 s音 s香 s髪\n諂 gう\n談 gじ込む iじ込め s儀 s判 s合 s笑 s義 s話 s論 s議\n請 iい受け iい求め gう iけ gけ出す gけ取る gけ合う gけ負う gけ負わす iじ入れ s戻 s来 s求 s訓 s託 s議 s願\n諌 iめ s止 s死 s言\n諍 gう\n諒 s察 s恕 s承 s解\n論 gう gじ合う iじ立て iじ詰め s争 s判 s及 s告 s定 s弁 s戦 s断 s決 s破 s究 s結 s証 s評 s詰 s議 s述 s釈 s難 s駁\n諛 gう\n諦 iめ iめ掛け s棄 s観 s觀\n諫 iめ s止 s死 s言\n諭 gす s告 s示 s達\n諮 gる s問 s詢\n諳 s記 s誦 s譜\n諷 s刺 s詠 s誦 s諌 s諫 s諭\n諾 gう iき入れ\n謀 gる s殺 s議\n謁 iえ s見\n謂 gう\n謄 s写\n謗 gる\n謙 gる s抑 s称 s遜\n講 s和 s明 s演 s究 s義 s習 s評 s話 s説 s読 s讃 s述 s釈\n謝 gらす gり歩く iり足り gる s恩 s絶 s罪\n謡 iい分け gう\n謫 s居\n謬 iり用い gる\n謳 gう s歌\n謹 gみ敬う gむ s呈 s告 s慎 s撰 s書 s聴 s製 s解 s話 s読 s謝 s選\n譏 gる\n識 gる s別\n警 iめ s備 s告 s固 s守 s戒 s衛 s護 s邏 s鳴\n譬 iえ s喩\n議 s了 s定 s決 s論\n譲 iり与え gり去る iり受け gり合う gり残す gり渡す gる s与 s位 s歩 s渡\n譴 s斥 s責\n護 iり固め gる s念 s持 s衛 s送\n讀 gみ返す gむ\n讃 iえ gえ祀る gえ祭る iめ iめ称え iめ立て s仏 s仰 s嘆 s歎 s美\n變 s更 s貌 s革\n讒 s言 s訴 s諛 s謗 s陥\n讚 iえ s歎 s美\n谷 gまる\n豊 s熟\n象 gる s嵌 s徴 s徵 s眼\n豪 s語 s遊\n豹 s変\n負 gい被さる gう gかす iかせ gかる iけ gけ越す gぶい掛かる gぶう gぶさる gぶり歩く gわす s傷 s担 s擔 s荷 s託\n貢 gぐ s献 s進\n貧 s乏 s血\n販 gぐ s売 s買\n貪 gり取る gり合う gり吸う gり楽しむ iり求め iり生き gり読む iり集め gり食う iり食べ gり食らう gり飲む gる s愛 s食\n貫 gき合う iき止め gき残す iき流れ gき破る gき通す gき通る gく s乳 s入 s徹 s流 s盈 s通 s道\n責 iめ iめ付け gめ取る gめ合う iめ咎め gめ殺す iめ立て gめ縋る gめ苛む gめ落とす g付く s問\n貯 iえ gまる iめ gめ込む s水 s溜 s留 s蓄 s蔵 s金\n貰 iい下げ iい受け gい歩く iい集め gう\n貴 gぶ\n貶 iし付け gす gむ iめ s下 s黜\n買 gい上がる iい上げ iい与え iい乗せ iい付け iい入れ gい出す iい分け iい占め gい取る iい受け gい叩く gい増す iい建て iい当て gい急ぐ gい戻す iい控え iい揃え iい換え iい支え iい整え iい替え iい植え gい残す iい求め gい渋る iい溜め gい漁る gい煽る gい破る gい積む iい立て gい置く gい落とす gい被る iい請け iい貯め gい越す gい足す gい込む iい込め gい返す gい逃す gい進む iい集め gう gわす s収 s戻 s春 s物\n貸 iし下げ iし与え iし付け iし倒れ gし出す gし切る gし合う gし歩く gし渋る gし渡す gし越す gし足す gす s与 s付 s借 s記\n費 gう iえ gやす s消\n貼 gらす gり付く iり付け gり出す gり合わす iり合わせ iり変え gり廻らす iり換え iり替え gり着く iり着け gり継ぐ iり込め iり重ね gる s付 s用 s附\n貿 s易\n賀 gぐ\n賁 s臨\n賃 s借 s貸\n賄 gう\n資 s助\n賈 s販\n賎 gしむ iしめ\n賑 iい栄え gやかす iわい溢れ gわう gわす iわせ gわわす\n賛 iえ iめ s仰 s助 s同 s嘆 s成 s歎 s美\n賜 gわる\n賞 gで楽しむ gめちぎる iめ iめ讃え gめ返す s味 s嘆 s揚 s歎 s玩 s用 s美 s翫 s誉 s讃 s讚 s賛 s賜 s遇\n賠 s償\n賢 s察\n賣 gる iれ\n賤 gしみ嘲る gしむ iしめ\n賦 s与 s活 s課\n質 gす iね gね返す s問 s疑\n賭 iけ\n賺 gす\n購 gう iめ s入 s求 s読 s買 s賣\n贅 s沢 s澤 s言\n贈 iり届け gる s与 s位 s号 s呈 s官 s答 s謚 s賄 s進\n贊 s美\n贋 s作 s造\n贏 iち得\n贔 s屓\n贖 gう\n赤 iめ gらむ iらめ s化 s熱 i茶け i錆び s面\n赦 gす s免\n赧 gらむ iらめ\n赫 gく gらむ iらめ s怒\n赭 iらめ\n走 gらす gり上がる iり下り gり下る gり付く iり出で iり出 gり去る gり回す gり回る gり寄る gり巡る gり帰る gり廻す gり廻る gり戻る iり抜け gり掛かる gり歩く iり比べ iり流れ gり登る gり継ぐ gり縋る iり落ち iり詰め gり読む iり負け gり越す gり込む gり進む gり遊ぶ iり過ぎ gり還る iり降り gり騒ぐ gる s査 s破 s航 s行 s錨\n赴 gく iけ s任 s援\n起 iき gき上がらす gき上がる gき出す iき出で iき出 gき直る gき返る iこし掛け iこし立て gこす iこり出 iこり掛け gこる gたす gち上がる gつ iて s伏 s債 s兵 s動 s因 s居 s工 s床 s振 s案 s業 s毛 s用 s番 s票 s稿 s立 s筆 s算 s義 s臥 s草 s行 s訴 s請\n趁 gう\n超 iえ iえ出 gえ包む gす s克 s絶 s脱 s越 s躍 s過\n越 iえ iえ出 gえ包む gえ合う gえ進む gす s冬 s北 s境 s年 s訴\n趣 gく\n足 iし入れ gし合わす iし合わせ gし戻す gし継ぐ gし込む gす iり gり余る gる g掻く g搔く s止 s温 s算 s踏\n跋 s扈 s渉\n跛 s行\n距 iて\n跟 iけ\n跡 i付け i切れ s押 i絶え\n跨 gがる iぎ越え gぎ越す gぐ gり乗る\n跪 gかす gく s坐 s拝\n路 s駐\n跳 gねかす iね gね上がる iね上げ gね下がる iね下り gね回る gね掛かる gね殺す gね立つ gね継ぐ iね起き gね起こす iね越え gね踊る gね躍る gね込む gね返す gね返る iね除け gね飛ばす gね飛ぶ gばす gび上がる iび下り gび走る iび起き iび越え gび越す gび退る iび降り iび離れ gぶ s梁 s躍\n践 gみ行う gむ s祚\n跼 gむ iめ gる s天 s蹐\n踊 gらす gりくねる gり上がる iり出 iり分け gり唄う gり喚く gり喜ぶ gり回る gり掛かる gり散らす gり明かす gり歌う iり止め gり歩く gり流す gり狂う iり疲れ gり舞う iり越え iり跳ね gり踊る gり踏む iり躍ね gり込む gり進む gり遊ぶ gる\n踏 iまえ gみしだく iみすえ gみずらす gみたくる gみはだかる iみはだけ gみ下ろす iみ付け gみ伸ばす gみ倒す gみ入る iみ入れ gみ出す iみ出 iみ分け gみ切る iみ初め gみ割る gみ反らす gみ合う iみ和らげ iみ固め gみ均す iみ堪え iみ変え gみ外す iみ外れ gみ延ばす gみ折る gみ抜く iみ押さえ iみ掛け iみ揃え gみ散らす gみ敷く iみ替え iみ極め gみ止まる iみ止め gみ殺す gみ汚す gみ消す gみ滑らす gみ潰す gみ留まる gみ登る gみ直す gみ砕く gみ破る iみ究め iみ立て iみ締め gみ脱ぐ gみ荒らす gみ行う gみ裂く gみ試す gみ誤る gみ貫く iみ超え iみ越え gみ越す gみ蹴る gみ躙らす gみ躙る gみ躪る gみ轟かす iみ轟かせ gみ込む gみ迷う gみ進む iみ進め iみ違え iみ鎮め gみ開く gみ降ろす iみ静め gみ鳴らす gむ gん切る gん反る gん張る s圧 s査 s歩 s測 s破 s舞 s襲\n踞 gる s座\n踰 iえ s越\n蹂 s躙 s躪\n蹈 gく s襲\n蹉 s跌\n蹌 i踉き出 g踉き歩く g踉き歩む g踉き立つ g踉き走る g踉き進む g踉く i踉け g踉け掛かる\n蹐 s地\n蹙 iめ gり凝る\n蹤 gく\n蹲 gう gる s居 s踞\n蹴 gっぽる iりのけ iり上げ gり下ろす iり付け gり倒す iり入れ gり出す gり剥ぐ gり割る gり合う gり回す gり外す gり折る iり捨て gり放す gり散らす gり殺す gり潰す gり破る iり立て gり脱ぐ gり落とす gり跳ばす gり込む gり返す iり開け gり離す gり飛ばす gる g上がる i上げ g乱す g仆す g倒す g出す i合わせ g手繰る g散らかす g散らす g殺す g破る i立て g荒らす g落とす g躓く g転がす g込む g返す i違え g遣る g飛ばす\n蹶 gく gる s起\n躁 gぐ\n躄 iり出 iり寄せ gり寄る iり離れ gる\n躇 gう\n躊 g躇う s躇\n躍 iね iび跳ね gらす gり上がる gり入る iり出で iり出 gり寄る gり掛かる gり狂う iり越え gり込む gる s動 s増 s進\n躓 gく\n躙 gり上がる gり上る iり下り gり入る iり出で iり出 iり寄せ gり寄る gり歩く gり退く gる\n躪 gり寄る gる\n身 g動ぐ i悶え s方 i構え g篭もる g籠もる g罷る s読\n躬 s行\n躰 s操\n躱 gす s避\n躾 iけ\n車 s扱 s載\n軋 gみ合う gむ gめく gる\n軒 s輊\n軟 s化 s派 s禁\n転 gがす iがり下り gがり下ろす iがり出で iがり出 iがり落ち gがり落とす gがり込む gがり降ろす gがる iけ iげ gげ入る iげ出 gげ回る iげ落ち gげ落とす gげ転ぶ gげ込む gばす iび倒れ iび出 gび臥す iび落ち gぶ s乗 s付 s任 s位 s住 s作 s倒 s借 s入 s写 s出 s刻 s勤 s化 s医 s向 s回 s地 s売 s変 s嫁 s学 s宅 s宿 s封 s居 s属 s形 s得 s成 s戦 s換 s校 s業 s極 s生 s用 s社 s科 s移 s籍 s給 s置 s職 s航 s落 s補 s覆 s記 s訛 s読 s調 s譲 s貸 s質 s身 s載 s退 s送 s進 s針 s錨 s院 s陣\n軽 iしめ s侮 s信 s快 s減 s蔑 s装 s視 s賤\n較 iべ s正\n載 iせ iせ変え iせ換え iせ替え gっかる iっけ gる s荷 s録\n輔 iけ s佐 s助 s導 s弼 s育\n輕 g蔑む\n輝 gかす gききらめく iき出で iき出 iき揺れ iき流れ iき溢れ gき照らす gく gり返す gる\n輩 s出\n輪 s作 s唱 s奏 s姦 s廻 s栽 s読 s講 s転\n輯 iめ\n輸 s入 s出 s出入 s注 s液 s血 s送\n輻 s射 s湊 s輳\n輾 s転\n轉 gぶ\n轟 gかす iき落ち gく s沈\n轢 gき殺す gき潰す gく s断 s死 s殺 s過\n辛 s労 s勝 s抱 s棒 s苦\n辞 gむ iめ s任 s儀 s去 s宜 s職 s退\n辟 s易\n辭 iめ\n辯 s論\n辱 iしめ\n辷 gらす gり入る iり落ち gり込む gる\n込 gみ上がる iみ上げ gみ入る gみ合う iみ掛け gむ iめ gもる\n辿 gらす gり上がる gり付く iり極め gり歩く gり着く gり読む gる\n迂 s回 s廻 s曲 s迴\n迎 iえ iえ入れ iえ出 gえ取る iえ受け gえ寄る gえ打つ gえ撃つ gえ討つ gえ送る s合 s接 s撃 s謁\n近 g付く i付け s似 s侍 i寄せ g寄る s接 s着 s道 s邇 g附く i附け\n返 iし与え iし合わせ gす gり咲く gる s上 s事 s付 s信 s却 s品 s報 s戻 s本 s杯 s済 s照 s盃 s礼 s答 s納 s血 s辞 s送 s還 s金 s附\n迫 gり上がる iり上げ gり出す iり出 gり問う gり寄る iり立て gり込む gり迫る gる s害 s撃\n迯 iげ\n述 iべ iべ上げ iべ伝え gべ作る gべ合う iべ尋ね iべ挙げ iべ立て iべ進め s作 s懐\n迷 gい入る iい出で iい出 gい悩む gい歩く gい込む gう gわす s入 s惑 s走\n迸 iり出で iり出 iり溢れ gる s出\n追 gいこくる gい上がる iい上げ gい下ろす gい付く gい使う gい出す iい出 gい包む gい去る gい回す iい尋ね gい崩す gい帰す gい廻す iい懸け gい戻す gい打つ gい払う gい抜く iい抜け iい掛け gい放つ gい散らす iい求め gい滅ぼす gい着く iい立て iい籠め gい縋る gい落とす iい被せ iい訊ね gい討つ iい詰め gい越す gい込む gい返す gい迫る iい退け gい遣る gい降ろす iい需め gい飛ばす iい駆け gう gっ放す gわす s剝 s剥 s加 s及 s呼 s善 s孝 s射 s尾 s弔 s従 s從 s徴 s念 s悔 s悼 s想 s慕 s憶 s懐 s捕 s撃 s放 s求 s熟 s究 s突 s窮 s給 s考 s視 s討 s記 s訴 s試 s認 s論 s諡 s謚 s贈 s走 s跡 s蹤 s送 s逐 s録 s陞 s随\n退 gかす gがる gく iけ gけ反る gけ合う iげ iめ gらす gる s京 s任 s会 s位 s党 s出 s勤 s化 s却 s去 s営 s団 s城 s堂 s場 s塾 s失 s学 s官 s室 s寮 s居 s屈 s席 s庁 s座 s廃 s廠 s廷 s役 s散 s朝 s校 s歩 s治 i治 s社 s窟 s職 s船 s艦 s色 s蔵 s行 s身 s転 s避 s院 s陣 s隠\n送 gらす iり上げ iり付け gり倒す gり出す iり出 gり合う iり届け gり帰す gり戻す gり流す gり込む iり迎え gり返す gり運ぶ gり遣わす gり還す gる s付 s信 s像 s出 s別 s受 s受信 s呈 s客 s弾 s本 s検 s気 s水 s波 s液 s球 s稿 s籍 s致 s葬 s話 s迎 s進 s達 s還 s配 s金 s附 s電 s風\n逃 gがさす gがす iげ gげ上がる gげ上る gげ下る iげ乱れ gげ入る gげ出す iげ出で iげ出 gげ去る gげ取る gげ回る iげ失せ iげ崩れ gげ帰る iげ延び gげ廻る gげ惑う gげ戻る gげ散る gげ潜む iげ潰れ iげ疲れ gげ登る gげ籠る gげ粘る iげ落ち gげ走る gげ越す gげ込む gげ迷う iげ隠れ gす iれ iれ出で iれ出 gれ去る gれ帰る gれ飛ぶ s亡 s去 s失 s毀 s脱 s走 s遁 s避\n逆 gらう s上 i上せ g上せ上がる s化 s向 g巻く i撫で s流 s用 s睹 g立つ i立て s算 s行 s襲 s言 s転 s送\n逍 s遥\n透 gかし取る iかし宥め iかし見え iかし見 gかす gき徹る gき返す gき通る gく iけ gす gみ伝わる gる s写 s徹 s析 s見 s視 s過\n逐 gう s電\n逓 s伝 s増 s減 s送 s降\n途 i切らせ i切れ g惑う i絶え s絶\n逗 s留\n這 gいずり回る gいずり込む gいずる gい上がる gい上る gい下がる iい下り gい入る iい入れ gい出す iい出で iい出 gい回る gい寄る gい巡る gい広がる gい戻る gい掛かる gい昇る gい渡る gい登る gい纏る iい起き gい蹲う gい蹲る gい込む gい進む iい降り gう gわす g入る\n通 gい合う iい合わせ iい詰め gう iし入れ iし掛け gじ合う gす gらす gり去る iり合わせ iり抜け gり掛かる gり次る iり越え gり越す iり過ぎ gり過ごす gる gわす s交 s作 s信 s分 s勤 s告 s商 s園 s報 s好 s婚 s学 s峡 s底 s弁 s暁 s有 s気 s水 s牒 s用 s知 s算 s約 s航 s行 s覧 s観 s計 s訊 s訳 s話 s読 s謀 s讀 s貫 s辨 s過 s達 s関 s院 s電\n逝 gき急ぐ gく s去\n速 gまる iめ gる s写 s報 s定 s射 s成 s攻 s断 s決 s答 s記 s読\n造 gらす iり上げ gり出す iり変え iり定め iり替え gり直す iり育て gり贈る gる s修 s反 s営 s園 s型 s寺 s巣 s形 s影 s成 s林 s立 s築 s籍 s船 s艦 s血 s設 s語 s進 s都 s鉄\n逡 s巡\n逢 gう gわす s着 s迎\n連 gぐ gなり合う gなり重なる gなる iね gむ iれ gれ上る gれ出す gれ去る gれ合う gれ回す iれ寄せ gれ帰す gれ帰る gれ戻す gれ戻る gれ歩く gれ添う gれ登る gれ立つ gれ舞う gれ込む gれ返す gれ返る s乗 s作 s係 s写 s判 s動 s勝 s取 s合 s吟 s呼 s坐 s奏 s射 s帯 s座 s弾 s想 s戦 s打 s接 s携 s敗 s濁 s用 s発 s破 s立 s系 s結 s絡 s続 s綴 s繋 s繫 s署 s行 s袂 s覇 s記 s載 s鎖 s関 s騰\n逮 s捕\n進 iぜ gみ入る iみ出で iみ出 gみ始まる gみ寄る iみ掛け gみ歩く gむ iめ s上 s入 s入学 s出 s動 s化 s向 s呈 s塁 s学 s展 s拝 s捗 s撃 s攻 s步 s歩 s水 s献 s発 s移 s納 s級 s航 s行 s覧 s言 s講 s貢 s軍 s輦 s退 s達 s駐\n逸 gまる gらす iらせ gり立つ gる iれ s出 s機 s脱 s走 s遊\n逼 gる s塞 s迫\n遁 iげ gげ出す gげ去る gげ惑う gす iれ iれ出 gれ去る s世 s残 s走\n遂 iげ iせ s行\n遅 gなわる iめ gらす iらせ iれ s刻 s参 s延 s慮 s滞 s疑 s行 s配\n遇 gう\n遊 gばす gび倒す iび呆け gび回る iび惚け iび戯れ gび暮らす gび歩く gび狂う iび疲れ gび耽る iび足り iび飽き gび騒ぐ gぶ s吟 s学 s弋 s戯 s戲 s日 s歩 s歴 s泳 s牧 s猟 s興 s蕩 s行 s覧 s観 s説 s離\n運 iび上げ gび下ろす iび入れ gび出す gび去る iび寄せ iび届け gび戻る iび捨て gび歩く gび移す gび込む gぶ s休 s動 s化 s営 s搬 s漕 s用 s筆 s算 s籌 s腕 s航 s行 s転 s送 s遭\n遍 s在 s歴 s満 s界\n過 iぎ gぎ去る iぎ掛け gぎ行く gごさす gごし召す gごす gつ gる s信 s冷 s熱 s称 s賞 s食\n道 i化 s取 s楽 s破\n達 s成 s観\n違 gう iえ s乱 s令 s勅 s反 s犯 s約 s背\n遜 gる\n遠 gざかる iざけ s出 s引 s征 s慮 s投 s望 s泳 g退く i退け\n遡 gる s上 s及 s求 s江 s源 s行\n遣 gい込む gう iっ付け gらかす gらす gり合う gり崩す iり掛け gり散らす iり替え gり残す iり比べ gり潰す gり直す gり越す gり込む iり込め gり返す iり遂げ gり過ごす gる gわす s繰\n遥 s拝\n適 gう iえ s中 s合 s帰 s当 s従 s応 s施 s用 s食 s飲\n遭 iい掛け gう gわす s厄 s逢 s遇 s難\n遮 gぐ iり止め iり留め gり通る gる s光 s断 s蔽 s音\n遯 iれ s世\n遵 gう s奉 s守 s由 s行\n遷 iし鎮め gす gり変わる s化 s幸 s座 s延 s祀 s移 s行 s都\n選 gばす iび代え gび出す iび分け gび取る iび変え gび抜く gび残す gび直す gび買う gび質す gび返す gび迷う iび退け iび集め gぶ gりすぐる gり出す iり分け gり取る gり抜く iり整え iり集め gる s任 s出 s別 s句 s奨 s好 s定 s帝 s抜 s択 s挙 s擧 s文 s曲 s木 s歌 s炭 s球 s穀 s考 s評 s述 s鉱\n遺 gす gる s伝 s失 s尿 s棄 s残 s留 s精 s脱 s言 s託 s贈\n避 iけ gけ去る s妊 s姙 s寒 s暑 s災 s航 s難\n邀 iえ gえ撃つ s撃\n邁 s進\n邂 s逅\n還 gす gり着く gる s付 s任 s俗 s元 s啓 s帰 g帰る s幸 s御 s沒 s没 s流 s行 s送 s都 s附\n邦 s訳\n邪 s推 s魔\n部 s属\n郭 s清\n郵 s送\n都 iび s督\n鄙 iび\n酌 gみ取る gむ s量\n配 iり供え gり回る gり歩く gり渡す gる s乗 s付 s信 s備 s分 s列 s剤 s合 s属 s布 s当 s役 s慮 s本 s植 s水 s流 s点 s石 s祀 s筋 s管 s給 s線 s置 s膳 s色 s車 s転 s送 s達 s附 s電 s食\n酔 iい乱れ iい掛け gい潰す iい潰れ iい痴れ iい痺れ iい草臥れ gい進む gい食らう iい飽き gう gっ払う gわす s臥 s酒\n酖 s溺\n酤 gう\n酩 s酊\n酬 iい gう\n酵 s熟\n酷 s似 s使 s待 s評 s遇\n酸 s化 s敗 s蝕\n醂 gす\n醇 s化\n醒 gます iめ iめ掛け gめ遣る s悟 s覚\n醗 s酵\n醱 s酵\n醵 s出 s金 s集\n醸 gし出す gす s成 s生 s造\n釈 gき放つ gく iけ s放 s明\n重 gなり合う gなり積もる gなり連なる gなり集る gなる iね iね入れ gね合う gね合わす iね合わせ gね直す gね表わす iみ付け gる s任 s出 s刊 s刷 s刻 s合 s唱 s奏 s婚 s宝 s斂 s来 s版 s用 s畳 s祚 g立つ s装 s複 s視 s訂 s訳\n野 s合 s営 g垂れ死ぬ s宿 g次る s生\n量 gり取る gり採る gり知る iり知れ gり込む iり違え gる s定 s産 s販\n金 s打 s策 s箍 s納 s融 s鋸\n釘 s打 s橛 s着 s著\n釣 gり上がる iり上げ gり下がる iり下げ gり出す gり合う gり歩く gり落とす gり込む gり進む gる iれ s菌 s行\n鈍 gらす gる s化 s磨 s麻\n鉗 gむ\n鉢 i合わせ\n銃 s撃 s殺\n銓 s衡\n銘 g打つ s記\n銜 iえ gえ去る gえ取る gえ込む gむ iめ\n銷 iえ失せ gす s却 s沈 s磨\n銹 iび\n鋏 gむ\n鋤 gき起こす gき込む gき返す gく\n鋪 s装\n鋭 gぐ\n鋳 i i上げ i付け s冶 g出す g潰す g直す i立て g込む s造 s銭\n錆 gさす iび gび付く iび尽き iび朽ち iれ\n錐 s画沙\n錨 s泊\n錬 iえ gる s成 s磨\n錯 s乱 s倒 s綜 s総 s覚 s誤 s雑\n録 gる s取 s画 s音\n鍍 s金\n鍛 iえ iえ上げ gえ直す gえ込む s冶 s接 s練 s造 s錬\n鍾 s愛\n鎔 s解\n鎖 gざす s国 s錠\n鎧 gう\n鎮 gまり返る gまる iめ s圧 s定 s座 s撫 s火 s衛 s護 s送 s静\n鏖 s殺\n鏡 s検\n鏤 iめ s刻\n鑄 i上げ\n鑑 iみ s別 s定 s査 s識 s賞\n鑒 iみ\n鑠 gかす\n鑽 gる s仰 s孔\n鑿 s井\n長 iけ iらえ s嘆 s嘯 s坐 s居 s座 g引かす g引く s息 s持 s揖 s欠 s歎 s生 s缺 s考 s跪 s逝 s駆 s鳴\n門 s出\n閃 gかす iき出で iき出 gく gる\n閉 gざす iじ gじ合わさる gじ合わす iじ合わせ iじ固め gじ塞がる gじ塞ぐ gじ篭もる iじ籠め gじ籠もる iじ込め gじ込もる gまる iめ gめ出す gめ残す s会 s口 s園 s場 s塞 s居 s山 s幕 s店 s廷 s息 s會 s校 s業 s止 s眼 s経 s鎖 s門 s院 s館\n閊 iえ\n開 gかす gき伸ばす iき割れ gき導く gき掛かる iき掛け gき潤む gき直る gき示す gき表わす gき顕わす gく iけ iけ広げ gけ払う iけ拡げ gけ放す gけ放つ gけ渡す iけ立て iげ s会 s傘 s催 s函 s刃 s削 s創 s化 s口 s国 s園 s城 s場 s塾 s墾 s始 s学 s封 s局 s展 s席 s帳 s幕 s平 s店 s廷 s張 s悟 s戦 s所 s扉 s拓 s拡 s放 s會 s札 s板 s析 s校 s業 s殖 s港 s演 s版 s現 s田 s申 s発 s眼 s示 s票 s立 s脚 s腹 s花 s葉 s表 s袋 s裂 s設 s誘 s講 s通 s鑿 s門 s閉 s院 s陳 s館\n閑 iめ s却 s吟 s居 s歩 s話 s語 s談\n間 gに合う s伐 s作 s借 g切る s引 s歩 s貸 g違う i違え s食\n関 gわり合う gわり知る gわる s与 s係 s知 s繫 s聯 s説 s連\n閲 s兵 s覧 s読\n闇 s討\n闊 s歩\n闌 iけ gまる\n闕 gく s失 s如 s席\n闖 s入\n闘 gい取る gう gわし合う gわす s争 s病\n關 s係 s聨\n闡 s明 s発 s究\n防 gぎ守る gぎ戦う iぎ止め iぎ留め iぎ立て gぎ込む gぎ闘う gぐ s備 s圧 s守 s御 s戦 s染 s止 s水 s汚 s疫 s石 s禦 s縮 s衛 s護 s遏 s音\n阻 gむ s喪 s塞 s害 s止 s碍 s礙 s血 s遏 s隔\n阿 gる s諛 s附\n附 gき添う gく iけ iけ加え gけ加わる s与 s会 s加 s合 s和 s属 s帯 s従 s着 s置 s言 s託 s記 s設 s議 s載 s録 s随\n降 gす gらす gりそぼつ iり gり下る gり下ろす iり乱れ gり仰ぐ iり出で iり分け gり募る gり包む iり埋め gり宿る gり懸かる gり掛かる gり散らばる gり敷く gり暮らす gり止む gり残る gり注ぐ gり洒ぐ gり添う gり煙る gり着く gり積む gり積もる gり立つ iり篭め iり籠め iり荒れ iり落ち gり落とす gり込む iり込め iり離れ iり零れ gり頻る gる gろす s下 s任 s伏 s参 s嫁 s服 s板 s格 s機 s泄 s番 s着 s等 s職 s臨 s誕 s車\n限 iり掛け gる s定 s局\n陞 s任 s叙 s進\n陣 g取る s定 s替 s歿 s没\n除 gき去る gく iけ iれ s却 s去 s名 s喪 s外 s房 s服 s染 s核 s毛 s湿 s算 s籍 s草 s菌 s隊 s雪 s霊\n陥 iち gち窪む gとす gらす gる iれ g入る i入れ s凹 s没 s落\n陪 gる s乗 s冢 s塚 s席 s従 s聴 s観 s食\n陰 iり掛け gる s世 s乾 s干 s敝 s栖 s棲 s蔽 s転\n陳 iね gぶ iべ s列 s弁 s情 s謝 s述\n陵 s辱 s駕\n陶 s冶 s酔\n陸 s工 s棲 s生 s行 s送\n陽 s撃 s攻 g灼ける s転 s鋳\n隆 s替 s起\n随 gう iえ s伴 s侍 s喜 s従 s行 s身 s順\n隔 gたり去る gたる iて gて離す s清 s絶 s離\n隕 s越\n隘 iれ\n隙 g取る s見\n際 gき合う s会 g立つ\n障 gむ gる s害 s碍 s礙\n隠 iし入れ gし去る gし取る iし埋め gし持つ gし撮る iし立て gし置く iし育て gし込む gし飲む gす iれ gれ住む gれ去る gれ合う gれ忍ぶ gれ棲む gれ歩く gれ潜む s匿 s居 s忍 s栖 s棲 s滅 s盾 s秘 s蔽 s見 s退 s遁 s避 s顕\n隣 gり合う iり合わせ gる s接\n隨 gう\n隱 s遁\n隷 s属 s従\n隸 s属\n雀 s躍\n雁 s行\n雄 s視 s飛\n集 gい合う gう gまり下る gまり住む gまり寄る gまり散る gまり注ぐ gまり祈る gまる iめ iめ掛け iめ揃え iめ纏め gる s中 s乳 s会 s信 s列 s取 s合 s大成 s字 s客 s居 s成 s散 s會 s材 s束 s治 s注 s熱 s票 s積 s約 s結 s荷 s覧 s計 s貨 s配 s金 s録\n雇 iい上げ iい入れ gい増す gう s傭 s用\n雌 s伏\n雑 iえ gざる gじる iぜ gぜ返す s交 s婚 s居 s沓 s言 s談 s踏 s閙 s陳 s食 s鬧 s魚寝\n雙 gぶ\n雜 s閙 s陳\n離 gす iれ gれ住む gれ去る gれ合う s乳 s京 s任 s党 s別 s反 s叛 s合 s地 s塁 s婚 i婚れ s存 s学 s岸 s島 s席 s床 s散 s断 s日 s昇 s村 s水 s発着 s着陸 s礁 s籍 s縁 s職 s脱 s船 s解 s転職 s農 s郷 s開 s間 s院 s陸 s隔\n難 gむ s儀 s死 s渋 s産 s破 s義 s航 s船 s詰\n雨 s下 s注\n雪 gぐ s冤 i崩れ i崩れ落ち g崩れ込む s辱\n雲 s散 s集\n零 gす iれ gれ出す iれ出 gれ咲く gれ散る iれ落ち s封 s砕 s落\n雷 s同 s撃 s装\n電 s化 s導 s荷 s解 s話 s請 s送 s鍍 s離\n需 iめ\n震 gい付く iい恐れ iい懼れ gい戦く gう iえ gえわななく gえ上がる gえ動く gえ戦く iれ gわす iわせ s動 s慴 s憾 s撼 s盪 s蘯 s駭\n霊 s化\n霜 i枯れ\n霞 iみ薄れ gむ\n霧 s散\n露 iわれ s光 s出 s呈 s営 s宿 s払 s見 s顕 s髄\n霽 iれ\n靄 gる\n青 iびれ gみ残る gむ g白む i膨れ i褪め\n静 gまり帰る gまり掛かる gまり返る gまる iめ s坐 s座 s思 s止 s置 s聴 s観 s養\n靜 s置\n非 s毀 s議 s難\n靠 iれ\n靡 gかす gき伏す gき掛かる gく\n面 s会 g喰らう s授 s接 s晤 s罵 s詰 s談 s責 g食らう\n革 gまる iめ s新 s正\n鞅 s掌\n鞘 g走る\n鞣 gし上がる gす\n鞭 g打つ s撻\n韜 s晦\n音 i信れ s写 s訳 s読\n響 gかす iき伝え gき入る iき出 gき去る gき合う gき止む gき残る iき消え gき籠もる gき起こる gき返る gき通る gく g動めき立つ g動めく\n頂 gかす iき掛け gく s戴 s礼\n項 i垂れ\n順 gう s化 s向 s守 s延 s従 s応 s接 s礼 s行 s適\n須 iい\n頌 iえ s讃 s賛\n預 iかり受け gかり聞く gかる iけ iけ入れ gけ合う iけ変え iけ替え gけ渡す gらす s入 s言 s託 s貸 s金\n頑 g張る\n頒 iけ gつ s布 s賜\n頓 s写 s悟 s挫 s服 s死 s着 s著\n領 s会 s収 s台 s承 s掌 s有 s置 s解\n頡 s頏\n頤 s使 s指\n頬 g張る g笑む\n頭 i抜け s書 g立つ\n頰 g張る g笑む\n頴 s達\n頷 gかす gき合う gき示す gき返す gく\n頸 s損\n頻 gる s出 s用 s発\n頼 gみ入る iみ入れ gみ歩く gみ行う gみ込む gむ gり縋る gる\n頽 iれ iれ倒れ gれ去る s廃 s敗\n顔 s負\n顕 iわれ s出 s在 s彰 s揚 s現 s示\n願 iい上げ iい下げ iい出で iい出 iい求め gい飾る gう s望\n顚 s倒 s落 s覆 s頓\n顛 s倒 s落 s覆\n類 gう iえ s似 s別 s型 s彙 s従 s推 s比 s焼 s纂 s聚\n顧 iみ s念 s慮 s望\n顫 iえ s動\n顯 s彰\n顰 iめ s蹙\n風 s乾 s伝 s刺 s化 s発 s聞 s蝕 s諭 s選 s靡 s食\n飛 gばす gび上がる gび下がる iび下り gび下る gび乗る gび交う gび付く gび入る gび出す iび出で iび出 gび去る gび回る gび巡る gび帰る gび廻る gび戻る iび抜け gび掛かる iび撥ね gび散らす gび散る gび歩く gび渡る gび狂う iび疲れ gび発つ gび移る gび立つ gび縋る iび落ち gび走る iび起き iび超え iび越え gび越す iび跳ね gび踊る gび込ます gび込む gび返る gび退がる gび退く gび退る iび逃げ gび違う iび降り gび降る iび離れ gび騒ぐ gぶ s去 s揚 s散 s来 s翔 s行 s躍 s雪 s騰\n飜 s弄 s案 s訳 s譯\n食 gいちぎる gい下がる gい付く iい伏せ gい伸ばす gい余す gい倒す gい入る gい切る gい合う gい噛る gい回る gい延ばす gい掛かる iい掛け gい掴む gい散らす gい欠く iい止め gい歩く gい残す gい殺す gい毟る gい渋る gい減らす gい滅ぼす gい潰す iい潰れ gい破る gい継ぐ iい締め gい縛る gい繋ぐ gい荒らす gい裂く iい詰め iい負け iい足り gい込む gい進む iい逸れ gい違う iい飽き gい齧る gう gべさす iべ gべ余す gべ倒す gべ合う iべ合わせ gべ慣らす iべ掛け gべ散らす gべ歩く gべ残す iべ比べ gべ汚す gべ繋ぐ gべ荒らす iべ足り gべ進む iべ進め iべ逸れ gべ過ごす iべ重ね iべ集め iべ飽き gみ出す iみ出 iみ溢れ gむ gらい付く gらい込む gらい飲む gらう gらわす iらわせ gわす s事 s傷 s害 s言\n飢 iえ gえ乾く iえ凍え iえ求め gえ渇く iえ疲れ gえ苦しむ iえ餓え s死\n飲 gます gみ下す gみ下ろす gみ乾す gみ倒す iみ分け gみ分つ gみ合う iみ合わせ gみ喰らう gみ回す gみ干す iみ当て iみ掛け gみ散らす gみ明かす gみ暮らす gみ歩く gみ残す iみ比べ iみ溜め gみ潰す iみ潰れ gみ狂う iみ疲れ gみ直す gみ継ぐ gみ習う gみ腐る iみ足り gみ足る iみ較べ gみ込ます gみ込む gみ進む gみ過ごす gみ隠す iみ食べ gみ食らう iみ飽き gみ騒ぐ gむ gる iんだくれ s用 s福 s酒 s食\n飼 iい太らせ gい慣らす gい殺す gい養う gい馴らす gう gわす s育 s養\n飽 gかす iき gき満つ iき足り gき足る s和 s満 s食\n飾 iり仕上げ iり付け iり替え gり残す iり立て gる\n養 gい守る iい育て gう s命 s成 s施 s殖 s生 s育 s護\n餌 g付く\n餓 iえ s死\n饐 iえ\n饗 s応\n首 s唱 g肯く s肯 s途\n馘 s首\n香 gらす gり立つ gる\n馨 gる\n馬 s耕 s食 i鹿げ\n馳 gけずる gけ回る gけ込む iせ gせ上る gせ下る iせ付け gせ入る gせ出す iせ出で gせ向かう gせ回る gせ寄る gせ巡る gせ帰る gせ戻る gせ通る gせ違う gせ集まる s走 s駆 s騁\n馴 gらす iれ gれ合う gれ親しむ s化 g染ます g染む s致\n駁 s撃 s論\n駄 g弁る\n駆 gけずり回る gけずる iけ gけ上がる gけ上らす gけ上る iけ下り gけ下る iけ付け gけ入る iけ入れ gけ出す iけ出 gけ去る gけ向かう gけ回る iけ寄せ gけ寄る gけ巡る gけ帰る gけ廻る gけ戻る iけ抜け gけ昇る gけ歩く gけ登らす gけ登る iけ着け gけ破る gけ走る gけ込む iけ逃れ gけ通る gけ進む iけ過ぎ gけ違う iけ降り gけ降る gけ集う gけ集まる iけ離れ iせ gり催す gり出す iり立て iり集め gる s使 s動 s引 s落 s虫 s逐 s除 s馳\n駈 gけずる iけ gけ上がる iけ下り gけ下る gけ入る iけ入れ gけ出す iけ出 gけ去る gけ向かう gけ回る gけ寄る gけ巡る gけ戻る iけ抜け gけ昇る gけ歩く gけ登る iけ着け gけ込む iけ降り gけ集う iり立て gる\n駐 gまる iめ s俥 s兵 s在 s屯 s機 s留 s箚 s車 s輪\n駛 s走\n駭 gかす gく\n騎 s乗 s射 s行 s走\n騒 gがす gぎ回る iぎ疲れ gぎ立つ iぎ立て gぐ s動 s慌 s擾\n験 gす s算 s鏡\n騙 gかす gくらかす gし勝つ gし取る iし宥め gし盗る gし込む gし返す gす gり取る gり奪る gる\n騰 gがる s記 s貴\n驀 s進\n驕 gり返す gり高ぶる gる\n驚 gかす gき入る iき呆れ gき喜ぶ gき困る gき怒る gき怪しむ iき怯え iき恐れ iき恥じ gき悲しむ iき慌て gき戸惑う iき狼狽え gき騒ぐ gく s倒 s喜 s嘆 s怖 s愕 s歎\n骨 g張る s折 g折る\n高 gぶる gまる iめ gめ合う s吟 s唱 g巻く s揚 g止まる g笑う s言 s調 s談 s進 s騰 g鳴る\n髣 s髴\n鬧 gがす\n鬩 gぎ合う gぐ\n鬱 gぎ込む gぐ s勃 s屈 s散 s気 s積 s結 s血\n鬻 gぐ\n魁 iけ\n魂 i消\n魅 iき入れ iせ gむ s了 i入られ g入る s惑 s縛 i蕩れ\n魔 s導\n魘 gう iされ\n魚 s獲\n鯨 s飲\n鯱 g張る\n鱗 s次\n鳥 s瞰 s観\n鳩 s合 s首\n鳴 gかす gき交う iき出で gき募る gき叫ぶ gき喚く gき回る gき悔む gき悲しむ gき明かす gき止む gき歩く gき澄ます iき疲れ gき移る gき立つ iき立て gき細る iき草臥れ gき誇る gき込む gき頻る gき騒ぐ gく gらす gりはためく iり出で gり止む iり潜め iり立て gり軋めく gり響く gり響もす gり頻る gる s動 s謝\n鴨 gる\n鶴 s首\n鷲 g掴む\n鹵 s獲\n鹸 s化\n麁 s食\n麻 s痺 i痺れ s睡 s酔\n黄 gばみ掛かる iばみ掛け iばみ枯れ s化 s変 i昏 s濁 s熟 s葉\n黒 gずむ iみ窶れ gむ iめ s光 i茶け\n黙 gす gらす gりこくる gり合う gり込む gる s了 s否 s坐 s座 s従 s想 g止す s止 s殺 s礼 s祷 s禱 s秘 s移 s考 s視 s許 s認 s読 s諾 s退 s過\n黝 gずむ\n黴 iび\n鼎 s坐 s立 s談\n鼓 s動 s吹 s腹 s舞\n鼻 s唄 s歌 g白む s閉\n鼽 s衄\n齊 s整\n齎 gす\n齟 s齬\n齧 gり付く gり返す gる\n";
  }

  function verbMatches(lines,table='',exact=false,onMatch) {
    const match=verbForms(), results=[], seen=new Set(), cache=new Map();
    function entries(ch) {
      if (cache.has(ch)) return cache.get(ch);
      const start=table.indexOf('\n'+ch+' ');
      if (start<0) return [];
      const row=table.slice(start+3,table.indexOf('\n',start+3));
      const pos={s:'vs',g:'v5',i:'v1',k:'vk'};
      const items=row.split(' ').map(item=>{
        const kind=item[0], root=ch+item.slice(1);
        const lemma=kind==='s' ? root+'する' : kind==='i' ? root+'る' : root;
        return {lemma,pos:pos[kind],stem:kind==='g' || kind==='k' ? root.slice(0,-1) : root};
      });
      cache.set(ch,items);
      return items;
    }
    // Accept a complete form before a known sentence tail. Do not retry
    // arbitrary shorter prefixes (e.g. 食べた inside 食べたくなる).
    const final=/^(?:のなら|まで(?:だ|です)?|(?:ん|の)(?:だ|です|だろう?|でしょう?|だった|じゃない)(?:よね|よ|ね|か|けど|けれども?|な)?|のに|ので|けど|けれども?|から|ばかり(?:で|だ|です)?|よね|かな|よ|ね|か|な|ぞ|さ|し|の|と)$/u;
    function candidate(text,start,lemma,pos,stem) {
      const offset=start+stem.length;
      const tail=text.slice(offset).match(/^[ぁ-ゖー]+(?:(?:ダメ|駄目|良い|良かった|大丈夫|下さい)[ぁ-ゖー]*)?/u)?.[0];
      if (!tail || tail.length>40) return;
      const next=text.slice(offset+tail.length);
      if (next && !/^[\s、。！？!?…ァ-ヺ.,「」『』（）()〜～\p{Unified_Ideograph}]/u.test(next)) return;
      const full=stem+tail;
      for (let n=full.length; n>stem.length; n--) {
        const ending=full.slice(n);
        if (exact && ending && ending!=='と') break;
        // Subtitles can join the end of one clause and the next adverb.
        const adverb=/^\p{Unified_Ideograph}/u.test(next) && ending.match(/(?:よく|もう|また|すぐ|まだ|あまり|どう)$/u);
        const rest=adverb ? ending.slice(0,adverb.index) : ending;
        const purpose=!exact && /^ように(?:な[らりるれろっ][ぁ-ゖ]*|し[ぁ-ゖ]*|する)?$/u.test(ending);
        if (rest && !purpose && !final.test(rest)) continue;
        const surface=full.slice(0,n);
        const tags=match(lemma,pos,surface);
        if (!tags) continue;
        if (tags.at(-1)==='たり-form' && rest==='し') continue;
        if (purpose && tags[0]!=='Plain' && !/(?:る|ない)$/u.test(surface)) continue;
        if (tags.at(-1)==='て-form' && rest && !/^(?:よ|ね|よね|さ)$/.test(rest)) continue;
        if (!exact && tags[0]==='Plain' && text.trim()===surface) continue;
        if (!exact && tags[0]==='Imperative' && (ending || !/^[！!]/u.test(next))) continue;
        // A selected と after a complete construction can introduce a quote.
        // Keep it outside the verb and never trim other unrecognized endings.
        if (exact && surface!==text && !(text===surface+'と' &&
            tags.some(t=>['Must','Must not',"Don't have to",'OK to','Negative'].includes(t)))) continue;
        return {lemma,surface,tags};
      }
    }

    for (const line of lines) {
      const {text,tokens}=line;
      const anchors=new Map(tokens.map(t=>[t.start,t]));
      let clauseEnd=-1;
      for (let start=0; start<text.length && (!exact || start===0); start++) {
        const ch=text[start], token=anchors.get(start), options=new Map();
        const add=({lemma,pos,stem})=>{
          if (!text.startsWith(stem,start)) return;
          const item=candidate(text,start,lemma,pos,stem);
          // Keep independently listed verbs such as 開ける and 抜ける.
          // Their spelling alone cannot establish ability.
          if (item?.tags[0]==='Potential' && entries(ch).some(e=>e.lemma===potentialForm(item))) return;
          if (item) options.set(lemma,item);
        };
        // Inside an apparent compound, require an explicit word boundary
        // rather than reporting its final verb as an independent word.
        const left=text[start-1] || '';
        const boundary=start===clauseEnd || !left || !/[ぁ-ゖ]/u.test(left) || /[をはがにもへとのでてくどず]/u.test(left) ||
          /(?:どう|こう|もう|そう|あまり|やはり|やっぱり|から|なら|まで|まだ|また|より|ずつ|すぐ|かなり|[くぐ]らい|しっかり|ゆっくり|っきり)$/.test(text.slice(0,start));
        if ((boundary || token) && /[\p{Unified_Ideograph}ァ-ヺ]/u.test(ch) &&
            !(!token && /[ァ-ヺー]/u.test(ch) && /[ァ-ヺー]/u.test(left))) {
          for (const entry of entries(ch)) add(entry);
        } else if (exact || (ch==='す' && left==='を' && text.startsWith('する',start)) ||
            (boundary && (ch==='し' || ch==='せ') &&
             /^(?:し(?:なければ|ないと|なくて|なきゃ|なくちゃ|ては|ても|ちゃ|ておか)|せねば)/u.test(text.slice(start)))) {
          add({lemma:'する',pos:'vs',stem:''});
        }
        if (boundary && ch==='や' && /^やらな(?:ければ|いと|くて|きゃ|くちゃ)/u.test(text.slice(start)))
          add({lemma:'やる',pos:'v5r',stem:'や'});
        if (text.startsWith('でき',start) && (exact || (boundary && text.startsWith('できな',start)))) {
          add({lemma:'できる',pos:'v1',stem:'でき'});
        }
        // Rendered entries can resolve homographs or supply a kana-only verb.
        // Consider them alongside local candidates even on partially tagged lines.
        const lemma=token?.lemma, pos=token?.pos;
        let anchored;
        if (typeof lemma==='string' && typeof pos==='string' && lemma.length>=2) {
          const stem=lemma.endsWith('する') ? lemma.slice(0,-2) : lemma==='くる' ? '' : lemma.slice(0,-1);
          if (text.startsWith(stem,start)) {
            anchored=candidate(text,start,lemma,pos,stem);
            // Migaku can supply the derived form itself as a v1 lemma.
            // A unique local derivation takes precedence over that alias.
            for (const option of options.values()) {
              if (option.tags[0]==='Potential' && lemma===potentialForm(option)) {
                anchored=options.size===1 ? option : null;
                break;
              }
            }
            if (anchored) options.set(anchored.lemma,anchored);
          }
        }
        if (!options.size) continue;
        // A noun tag can cover only a fragment of a conjugated verb. Require
        // corroborating morphology beyond that fragment, or an explicit selection.
        if (!exact && token && /^(?:noun|名詞|adjective|形容詞|助詞|助動詞)/i.test(pos)) {
          const [only]=options.values();
          const extended=only.lemma.endsWith('する') || only.tags.includes('も + する') ||
            (only.tags[0]==='Potential' && token.end<=start+only.lemma.length-1) ||
            (only.tags.includes('たり-form') && token.end<=start+only.lemma.length-1) ||
            (only.tags.includes('ている (short)') && token.end<=start+only.surface.length-2);
          if (!extended || start+only.surface.length<=token.end) continue;
        }
        const item=anchored || (options.size===1 ? options.values().next().value : null);
        if (!item) continue;
        // Do not salvage the last kanji of an unknown or ambiguous compound.
        // A noun can directly precede a verb in casual speech (particle dropped).
        const before=text.slice(0,start), after=text.slice(start+item.surface.length);
        const amount=left==='円' && /[0-9０-９〇一二三四五六七八九十百千万億兆]円$/u.test(before);
        if (!anchored && /\p{Unified_Ideograph}/u.test(left) &&
            !amount && !(item.tags[0]==='Plain' && /^と(?:$|[\s、。])/u.test(after) &&
              /\p{Unified_Ideograph}{2,}$/u.test(before))) continue;
        // These can be independent adverbs or fixed expressions.
        if (!exact && !anchored && /^(?:初めて|極めて|改めて|果たして|決して|敢えて|従って|至って|去る|思い切って|次いで|戦いで|於ける)$/.test(item.surface)) continue;
        if (!exact && !anchored && /^(?:振る舞|至る所|反し|反す)/.test(item.surface+after)) continue;
        if (!anchored && /なで$/.test(before) && /^(?:下ろ|上げ)/.test(item.surface)) continue;
        // Mark every occurrence, even when the list shows its breakdown only once.
        onMatch?.(line,start,start+item.surface.length);
        // Another verb can immediately follow a verified listing or condition.
        if (['たり-form','たら-form','Conditional たら','Conditional ば'].includes(item.tags.at(-1)))
          clauseEnd=start+item.surface.length;
        start+=item.surface.length-1;
        const key=item.lemma+'|'+item.surface;
        if (results.length>=12 || seen.has(key)) continue;
        seen.add(key);
        results.push({...item,before,after});
      }
    }
    return results;
  }

  // A godan e-stem replaces the last kana without changing the length.
  function potentialForm({lemma,surface}) {
    return surface.slice(0,lemma.length)+'る';
  }

  function renderVerbs(body,results) {
    for (const {lemma,surface,tags,before,after} of results) {
      const row=createElement('section','verb');
      const forms=createElement('div','forms');
      forms.append(createElement('b','',lemma));
      // A た-form before a noun can describe a state, e.g. 困った子供.
      const modifies=tags.at(-1)==='Past' && /^[\p{Unified_Ideograph}ァ-ヺ]/u.test(after);
      const labels=tags.map(tag=>tag==='Plain' ? 'Dictionary form' : tag==='Past' && modifies ? 'た-form' : tag);
      if (tags[0]==='Potential' && tags.every(t=>['Potential','Polite','Past','Negative'].includes(t))) {
        const past=tags.includes('Past') && !modifies;
        const ability=tags.includes('Negative') ? (past?'couldn’t':'can’t') : (past?'could':'can');
        labels[0]='Potential ('+ability+')';
      }
      if (tags.at(-2)==='する' && tags.at(-1)==='て-form') labels.splice(-2,2,'する → して');
      if (labels.length>1 && labels[0]==='て-form' && labels.at(-1)==='て-form') labels.shift();
      for (const label of labels) forms.append(createElement('span','',label));
      const sentence=createElement('div','example');
      sentence.lang='ja';
      const left=before.split(/[。！？\n]/u).at(-1).trimStart();
      const right=after.match(/^[^。！？\n]*[。！？]?/u)[0].trimEnd();
      sentence.append(left.length>17 ? '…'+left.slice(-15) : left,createElement('u','',surface),
        right.length>17 ? right.slice(0,15)+'…' : right);
      row.append(forms,sentence);
      if (tags[0]==='Potential') {
        row.append(createElement('small','',lemma+' → '+potentialForm({lemma,surface})));
      }
      if (tags.includes('られる') || tags.includes('れる')) {
        row.append(createElement('small','',tags.includes('Causative')
          ? 'Causative + られる often means “be made to …” (causative-passive). Check the context.'
          : tags.includes('られる')
          ? 'られる can express ability, passive voice, respect or a spontaneous response. Context decides.'
          : 'れる can mark passive voice, respect or a spontaneous response. Context decides.'));
      }
      if (tags.includes('ている (short)')) {
        const full=surface.replace(/([てで])(?=る$|た(?:[らり]|$)|ても?$|ま[すしせ]|な[いかくけ])/u,'$1い');
        if (full!==surface) row.append(createElement('small','','Full form · '+full));
      }
      if (tags.some(t=>t.startsWith('ている'))) {
        row.append(createElement('small','','ている can describe an ongoing action, a resulting state or a habit.'));
      }
      if (tags.includes('たり-form')) {
        row.append(createElement('small','','〜たり / 〜だり can list examples (“…among other things”). It uses the た-form without making the sentence past tense.'));
      }
      if (tags.includes('たら-form') || tags.includes('Conditional たら'))
        row.append(createElement('small','','〜たら / 〜だら can mean “if”, “when” or “once”.'));
      if (tags.includes('てくれる')) row.append(createElement('small','','てくれる · someone does something for me or someone on my side.'));
      if (tags.includes('てもらう')) row.append(createElement('small','','てもらう · have someone do something for you.'));
      if (tags.includes('てあげる')) row.append(createElement('small','','てあげる · do something for someone else.'));
      if (tags.includes('てみる')) row.append(createElement('small','','てみる means trying an action to see what happens.'));
      if (tags.includes('ておく')) row.append(createElement('small','','ておく can mean doing something in advance or keeping it that way.'));
      if (tags.includes('Conditional (short)')) {
        row.append(createElement('small','','Short for “if … doesn’t”. At the end of a sentence this often means “have to …”.'));
      }
      if (surface.endsWith('ない') && tags.includes('Negative') && after.startsWith('と')) {
        row.append(createElement('small','','ないと can mean “if … doesn’t” or imply “have to …” when the rest is left out. と can also mark a quote.'));
      }
      if (tags.includes('も + する')) row.append(createElement('small','','Stem + もしない · “doesn’t even …”'));
      if (tags.includes('ても')) row.append(createElement('small','',surface.endsWith('なくても')
        ? 'なくても means “even if … doesn’t” or “without …”.' : '〜ても / 〜でも can mean “even if” or “even though”.'));
      if (tags.includes('てくる')) row.append(createElement('small','','てくる can indicate movement toward the speaker or a change up to a point in time.'));
      if (tags.includes('てしまう (short)')) {
        const ending=surface.match(/(?:じゃ|じま|ちゃ|ちま)(?:う|った|って)(?=[らりも]|$)/u);
        if (ending) {
          const full=surface.slice(0,ending.index)+(/^[じ]/.test(ending[0])?'で':'て')+'しま'+surface.slice(ending.index+2);
          row.append(createElement('small','','Full form · '+full));
        }
      }
      if (tags.some(t=>t.startsWith('てしまう'))) row.append(createElement('small','','てしまう can express completion or regret.'));
      body.append(row);
    }
  }

  // Capture a native selection before the toolbar takes focus. The visible
  // text check below also rules out selections from another side or field.
  function selectedCardVerb(card) {
    const selection=window.getSelection();
    if (!card || !selection || selection.rangeCount!==1 || selection.isCollapsed) return '';
    const range=selection.getRangeAt(0);
    if (!card.contains(range.commonAncestorContainer)) return '';
    const copy=range.cloneContents();
    copy.querySelectorAll('rt,rp,button,script,style,[hidden],[aria-hidden=true]').forEach(n=>n.remove());
    return copy.textContent.replace(/[\u200b\u2060\ufeff]/g,'').replace(/\[[ぁ-ゖァ-ヺー]+\]/gu,'').trim();
  }

  function verbPicker({dialog,body,status,choices,button,lines,table,selected,valid}) {
    const textBox=createElement('div','verbText');
    textBox.lang='ja';
    choices.append(textBox);
    const reset=button(choices,'All verbs',showAll);
    reset.className='verbReset';
    const prompt='Tap the first and last characters of a verb.';
    let first, pending, marked=[];
    const cells=new Map();

    // Two taps also work where Safari or Migaku prevents native selection.
    for (const line of lines) {
      const row=createElement('div');
      line.buttons=[];
      let index=0;
      for (const char of line.text) {
        if (/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]$/u.test(char)) {
          const cell=createElement('button','',char);
          cell.type='button';
          line.buttons[index]=cell;
          cells.set(cell,{line,index});
          row.append(cell);
        } else row.append(char);
        index+=char.length;
      }
      textBox.append(row);
    }
    textBox.hidden=!cells.size;
    function underline(line,start,end) {
      for (let i=start;i<end;i++) {
        line.buttons[i]?.setAttribute('data-verb',i===start ? 'start' : i===end-1 ? 'end' : '');
      }
    }
    const automatic=verbMatches(lines,table,false,underline);
    function highlight(line,start,end) {
      for (const cell of marked) cell.removeAttribute('data-mark');
      marked=[];
      if (!line) return;
      for (let i=start;i<end;i++) {
        const cell=line.buttons[i];
        if (!cell) continue;
        cell.setAttribute('data-mark','');
        marked.push(cell);
      }
    }
    function cancel() {
      pending?.abort();
      pending=null;
    }
    dialog.addEventListener('close',cancel,{once:true});
    async function parse(texts) {
      cancel();
      const controller=pending=new AbortController();
      const result=await wordRequest(parseVerbLines,{texts},controller.signal,navigator.onLine === false ? 450 : 1800);
      if (!valid() || pending!==controller || controller.signal.aborted) return;
      pending=null;
      return result.lines || [];
    }
    async function showAll() {
      cancel();
      first=null;
      highlight();
      reset.hidden=true;
      status.textContent=prompt;
      body.replaceChildren();
      const plain=lines.filter(line=>!line.tokens.length);
      if (!automatic.length && plain.length) {
        const parsed=await parse(plain.map(l=>l.text));
        if (!parsed) return;
        plain.forEach((line,i)=>{ line.tokens=parsed[i] || []; });
        automatic.push(...verbMatches(lines,table,false,underline));
      }
      if (!automatic.length) status.textContent=cells.size ? 'No clear verbs. Tap the first and last characters.' : 'No visible Japanese text on this side.';
      renderVerbs(body,automatic);
    }
    async function lookup(line,start,end) {
      cancel();
      first=null;
      highlight(line,start,end);
      reset.hidden=false;
      body.replaceChildren();
      const text=line.text.slice(start,end);
      if (!/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]{2,40}$/u.test(text)) {
        status.textContent='Select one verb including its endings.';
        return;
      }
      const tokens=line.tokens.filter(t=>t.start===start && t.end<=end)
        .map(t=>({...t,start:0,end:t.end-start}));
      const check=words=>verbMatches([{text,tokens:words}],table,true);
      let matches=check(tokens);
      if (!matches.length) {
        status.textContent='Checking the selected verb…';
        const parsed=await parse([text]);
        if (!parsed) return;
        matches=check(parsed[0] || []);
      }
      if (!matches.length) {
        status.textContent='No unique match. Try selecting just the verb and its endings.';
        return;
      }
      status.textContent='Tap two characters to check another verb.';
      renderVerbs(body,[{...matches[0],before:line.text.slice(0,start),after:line.text.slice(start+matches[0].surface.length)}]);
    }
    textBox.onclick=event=>{
      const point=cells.get(event.target);
      if (!event.isTrusted || !valid() || !point) return;
      const {line,index}=point;
      if (!first || line!==first.line) {
        cancel();
        first=point;
        highlight(line,index,index+1);
        status.textContent='Now tap the last character.';
      } else {
        const lo=Math.min(first.index,index), hi=Math.max(first.index,index);
        lookup(line,lo,hi+(line.text.codePointAt(hi)>0xffff ? 2 : 1));
      }
    };
    const line=selected && lines.find(l=>l.text.includes(selected));
    if (line) {
      const start=line.text.indexOf(selected);
      lookup(line,start,start+selected.length);
      marked[0]?.scrollIntoView({block:'nearest'});
    } else showAll();
  }
  /* UniDic 2.1.2 verb data via unidic-lite 1.0.8
  Copyright (c) 2011-2017, The UniDic Consortium
  All rights reserved.

  Redistribution and use in source and binary forms, with or without
  modification, are permitted provided that the following conditions are
  met:

   * Redistributions of source code must retain the above copyright
     notice, this list of conditions and the following disclaimer.

   * Redistributions in binary form must reproduce the above copyright
     notice, this list of conditions and the following disclaimer in the
     documentation and/or other materials provided with the
     distribution.

   * Neither the name of the UniDic Consortium nor the names of its
     contributors may be used to endorse or promote products derived
     from this software without specific prior written permission.

  THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
  "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
  LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
  A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
  OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
  SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
  LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
  DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
  THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
  (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
  OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
  */

  // Migaku uses accent 4 for Try Again and 5 for New, in every UI language.
  // Custom cards replace the front fields. Academy reuses its fields on both sides.
  function installAgainMarker() {
    document.head.append(createElement('style','',`
      #study-content:not(.--lesson) .StudyCard__status:has(+ .StudyCard__fields.--front) > .UiStatusLabel.-accent-4,
      #study-content:not(.--lesson) .CourseStudyCard__status > .UiStatusLabel.-accent-4:not([data-mpkt-revealed]) {
        visibility:hidden !important;
      }
    `));
    // Read the same side as the review badge, synchronously before paint.
    // Keep the bridge private to this script. No parser or database calls.
    const bridge=createElement('script','',`
      document.currentScript.addEventListener('mpkt-side',event=>{
        const store=document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('study');
        if (/^(0|back)$/i.test(String(store?.cardSide))) event.preventDefault();
      });
    `);
    document.head.append(bridge);
    bridge.remove();
    let marker;
    function update() {
      if (!marker?.isConnected) return;
      const back=!bridge.dispatchEvent(new Event('mpkt-side',{cancelable:true}));
      marker.toggleAttribute('data-mpkt-revealed',back);
    }
    // Some Academy cards only change the inline visibility of their fields on a flip.
    const visibility=new MutationObserver(update);
    return container=>{
      const next=container?.querySelector('.CourseStudyCard__status > .UiStatusLabel.-accent-4');
      if (marker!==next) {
        visibility.disconnect();
        marker=next;
        const fields=marker?.parentElement.nextElementSibling;
        if (fields) visibility.observe(fields,{subtree:true,attributes:true,attributeFilter:['style']});
      }
      if (marker) update();
    };
  }

  function installStudyTools() {
    if (!IS_STUDY || window.top !== window || document.getElementById('mpkt-study-tools')) return;
    const syncAgainMarker=installAgainMarker();
    const host = createElement('div');
    host.id = 'mpkt-study-tools';
    const root = host.attachShadow({mode:'open'});
    injectStyles(root);
    const {dialog,title,status,choices,body,button,showTracking}=makeWordPicker(root);
    body.className=INJECTED_PANEL_CLASS;
    const actions=createElement('div');
    actions.id='actions';
    root.append(actions,createElement('style','',`
      #actions{position:fixed;z-index:1022;left:max(10px,env(safe-area-inset-left));top:calc(54px + var(--mobile-offset-top,env(safe-area-inset-top,0px)));
        display:flex;gap:4px;padding:3px;border-radius:17px;background:#141334f2;color:#fff;box-shadow:0 2px 6px #0002}
      :host([data-detail]) #actions{position:static;box-shadow:none;background:none;padding:0}
      :host([data-detail]) #actions button{min-height:34px;padding:5px clamp(5px,1.7vw,12px);font-size:13px}
      @media(max-width:360px){:host([data-detail]) #actions button{font-size:12px;padding:4px}}
      #actions[hidden]{display:none}
      #actions button{min-height:36px;font-size:13px;padding:6px 11px;border-radius:14px}
      #actions button+button{background:#1b444a;color:#a6f5e1}
      #actions{white-space:nowrap;max-width:calc(100vw - 20px)}
      #actions button{font-variant-numeric:tabular-nums}
      #actions button.verbs{background:#523452;color:#ffdfec}
      dialog[data-tool=verbs] #status{margin:12px 0 8px;line-height:1.35}
      dialog[data-tool=verbs] #choices{margin:0 0 10px}
      #choices .verbText{width:100%;padding:7px;max-height:min(28dvh,200px);overflow:auto;
        overscroll-behavior:contain;background:#151637;border-radius:14px;white-space:pre-wrap;
        font:18px/1.8 system-ui,sans-serif;overflow-wrap:anywhere;-webkit-user-select:none;user-select:none}
      #choices .verbText button{border:0;border-radius:5px;padding:0 2px;min-width:1.26em;
        min-height:34px;background:transparent;color:inherit;font:inherit;vertical-align:baseline}
      #choices .verbText button[data-verb]{position:relative}
      #choices .verbText button[data-verb]::after{content:"";position:absolute;bottom:2px;left:0;right:0;
        height:2px;background:#ff96bd;pointer-events:none}
      #choices .verbText button[data-verb=start]::after{left:2px}
      #choices .verbText button[data-verb=end]::after{right:2px}
      #choices .verbText button[data-verb][data-mark]::after{background:#81286a}
      #choices .verbText button[data-mark]{color:#24152f;background:#ffbdda}
      #choices .verbText button:focus-visible{outline:2px solid #e8abef;outline-offset:-2px}
      @media(hover:hover){#choices .verbText button:not([data-mark]):hover{background:#454276}}
      #choices .verbReset{font-size:13px;min-height:34px;padding:4px 12px}
      #body .verb{padding:14px 0;border-top:1px solid #ffffff24}
      #body .forms{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      #body .forms b{font-size:17px;margin-right:3px;overflow-wrap:anywhere}
      #body .forms span{font-size:13px;font-weight:600;background:#413c73;color:#f1eeff;border-radius:8px;padding:3px 8px}
      #body .example{margin-top:9px;font-size:19px;line-height:1.75;overflow-wrap:anywhere}
      #body .example u{color:#ffd9e8;text-decoration:underline 2px #ff96bd;text-underline-offset:5px}
      #body .verb small{display:block;color:#cbcbe3;margin-top:8px;line-height:1.45}
      @media(max-width:470px){
        #actions button{font-size:12px;padding:5px 7px}
      }
      #actions .in-academy{color:#8ee9d3}
      #actions button[data-active=true]{background:#8ee9d3;color:#121136}
      #actions button[data-active=false]{background:#1b444a;color:#a6f5e1}
      @media(min-width:760px){
        #actions{top:68px;left:18px}
        #actions button{padding:9px 14px;font-size:14px}
      }
      @media(max-width:355px){#actions button{padding:5px}}
      @media(max-height:500px){#actions{top:6px;left:calc(52px + env(safe-area-inset-left))}}
    `));
    const refresh = button(dialog,'Refresh Academy',async b=>{
      b.disabled = true;
      b.textContent = 'Refreshing Academy…';
      const key = session;
      await syncAcademy(true);
      b.disabled = false;
      b.textContent = 'Refresh Academy';
      if (key===session && dialog.open) {
        const chosen = choices.querySelector('[aria-pressed=true]');
        if (chosen) await retrySelection?.();
      }
    });
    refresh.style.marginTop='16px';
    let current, retrySelection, session=0, selection=0;
    function card() {
      if (!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]')) return;
      if (!/^\/study\/?$/.test(location.pathname)) return detailFields();
      const study = document.querySelector('#study-content:not(.--lesson)');
      if (!study) return;
      const nodes = study.querySelectorAll('.StudyCard__fields,.CourseStudyCard__fields');
      if (nodes.length === 1 && nodes[0].getClientRects().length) return nodes[0];
    }
    const kanjiButton=button(actions,'',()=>open('kanji'));
    const trackButton=button(actions,'',()=>open('track'));
    let picked;
    const verbButton=button(actions,'Verbs',()=>{
      const selected=picked?.card===current && picked.text===current?.innerText ? picked.value : '';
      picked=null;
      open('verbs',selected || selectedCardVerb(current));
    });
    verbButton.className='verbs';
    verbButton.addEventListener('pointerdown',()=>{
      const value=selectedCardVerb(current);
      picked=value ? {card:current,text:current.innerText,value} : null;
    });
    verbButton.addEventListener('pointercancel',()=>{ picked=null; });
    const total=createElement('span','count'), academy=createElement('span','in-academy');
    const tracked=createElement('span','count');
    kanjiButton.append(createElement('span','','漢 Kanji'),' ',total,' ',academy);
    trackButton.append(createElement('span','','Track'),' ',tracked);

    let chars=[], index, countRequest, countTimer, cardObserver;
    let parsedSide, dirty=false;
    // Keep only this side's dictionary entries. Never reuse flags or save inputs.
    async function readWords(input,signal) {
      const node=current;
      const limit=input.track ? undefined : navigator.onLine === false ? 350 : 1200;
      if (node && node===detailFields()) {
        const result=await wordRequest(collectionWords,{...input,detail:true,path:location.pathname},signal,limit);
        if (!signal?.aborted && node===current && card()===node && result.words) {
          chars=extractUniqueKanji(result.words.filter(w=>!w.individual).map(w=>w.dictForm).join(''));
          updateAcademy();
          if (input.summary) {
            result.count=result.words.filter(w=>w.tracked).length;
            notifyStats(result);
          }
        }
        return result;
      }
      const result=await wordRequest(studyWords,{...input,parsedSide},signal,limit);
      if (result.parsedSide && current===node && !signal?.aborted) parsedSide=result.parsedSide;
      return result;
    }
    function notifyStats({id,deck,words}) {
      if (id && deck) document.dispatchEvent(new CustomEvent('mgk-detail-tracking',
        {detail:JSON.stringify({id,deck,words})}));
    }
    function setTracked(n) {
      tracked.textContent=n;
      trackButton.dataset.active=String(n>0);
      trackButton.title=Number.isInteger(n) ? n+' tracked words and individual kanji' :
        (n==='…' ? 'Checking tracked words' : 'Tracking unavailable. Open Track to retry.');
      trackButton.setAttribute('aria-label','Track · '+trackButton.title);
    }
    function updateAcademy() {
      if (!academyKeys) {
        const cache=readAcademy();
        academyKeys=new Set([...Object.keys(cache.entries), ...Object.keys(cache.refs || {}),
          ...Object.keys(cache.noteIds || {})]);
      }
      index=academyKeys;
      const n=chars.filter(ch=>index.has(ch)).length;
      total.textContent=chars.length;
      academy.textContent='('+n+')';
      kanjiButton.title=chars.length+' distinct kanji · '+n+' in your Kanji Academy index';
      kanjiButton.setAttribute('aria-label','Kanji · '+kanjiButton.title);
    }
    function cancelCount() {
      clearTimeout(countTimer);
      countRequest?.abort();
      countRequest=null;
    }
    function recount(reset=true) {
      cancelCount();
      if (!current || document.hidden) return;
      if (reset && current===detailFields()) {
        chars=[];
        total.textContent='…';
        academy.textContent='';
        setTracked('…');
      } else if (reset) {
        // Count visible characters once, even when the headword repeats in the sentence.
        const walker=document.createTreeWalker(current,NodeFilter.SHOW_TEXT);
        let text='';
        while (walker.nextNode()) {
          const el=walker.currentNode.parentElement;
          if (visibleStudyText(el)) {
            text+=walker.currentNode.nodeValue;
          }
        }
        chars=extractUniqueKanji(text.replace(/\[[^\]]*\]/g,''));
        updateAcademy();
        setTracked('…');
      }
      if (dialog.open) return;
      const node=current, controller=countRequest=new AbortController();
      const active=()=>!controller.signal.aborted && !document.hidden && !dialog.open && card()===node;
      async function check(attempt) {
        if (!active()) return;
        const result=await readWords({track:true,summary:true},controller.signal);
        if (!active()) return;
        if (Number.isInteger(result.count)) setTracked(result.count);
        else if (navigator.onLine!==false && attempt<2) countTimer=setTimeout(()=>check(attempt+1),650*(attempt+1));
        else {
          setTracked('?');
          if (total.textContent==='…') total.textContent='?';
        }
      }
      // Wait out card transitions. No polling of Migaku's word database.
      countTimer=setTimeout(()=>check(0),100);
    }
    let route;
    function sync() {
      const node=card();
      const detail=node && node===detailFields();
      const next=detail ? location.pathname+location.search : '';
      if (current!==node || next!==route) {
        route=next;
        if (dialog.open) dialog.close();
        current=node;
        picked=null;
        parsedSide=null;
        recount();
      } else if (dialog.open && current && current.innerText!==currentText) {
        dialog.close();
      }
      const container=detail ? null : document.getElementById('study-content');
      syncAgainMarker(container);
      if (container!==observed) {
        cardObserver.disconnect();
        observed=container;
        if (container) cardObserver.observe(container,{subtree:true,childList:true,characterData:true,
          attributes:true,attributeOldValue:true,attributeFilter:['class','style','hidden','aria-hidden','data-mgk-tracking',
            'data-mgk-term','data-mgk-secondary','data-mgk-term-reading','data-mgk-part-of-speech']});
      }
      if (!node) { if (host.isConnected) host.remove(); return; }
      if (index!==academyKeys && total.textContent!=='…') updateAcademy();
      host.toggleAttribute('data-detail',!!detail);
      const parent=detail ? detailBar(node) : document.body;
      if (host.parentNode!==parent) parent.append(host);
    }
    let observed, currentText='';
    cardObserver=new MutationObserver(records=>{
      const before=current;
      sync();
      if (!current || current!==before) return;
      // Ignore transforms during swipes. Academy can flip by changing only
      // the inline style of a child, with no replaced fields or class change.
      const visibility=css=>css?.match(/(?:^|;)\s*(?:display|visibility|opacity)\s*:[^;]*/gi)?.join('');
      const changes=records.filter(r=>current.contains(r.target) &&
        (r.attributeName!=='class' || r.target===current) &&
        (r.attributeName!=='style' || (current.classList.contains('CourseStudyCard__fields') &&
          visibility(r.oldValue)!==visibility(r.target.getAttribute('style')))));
      if (!changes.length) return;
      const content=changes.some(r=>r.attributeName!=='data-mgk-tracking');
      if (dialog.open) {
        if (content) dirty=true;
        if (content && dialog.dataset.tool==='verbs') dialog.close();
        return;
      }
      recount(content);
    });
    dialog.addEventListener('close',()=> {
      session++; selection++; retrySelection=null;
      actions.hidden=false;
      // A completed picker already supplied the live total, including any saves.
      if (dirty || current?.innerText!==currentText || !/^\d+$/.test(tracked.textContent)) recount();
      dirty=false;
    });
    async function open(tool,selected='') {
      const verbs=tool==='verbs', track=tool==='track';
      if (!current || card()!==current || dialog.open) return;
      cancelCount();
      const key = ++session;
      const valid = () => session===key && dialog.open && current && card()===current && current.innerText===currentText;
      dirty=false;
      currentText = current.innerText;
      dialog.dataset.tool=tool;
      dialog.dataset.track=String(track);
      title.textContent = verbs ? 'Verb breakdown' : track ? 'Track a word' : 'Kanji breakdown';
      refresh.hidden=track || verbs;
      actions.hidden=true;
      status.textContent='Reading this card…';
      dialog.showModal();
      if (verbs) {
        const table=verbLexicon();
        const lines=visibleVerbLines(current);
        return verbPicker({dialog,body,status,choices,button,lines,table,selected,valid});
      }
      const result = await readWords({track});
      if (!valid()) return;
      if (track) {
        if (result.error) {dirty=true;status.textContent=result.error;return;}
        return showTracking(result.words,valid,change=>
          readWords({track:true,change,stamp:result.stamp}),n=>{
            setTracked(n);
            notifyStats(result);
          },!!result.sentence);
      }
      const options=(result.words || []).filter(w=>extractUniqueKanji(w.dictForm).length);
      if (!options.length) {
        // The app or parser may be unreachable. Only use text actually visible
        // on this side. Never pass this fallback to Track or word-card search.
        const seen=new Set();
        for (const {text} of visibleVerbLines(current,true)) {
          for (const [dictForm] of text.matchAll(/\p{Unified_Ideograph}{1,10}/gu)) {
            if (seen.has(dictForm)) continue;
            seen.add(dictForm);
            options.push({dictForm,secondary:'',displayOnly:true});
          }
        }
      }
      if (!options.length) { status.textContent='No kanji on this side.'; return; }
      async function select(word,btn) {
        if (!valid()) return;
        const token=++selection;
        const {dictForm,secondary}=word;
        for (const b of choices.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b===btn));
        body.replaceChildren();
        const label=dictForm+(secondary && secondary!==dictForm ? ' · '+secondary : '');
        retrySelection=()=>select(word,btn);
        status.textContent = label;
        renderLoading(body,dictForm);
        if (!nextCheck) syncAcademy();
        const lookup = localLookup({dictForm,secondary,academyOnly:word.displayOnly});
        const rows = fetchKanjiRows(extractUniqueKanji(dictForm));
        if (!valid() || token!==selection) return;
        renderRows(body,rows);
        const notes = await lookup;
        if (valid() && token===selection) applyNotes(body,notes);
      }
      for (const word of options) {
        const b=button(choices,word.dictForm,btn=>select(word,btn));
        if (word.secondary && word.secondary!==word.dictForm) b.append(createElement('small','',word.secondary));
      }
      select(options[0],choices.firstChild);
    }
    sync();
    checkStudyRoot=()=>{
      if (!document.hidden && (document.getElementById('study-content')!==observed ||
          host.hasAttribute('data-detail') || /^\/(card|collection)\//.test(location.pathname))) sync();
    };
    setInterval(()=>{if(!document.hidden) sync();},1500);
    window.addEventListener('online',()=>{
      if (!dialog.open && tracked.textContent==='?') recount();
    });
    document.addEventListener('visibilitychange',()=>{
      if (document.hidden) cancelCount();
      else { sync(); recount(); }
    });
  }

  // Runs on Study only. Use Migaku's own tokens and tracking API. A save is
  // accepted only for a token that still belongs to this same visible card.
  async function studyWords(channel) {
    let parsedSide;
    const reply = data => channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify({...data,parsedSide})}));
    try {
      const input = JSON.parse(channel.dataset.selection);
      const fields = document.querySelectorAll('#study-content .StudyCard__fields,#study-content .CourseStudyCard__fields');
      const node = fields[0];
      const store = document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('study');
      const stamp = () => JSON.stringify([store?.currentCard?.id,store?.studyCardKey,store?.cardSide]);
      const start = stamp(), visibleText = node?.innerText;
      const valid = () => !channel.dataset.cancel && fields.length===1 && node?.isConnected &&
        /^\/study\/?$/.test(location.pathname) && document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]') &&
        !store?.isAnswering && !store?.isUndoing && !store?.currentLessonCard && !store?.isAnyModalOpen &&
        store?.isSessionActive!==false && start===stamp() && node.innerText===visibleText;
      if (!valid() || (input.change && (!store?.currentCard?.id || start!==input.stamp)))
        return reply({error:'The card has changed. Open the picker again.'});
      const {words,add,parse,individuals,resolve}=trackingWords();
      const elements=new Map();
      const japanese=/[\p{Unified_Ideograph}\p{Script=Hiragana}\p{Script=Katakana}]/u;
      const first=s=>typeof s==='string' ? s.split(',')[0].trim() : '';
      const show = visibleStudyText;
      for (const el of node.querySelectorAll('[data-mgk-term]')) {
        if (!show(el)) continue;
        const d=el.dataset;
        const word=add(first(d.mgkTerm),first(d.mgkSecondary) || first(d.mgkTermReading),first(d.mgkPartOfSpeech));
        if (word) elements.set(el,word);
      }
      const text = [];
      const reader = document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
      let last;
      while (reader.nextNode() && text.length<50) {
        const el = reader.currentNode.parentElement, value=reader.currentNode.textContent;
        if (!show(el) || el.closest('[data-mgk-term]')) continue;
        const parent = el.closest('div,p,h1,h2,h3,li') || node;
        if (last!==parent) {text.push('');last=parent;}
        text[text.length-1]+=value;
      }
      const texts = text.map(line=>line.replace(/\[[^\]]*\]/g,'').trim().slice(0,320)).filter(t=>japanese.test(t)).slice(0,14);
      let api;
      if (texts.length || input.track) {
        try {
          const url = await studyModule();
          if (url) api = (await import(url)).default;
        } catch { /* The kanji reader also supports plain text. */ }
      }
      if (!valid()) return reply({error:'The card has changed. Open the picker again.'});
      // Validate the card, side, visible text and rendered token identities on
      // every read. A confirmation always goes through Migaku's parser again.
      const key=JSON.stringify([start,visibleText,texts,words]);
      const cached=!input.change && input.parsedSide?.key===key ? input.parsedSide : null;
      const restore=list=>list.forEach(w=>add(w.dictForm,w.secondary,w.partOfSpeech,{individual:w.individual}));
      if (cached) restore(cached.main);
      const parsed=!!cached || await parse(api,texts);
      const main=words.length;
      const lexical=({dictForm,secondary,partOfSpeech,individual})=>({dictForm,secondary,partOfSpeech,individual});
      if (parsed && !input.change) parsedSide=cached || {key,main:words.map(lexical)};
      if (!input.track) {
        // A raw phrase is safe to break down but never a tracking candidate.
        for (const line of texts) {
          for (const m of line.matchAll(/[\p{Unified_Ideograph}]{1,10}/gu)) {
            if (!words.some(w=>w.dictForm.includes(m[0]))) add(m[0],'','',{displayOnly:true});
          }
        }
        return reply({words,stamp:start});
      }
      if (!api) return reply({error:'Migaku’s word list is unavailable. Reload Study and try again.'});
      if (!valid()) return reply({error:'The card has changed. Open the picker again.'});
      // Use the visible word field only. A sentence's first token may be unrelated.
      const heads=new Set();
      for (const [el,word] of elements) if (el.closest('.CardWord')) heads.add(word);
      if (!heads.size) {
        const head=node.querySelector('.CardWord__inner,.CardWord');
        if (head && show(head)) {
          const label=head.cloneNode(true);
          label.querySelectorAll('rt,rp,button,[hidden],[aria-hidden=true]').forEach(n=>n.remove());
          for (const word of words) if (word.dictForm===label.textContent.trim()) heads.add(word);
        }
      }
      for (const word of heads) word.target=true;
      if (heads.size) words.sort((a,b)=>Number(!!b.target)-Number(!!a.target));
      if (cached?.kanji) restore(cached.kanji);
      const expanded=!!cached?.kanji || await individuals(api);
      if (parsedSide && expanded && !cached?.kanji) parsedSide.kanji=words.slice(main).map(lexical);
      if (input.summary && (!parsed || !expanded)) return reply({error:'Word lookup incomplete.'});
      if (!words.length) return reply(input.summary ? {count:0} : {words,stamp:start});
      function paint() {
        if (!valid()) return;
        for (const [el,word] of elements) {
          if (!el.isConnected || typeof word.tracked!=='boolean') continue;
          const d=el.dataset;
          if (first(d.mgkTerm)!==word.dictForm || (first(d.mgkSecondary)||first(d.mgkTermReading))!==word.secondary) continue;
          if (word.tracked) d.mgkTracking='true';
          else if (d.mgkTracking==='true') d.mgkTracking='false';
        }
      }
      reply({...await resolve(api,input,valid,paint),stamp:start});
    } catch { reply({error:'Migaku could not confirm tracking. Reopen Track to check before trying again.'}); }
  }

  function start() {
    if (!document.body) {
      window.addEventListener("DOMContentLoaded", start, { once: true });
      return;
    }
    registerWordOwner();
    monitorStudy();
    openDirectCard();
    installStudyTools();
    observeRoot(document);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Shift" && !event.repeat && performance.now()-lastDiscovery>2000) discoverAll();
    });
    document.addEventListener("visibilitychange", discoverAll);
    // A shadow root can appear on an existing host without a DOM mutation.
    // Discover that host on use and keep a slower fallback for keyboard-only use.
    document.addEventListener('pointerover', e=>{
      const root=e.target?.shadowRoot;
      if (root && !observedRoots.has(root)) discoverRoots(e.target);
    },true);
    window.setInterval(discoverAll, 60000);
    discoverAll();
  }
  if (maybeWordViewer()) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();

})();

/*
                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
*/
