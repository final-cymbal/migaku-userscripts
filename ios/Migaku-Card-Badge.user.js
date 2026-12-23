// ==UserScript==
// @name         Migaku Card Badge
// @namespace    local.migaku.card-badge
// @version      1.6.0
// @description  See review history, find leeches and prioritize tracked words for mining in Collection.
// @icon         data:image/x-icon;base64,AAABAAMAMDAAAAEAIACoJQAANgAAACAgAAABACAAqBAAAN4lAAAQEAAAAQAgAGgEAACGNgAAKAAAADAAAABgAAAAAQAgAAAAAAAAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAVoAABNaAAA2WgAAXloAAIBZAACXWQAAo1kAAKNZAACWWgAAfloAAFxaAAA0WgAAEloAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABBaAABHWQAAkFgAAMhXAADqWQAA+VwEBP5gCgr/Yw4O/2MODv9gCgr/XAMD/lkAAPlXAADpWAAAx1kAAItaAABDWgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAATWgAAY1gAAMJYAAD1YAkJ/3ctLf+WXV3/tIqL/8mrrP/Wv8D/28fI/9vHyP/Wv8D/yKqr/7OJiv+VW1z/dior/18ICf9YAAD0WQAAvloAAF1aAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAABVoAAExZAADBWQEB+mwcHP+cZmf+0LW4//Dm6f/9+/3////////////////////////////////////////////9+vz/7+Xo/86ytP+aYmP/axoa/1gAAPlZAAC8WgAAR1oAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAVWgAAi1gAAPBnFBT/o3Bx/uPS1f78+vz+//7///78///++////fv///37///9+////fv///37///9+////fv///37///++////vz////+///8+fz/4M7S/59qbP9lEhL/WAAA7loAAIVaAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACZaAAC1XAMD/YRBQf/VvcD+/Pn8///8///9+v///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f////z///v3+//St7z/gTw9/1sCAvxaAACuWgAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAALVkAAMdXAAD/fDU1/+vf4v///P///fj///z4///8+P///Pj///z4///8+P///Pj///34///9+P///Pj///z4///8+P///Pj///z4///9+P///Pj///z4///8+P///Pj///34/////P//59bc/3csLf9XAAD/WQAAv1oAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAkWQAAxWALC/9rGxv/Yw8P/8morf/++f///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///++f//wp6j/2ELDP9uFB//YAcL/1kAAL5aAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABNZAACwXQcG/66Agv/Unr3/Zw0W/4E8Pv/y5u///Pb///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///89f//+/X///v1///79f//+/X///z2///u4On/ejIz/2wTHf/ag8X/qlJ7/1wDBP9ZAACnWgAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwAAAloAAIJZAAD9nGhn//nY9f/+r/7/m0Nl/18JCf/Tt7///ff///v0///79P//+/P///v0///79P//+/P///vz///78///+/T///v0///79P//+/T///v0///79P//+/P///v0///78///+/T///33///LrLP/XAUF/6RNc///rP//9qLy/5c/X/9ZAAD7WgAAeFkAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAQlgAAOt/Ozr/7dfk//+4////rP//w22i/1oAAf+4jpX//fb///ry///68v//+vL///ry///78v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///32//+vgYf/XAED/8x2sP//rf///6z//+qV3/96IjL/WAAA5loAADoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAANWQAAtGMQEP/PtLb//87///+p////rf//0Hq2/1wBA/+ufob//PX///rx///68f//+vH///rx///68f//+vH///rx///78v//+/P///vz///78v//+vH///rx///68f//+vH///rx///68f//+vH///zz//+lcXj/XgMG/9iCwv//rP///6r///+s///KdK3/YQgM/1kAAKxaAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABTWAAA9ppkY//85Pr//6////+q////rf//w22i/1sAAf+3jJb//PP///nv///57///+e////nv///57///+/L///ju/P/s3Or/4szZ/+LM2f/t3Ov/+e78//vy///57///+e////nv///57///+e////zz//+vgIj/WwEC/8t1r///rf///6r///+q///6pvf/kztZ/1gAAPNaAABLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAlZAACxZhQU/9vFx///y////6n///+q///+qf3/mkNk/18KCf/StMH/+/H///nu///57v//+e7///rv///36/r/0rPA/5hdZP90Jyr/ZxMV/2cTFf91KCv/mmBn/9S3xP/47Pv/+u////nu///57v//+e7///vx///KqLT/XAUF/6NLcP//q////6r///+q////rP//1X++/2MKD/9ZAACoWgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAADZXAADskFVU//vp+f//sv///6r///+t///XgsL/Zg0U/4E7P//v3/D/+e3///js///47P//+e7///Dg8P+mcXr/Yw4P/14ICf96MDT/kFBX/49QVv95LjL/XgcI/2QQEf+pdn//8eHx//nu///47P//+O3///nu///r2er/eTA0/2sSG//eicz//63///+q////qv//+aT2/4oyS/9XAADnWgAALgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHlcBAT/xKWk///e////rP///6z//+CKzv98JDb/YAwN/8ahrv/67v//+Ov///jr///47P//8uL0/5xja/9aAwT/fzc8/8qmtf/u3fD/9+n9//bp/f/u3O7/yKOx/3wzOP9aAwP/oGhw//Tk9//47P//+Ov///jr///57f//vpWh/10ICP+CKj//5I7V//+s////rP///67//75om/9bAQL/WgAAbwAAAAAAAAAAAAAAAAAAAAAAAAAAWgAACFkAALVoFhb/1r6///Cz5//gidD/s1uJ/28WIf9eCQn/rXuH//Xn+v/46v//9+r///fq///46///tomV/1sFBf+JRk3/59Hj//rt///46///9+r///fq///46///+u3//+TN3/+FQEb/XQYH/7uQnf/46///9+r///fp///46v//9OT4/6Vvef9cBgb/cxon/7dgkP/ijNL/8Jvo/9J7uf9lCxH/WQAArFoAAAQAAAAAAAAAAAAAAAAAAAAAWgAAHloAAN1bAwP/axob/3AYIf9kCQ//WgEB/3EjJv+6j53/9OT4//fp///36P//9+j///jp///w3fP/fjg9/28hJP/exNb/+ev///fo///36P//9+j///fo///36P//9+j///ns///avtD/bBse/4I9Q//x4Pb/9+n///fo///36P//+On///Lh9v+1hpT/bh8i/1oBAf9lChD/cBUi/2oQGv9bAgP/WgAA1loAABgAAAAAAAAAAAAAAAAAAAAAWgAAOlkAAPJ5MDD/i0tN/oQ/Rf+TVV7/toiW/+PK3//36P7/9+f///bn///25///9+j///Tk+//04/r/yaO0/8+svv/36P//9uf///bn///25///9uf///bn///25///9uf///bn///25/7/zKi5/8qmt//04/r/9OT7//fo///25///9uf///fn///36P7/4Mbb/7SFk/+SUlv/hT9G/4pIT/91KS3/WQAA7VoAADIAAAAAAAAAAAAAAAAAAAAAWgAAVFgAAPyugYH/+/b+/vLg+P715f3/+On///fo///25v//9ub///bm///36P//3cLW/5FRWv+eZG7/69bq//nq///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+er//+nS5v+aXmj/lFVe/+HH3P/36P//9ub///bm///25v//9+j///jp///15f3/8uD4//Tj/P+fZXD/WAAA+VoAAEoAAAAAAAAAAAAAAAAAAAAAWgAAZVkAAP9zJyb/2L7H//jp///25v//9ub///bm///25v//9ub///bn///z4vr/klRd/1YAAP9ZAQH/rHmG//fo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//9+f//6ZwfP9YAAD/VgAA/5ldZ//05Pz/9ub///bm///25v//9ub///bm///25v//+On//8ehsv9pFhj/WQAA/VoAAFwAAAAAAAAAAAAAAAAAAAAAWgAAbVoAAP9YAAD/eC4z/9zA1P/46f//9ub///bm///25v//9ub///fo///hyN3/axwf/1kAAP9YAAD/gDk//+/c9P/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///7Njv/3kwNf9XAAD/WQAA/3AiJv/lzuT/9+j///bm///25v//9ub///bm///46f//0a/B/24fIv9ZAAD/WgAA/1oAAGIAAAAAAAAAAAAAAAAAAAAAWgAAbF0EAP+DOAD/XwoA/4E6Qf/jyt//+On///bm///25v//9ub///jp///kzd3/fjg5/1oAAP9YAAD/cyUp/+nS6f/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///69fs/5heYf9lERH/WQAA/2cUFv/cwNT/+Oj///bm///25v//9ub///jp///avND/dSkt/2UIDP+KITD/XAEC/1oAAGEAAAAAAAAAAAAAAAAAAAAAWgAAYVsBAP+8hgD/q2kH/1oBA/+LSVD/6dPp//fo///25v//9ub///jr/////v//4dHR/2wcHP9XAAD/eS80/+zY7//35///9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/P+//38/P+sf3//WAAA/2saHf/hx93/9+j///bm///25v//+On//+HH3P99Njv/XgMF/7tCYP+5QV//WQAA/FoAAFcAAAAAAAAAAAAAAAAAAAAAWgAATFgAAPmyeQD/+b4o/5wvPv9ZAQL/llhi/+7a8P/35///9ub///jq/////P//1r/A/2UTE/9WAAD/mV5o//Xl/v/25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/L///bx8v+cZmb/VQAA/4ZCSf/w3fX/9+f///bm///46P//59Dm/4dDS/9bAQL/rDhS//1wo/+qN1D/WAAA9loAAEMAAAAAAAAAAAAAAAAAAAAAWgAAMVcAAO2ZWAD//8wf//JxjP+RJTf/WgMD/6FpdP/y4Pb/9+f///bm///56///y6i4/28fI/96LzT/2rzQ//jo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+On//9/G2P97MTb/cSIm/8youv/46P//9ub///fo///t2O7/klJb/1oBAv+gMEb/+Gye//5wo/+TJzn/VwAA51oAACkAAAAAAAAAAAAAAAAAAAAAWwAAFlcAANJ+MgD/9csN//+Hh/7sY5T/hh4s/1wGB/+seYb/9OT6//fn///25v//9eX9/+LJ3v/mz+T/9+f///bm///25v//9ub///bm///25v//9+f///bn///25v//9ub///bm///25v//9ub///bm/v/lzeP/48rf//bm/f/25v//9+f///De9P+cYm3/WQID/5UoO//0aZr//3Gm//JomP95FR//WAAAyloAABEAAAAAAAAAAAAAAAAAAAAAWwAAA1kAAKRmEQD/3rQB//+eZf7/cKn/5V+L/3wXIv9fCwz/t4qY//bm/f/25///9ub///fo///36P//9ub///bm///25v//9ub///bm///36P//8d/2//Ph+P/35///9ub///bm///25v//9ub///bm///36P//9+j///bm///35///9OL5/6hzf/9bBQX/iiAw/+9llf//cab//3Km/9lXf/9jBgn/WQAAmlwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAGJZAAD9tH0A//+8Of7/cqL//3Gm/91Zg/9zERn/YxET/8KZqf/35///9ub///bl///25f//9uX///bl///25f//9uX///jo///iyN7/kE9X/5ldZ//q0+r/+Oj///bl///25f//9uX///bm///25v//9ub///fm///25f3/s4OR/14JCv9/Gib/6GGO//9xpv//cKT//3Gm/605U/9ZAAD7WgAAWgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACRYAADegTYA//TGEv//g4r//2+m//9xpv/TU3n/awwS/2kZHP/Morn/+d////fd///33f//993///fd///33f//+d///+C+2f+BOkH/WAAA/1kBAv+QTln/6cnn//nf///33f//993///fd///33f//993///je//+/j6P/YQ4Q/3YTHf/gXIb//3Gm//9wpP//caX/8WeX/3sXIv9YAADYWgAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAJZAACUXwcA/8mXAP//qlX//2+l//9wpP//caX/yUxv/2UIDP9wICf/16TI//rS///40P//+ND///jQ///60v//36/V/38zPv9cAwT/ojFH/5YpPP9ZAQL/i0JP/+e64v/60v//+ND///nQ///50P//+tL//8qUtP9nFRj/bg4U/9dVff//cqb//3Ck//9wpP//cqb/wUZn/10CA/9aAACLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAA2WAAA6YQ6AP/zwBr//4CP/v9vpv//cKT//nCk/75EZP9gBQf/eSg0/+Cl1v/8xf//+sP///zF///cn87/eio1/1wDBP+sOFL/+m6g//Rpmv+cLUL/WgIC/4g7S//mrN///MX///rD///8xf//1ZfD/24bIv9nCQ7/zU5z//9xpv//cKT//3Ck//9xpf/xZ5f/fxkl/1gAAOVaAAAxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAAADWgAAmVwDAP+2fgD//65L//9xo///cKT//3Cl//xvo/+zPFj/XAME/4Mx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ADtWAACYYgwM3HkwMPiUWVr/qXp7/7SKi/+ziov/qXl6/5NYWf94Ly/4YQwM2lYAAJVWAAA4WwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAAB9XAACSaBYW7ZlhY//Rtrn/8ejr//36/f///////////////////////fr9//Dn6v/PtLf/mF5g/2cUFetWAACOWAAAHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAA7XgYGyYpKSv/XwMP//Pj7///9///++////fr///36///9+v///fr///36///9+v///vv////9///79/v/1bzB/4hGSP9dBQXGWQAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWQAAQ1gAANxvIiL/5NPX///8///9+P///Pf///z3///89////Pf///z3///89////Pf///z3///89////Pf///34/////f//4MzR/2wdHv9ZAADZWAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAADFfCgnXomZv/4AvPP+vgof//ff///z1///89f///PX///z1///89f///PX///v1///89f///PX///z1///89f///PX///z2//+qe37/hCtB/6FJbv9eBQfTWAAALQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAARWQAAtZxjZv/7xfn/vWaZ/4A6Pf/y5vL/+/T///vz///78///+/P///vz///78///+/P///vz///78///+/P///vz///79P//8OPu/300OP/DbKP/+qb3/5hAYf9YAACwWQAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFYAAG56NDP868Pg//+x///XgMD/dykv/+nX5P/78///+vH///rx///68v///PT///31///99f///PT///ry///68f//+vH///vz///l0t7/diYs/9yGyP//rv//6ZTd/3cfLvpWAABoAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAbXgcH0cCYnv//wP///6z//8pzrf96MDT/7d3r//rw///57///+/H///Xo9//XvMn/vZWe/72Vn//Yvcr/9en3//vx///57///+vD//+rY5/94KzH/z3m1//+t////rP//vGWX/1wDBc1YAAAYAAAAAAAAAAAAAAAAAAAAAFUAAGF9ODb88s7r//+u///6pvf/kztZ/5lgZv/47P7/+e3///rv///iy9r/klRa/3MlKP+AOT7/gDk+/3MlKP+UV13/483c//rv///57f//9+r8/5NXXf+YQGH/+6j5//+s///wm+f/eiEx+1UAAFoAAAAAAAAAAAAAAABZAAAEWAAAqap7fP//yv//8Jno/6hPeP91Jiz/27/P//nt///57P//5c/h/4E7QP+MS1H/2b3O//Hh9f/x4fT/2LvL/4pHTv+DPUL/59Lk//ns///57f//1rnI/3MiKP+sVH//8pzr//+r//+mT3b/VwAAo1kAAAMAAAAAAAAAAFoAABpaAADYfzg6/5RCWv97IjP/fTM5/8+tvf/46v//9+n///ru//+te4b/hkFH/+vX6v/57P//9+n///fp///57P//6dTn/4M9Q/+xgIz/++7///fp///46v//yqe2/3swNv98JDT/lTta/30kN/9aAADTWgAAFgAAAAAAAAAAVgAAM2cVFe+kcXT/qHR//8CXp//o0uj/+On///fn///y4ff/2r3R/9W2yf/iyNz/+Oj///bn///25///9uf///bn///46P//4Mba/9W1yP/bvtL/8+L5//fn///46f//59Dm/76VpP+nc3//oGhy/2UQEuxXAAAuAAAAAAAAAABYAABHYw4O+Minrf/67f//+er///fn///25v//+On//72Sov9lEBL/p3F8//fn/v/25v//9ub///bm///25v//9ub///bm///25v3/omp1/2YRE//BmKj/+On///bm///36P//+er///nr//+7j57/YAkK9lgAAEEAAAAAAAAAAFkAAE5dBAD7cCEf/86svv/46f//9ub///bm///15P3/kVJa/1UAAP92KzD/69Xs//fn///25v//9ub///bm///25v//9+f//+rU6/94LTH/VQAA/5JTXP/15f3/9ub///bm///46P//xZ+v/20XG/9eAgP5WQAASAAAAAAAAAAAVAAASXUlAPmeWQH/dyks/9e5zP/46f//9ub///nv///Os7T/ZBAQ/3IlKf/p0+r/9+f///bm///25v//9ub///bm///25v//9un6/8yxsf9mExL/jUxV//Xk/P/25v//+On//8+tv/9zICX/pjNL/3QSGvdUAABDAAAAAAAAAABUAAA2cB8A8eOoHP+fNTn/fDI4/9/F2f/46P//+u///9vEyv9lERH/lVdg//Tj+//25v//9ub///bm///25v//9ub///bm///67///1Lq+/2cVFf+ygpD/+On///jp///Yus3/dygt/6o1Tv/jXon/bQ0T7lQAADEAAAAAAAAAAFYAAB1iDADc1ZwS//Z8gv+SJDj/hD9G/+bP5P/46f//69bt/8GYqP/jyuD/9+f///bm///25v//+Oj///fo///25v//9ub///fn///hx93/wZip/+3Z8P/46v//4Mba/30zOf+dLEH/+m2g/9FSd/9gBAbXVgAAGAAAAAAAAAAAWQAABlgAALCwcwP//5lw/+5jl/+IHi3/jk5W/+zX7P/46f//+Or///fo///25v//9ub///fo///fw9j/4sjd//jo///25v//9ub///fo///56v//+On//+fP5f+FQEf/kSQ2//Npmf//cqf/rDhS/1gAAKpZAAAEAAAAAAAAAAAAAAAAVQAAaoI4AP71qT///3Ol/+dgjf9/GSX/mFxn//HX8//44P//99////ff///54v//0KrB/3QmKv96LzX/2LbN//ni///33///99////jh///t0e3/j05X/4ceLP/uZZT//3Km//Nomf9+GSX9VQAAZAAAAAAAAAAAAAAAAAAAAABXAAAiYAoA2ciLEf//h4f//3Co/99bhf94Fh//pGN5//bJ+P/6zv//+s///86Yuv90ISj/pDFI/5wrQP94Jy//1qLI//vP///6zv//88b0/5pWaf9/GST/52CM//9xpv//cqf/xEhq/18DBdZYAAAeAAAAAAAAAAAAAAAAAAAAAAAAAABWAACBgTcA//GgRP//c6L//3Gm/9ZUe/9zFBz/smiM//q5/P/LhbX/cxsk/6w3Uf/6bqH/92yd/6MwR/92ISz/1I/B//m3+v+nXHv/eBUf/95ahP//cab//3Gl/+9mlf9+GST/VgAAewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHJaAgD/qGQJ//yRcP//b6b//3Gm/8tNcP9zFR//m0Zo/3MYJP+yO1b/+26h//9xpf//caX/+Gye/6czTP93HSv/mUVl/3QUHv/VU3r//3Gm//9xpf/7bqH/ozJJ/1oAAf9aAABrAAAAAAAAAAAAAAAAAAAAAAAAAABbAAACWgAAplkAAP9hCwD/unEa//2FhP//cKf//3Gl/8FGZv9wDhX/ukFf//xwo///cqf//3Gm//9wpP//caX/+m2g/6w4Uf9xDxb/y01w//9xpv//caX//XCj/7U+Wv90EBn/gRgm/1kAAKBbAAABAAAAAAAAAAAAAAAAAAAAAFkAAA1bAQDHXgYA/1cAAP9iDgD/tWQi//mAhP//caf//W+k/91Zgv+7Ql//oC5D/6w3T//fWoT//nCk//9wpP//caX/+m6g/+tjkP/9cKT//3Km//hsnv+wOlX/chEY/8lJbv+zNlf/WgAAwVkAAAsAAAAAAAAAAAAAAAAAAAAAVwAAFmEKANavZxL/jykt/18EB/9bBwD/l0IZ/+Nubf/oYIr/iyEx/2sYNP97Mmz/cyVQ/3ASHv/HSWz/+Wme//honf/5aZ3/+2qf//lpnf/fWIP/kyc5/3cUHf/PUHX//G2i/7w7YP9dAgPRWAAAEwAAAAAAAAAAAAAAAAAAAABWAAAXYQsA2NSJLf/6cpn/z091/5cpPf9uDRT/dBoM/34dGP9vH0T/omji/654//+sdfr/hUCK/3YTIP/ZTHz/5lOJ/99Qgv/LRW//nytE/3AOF/+RJTj/412J//9ypv/9bKH/vTth/14CA9NXAAAUAAAAAAAAAAAAAAAAAAAAAFcAABBdBwDMynUz//92ov//cqf/+22h/+NYiP+zNlj/ZQYM/5Zam//Ss///s4H//614//+ka+L/aRMo/48cMv+SHjb/exIg/mQGCv5WAAD/gioU//Z5h///cKj//3Cl//1sof+1N1n/WwABxlgAAA0AAAAAAAAAAAAAAAAAAAAAWgAABFgAAK2xUzP//3ek//9ypv/5a57/2FF9/5snP/9gAgb/nGOV//v4///Qsv//rXf//6No3v9lDyH5WAAAwFcAAJdWAABpWQAAkVgAAPB8LgD/4Z4l//uHfP//c6X//W2j/6IsR/9XAACnWQAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAVwAAb3gZGP61P1n/qjZQ/4shMf9qChDvWQABrFgAAJ5uHjb8x6bT/8uo/f+ob/H/gTh4/1sBA8VZAAAXAAAAAAAAAABaAAAFWgAASFsBALJsGQDwjTwO/6s/Rf+yO1j/cxAZ/FcAAGkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABbAAASWAAAgFgAALJXAACgVQAAdFYAADdZAAAIWgAAE1kAAJ9mEST2dihT/20cO/1cBAjSWQAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAClUAADlUAAB1VwAAoFgAALJZAAB9WwAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAABWQAABVoAAAIAAAAAAAAAAAAAAAAAAAAAWgAADlgAAFVXAACGVwAAcVkAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAACWQAABVoAAAEAAAAAAAAAAAAAAAAAAAAA//gf///AA///AAD//gAAf/wAAD/4AAAf8AAAD/AAAA/gAAAH4AAAB8AAAAPAAAADwAAAA8AAAAPAAAADwAAAA8AAAAPAAAADwAAAA+AAAAfgAAAH4AAAD/AAAA/gAAAH4AAAB+AAAAfgAAAH4AAAB+AAEAfwAHwP8eD/n//7//8oAAAAEAAAACAAAAABACAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEkAACBrHBx4iEdIwZlgYeGYYGHhiEdHwGsbG3dJAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAl8PD1GaYmPP0be6/O/k6P/48vf/+PL3/+/k6P/Rtbn8mGBizl4NDk8LAAACAAAAAAAAAAAAAAAAAAAAAGkaGlqEOkLs177E///8///9+P///Pf///z3///9+P////3//9W6wf+EMEHraBAaVwAAAAAAAAAAAAAAAFMAAC2mZnbd04e7/72QnP/89f///PT///nw/P/58P3//PT///z1//+7jZr/1H29/6RNc9tRAAArAAAAAAAAAAB8NDSN5KjV/895tP/BmKX/+vD//9S2w/+vgIn/r4CJ/9S3xP/68P//v5Si/9F7uP/ijtP/eiEyigAAAABFAAAYhD1Bz7xzmf+raoH/69jq/9/G1v+tfIf/4cjb/+HI2/+te4b/4MfY/+rW6P+raYD/vWiZ/4MsQM1DAAAWUQAAM4tLUOnPrb//7trw/+HH2/+xgY7/6tTp//jp///46f//6dPo/7B/jf/iyd7/7dnv/82qvf+HQ0rnUQAAMFgAADqBNRftxp6p//rr///Mq7j/eDE0/+jR5//35///9+f//+/d8v+ISEv/vpSk//nr///Dlab/gSMt7FcAADdMAAAoploR4bNVT//Lprn/6NTk/7SGk//x3/b/+On///fo///36P//wZqm/93B1P/IobL/tUhj/6YzS99JAAAmIgAAC5FFCbjoemn/rUhj/9KvxP/55f//9uH8/8Wbrf/In7L/9uL9//jj///Pqr7/sElh/+lhj/+PJTW1HAAACgAAAABoGABlynA9/fBqkP+qSWL/2aDN/8KBo/+0RGD/skRf/8WFqf/Xncn/q0hh//JnmP/HS238ZgkNYgAAAAAAAAAAVAAAUHYkB/rjdWj/6mOP/6I6Vf+2QmD/92uc//hsn/+3RGT/ozpV/+1kk//iXYj/iB4t+lwBAk0AAAAAAAAAAGcSAHF8IxH/hCkX/9RgZv/HSmz/mTZg/6c9ZP/pYI7/+Wmd/+5ikv/UUnr/rThT/7s+YP9sChFuAAAAAAAAAAByIABz2Gte/9VSe/+hMD//hjNQ/69/5/+YW8P/lipJ/7U2WPmOITP8pDs9//RsmP/UUHr/agkQcAAAAAAAAAAAYw0ATbNETvXMTXH5mCY71n4zSN7EoN7/mVq8/mUPIKNaAABIVAAAdpNAFdfMXF35rTZS9GADBUoAAAAAAAAAAFcAAA1jBwldYAUHWkkAACBdBw1DciM/u2sYMqFYAAAeAAAAAFYAAAFOAQAiYAgFWmMGCVxXAAANAAAAAPw/AADwDwAA4AcAAMADAACAAQAAgAEAAIABAACAAQAAgAEAAIABAADAAwAAwAMAAMADAADAAwAAwGMAAPz/AAA=
// @license      GPL-3.0
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.meta.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Card-Badge.user.js
// @match        https://study.migaku.com/*
// @noframes
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// Migaku Card Badge. Copyright (C) 2026 final-cymbal contributors.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts

(() => {
  'use strict';
  // The dot describes recent performance. The two numbers count all graded attempts.
  const EASY = 0.85, HARD_BELOW = 0.70, MIN_ATTEMPTS = 5;
  const page = window;
  const hostId = 'mgk-review-badge';
  if (document.getElementById(hostId)) return;

  // Access the active study store only. Text matching would mix up similar cards.
  function studyStore() {
    try {
      const app = page.document.getElementById('app')?.__vue_app__;
      return app?.config?.globalProperties?.$pinia?._s?.get('study');
    } catch { return null; }
  }

  function cardId(value) {
    if (typeof value === 'number' && !Number.isSafeInteger(value)) return null;
    return /^-?\d+$/.test(String(value)) ? String(value) : null;
  }

  function studyDay() {
    const d = new Date();
    if (d.getHours() < 4) d.setDate(d.getDate() - 1);
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2020, 0, 1)) / 86400000);
  }

  // Read only the first saved SRS database, just as Migaku Custom Stats does.
  // Never create a database on a device which has not synced yet.
  function readSnapshot() {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('srs');
      open.onupgradeneeded = () => open.transaction.abort();
      open.onblocked = open.onerror = () => reject(new Error('sync'));
      open.onsuccess = () => {
        const db = open.result;
        try {
          const tx = db.transaction('data', 'readonly');
          const q = tx.objectStore('data').getAll(undefined, 1);
          tx.onabort = () => reject(new Error('sync'));
          tx.oncomplete = () => {
            const data = q.result[0]?.data;
            if (data instanceof Uint8Array && data.byteLength) resolve(data);
            else if (data instanceof ArrayBuffer && data.byteLength) resolve(new Uint8Array(data));
            else reject(new Error('sync'));
          };
        } catch { reject(new Error('sync')); }
        finally { db.close(); }
      };
    });
  }

  // Only Collection requests a text index. The worker exits after each snapshot.
  function workerMain() {
    function collectionIndex(db, lang) {
      const columns = table => new Set((db.exec('PRAGMA table_info(' + table + ')')[0]?.values || [])
        .map(row => String(row[1]).toLowerCase()));
      const card = columns('card'), word = columns('CardWordRelation'), deckColumns = columns('deck');
      const courseDeck = deckColumns.has('learningmaterialid') ? 'COALESCE(d.learningMaterialId,0) != 0' : '0';
      const field = (name, fallback = "''") => card.has(name.toLowerCase()) ? 'c."' + name + '"' : fallback;
      const words = ['cardid','dictform'].every(key => word.has(key));
      const relation = (name, fallback = "''") => word.has(name.toLowerCase()) ? name : fallback;
      const includeWords = words && lang === 'ja';
      const text = ['targetWord','primary','title','sentence','secondary','pronunciation']
        .filter(key => card.has(key.toLowerCase())).map(key => 'substr(' + field(key) + ',1,500)');
      const sql = `
        SELECT CAST(c.id AS TEXT), CAST(d.id AS TEXT), d.name, d.lang, ${field('suspended', '0')},
               ${field('relatedLessonId',field('lessonId'))}, ${courseDeck}, ${words ? 'w.terms' : "''"},
               ${includeWords ? 'w.relations' : "''"}${text.length ? ',' + text.join(',') : ''}
        FROM card c JOIN deck d ON d.id = c.deckId
        ${words ? `LEFT JOIN (
          SELECT cardId, substr(group_concat(dictForm ${word.has('secondary') ? "|| ' ' || COALESCE(secondary,'')" : ''}, ' · '),1,1000) AS terms
            ${includeWords ? `, json_group_array(json_array(dictForm,${relation('secondary')},
              ${relation('partOfSpeech')},${relation('isTargetWord','0')})) AS relations` : ''}
          FROM CardWordRelation WHERE ${relation('del','0')} = 0 AND ${relation('seedDel','0')} = 0
            ${includeWords && word.has('language') ? "AND language = 'ja'" : ''}
          GROUP BY cardId
        ) w ON c.id = w.cardId` : ''}
        WHERE c.del = 0 AND d.del = 0 AND ${field('seedDel','0')} = 0
          ${deckColumns.has('seeddel') ? 'AND d.seedDel = 0' : ''}
          AND (? = '' OR d.lang = ?)`;
      const result = db.exec(sql, [lang, lang])[0]?.values || [];
      // A missing table/column means tracking is unavailable, not zero tracked words.
      let tracked;
      if (includeWords && word.has('istargetword') && word.has('secondary')) {
        const list = columns('WordList');
        if (['dictform','secondary','language','tracked','del'].every(k=>list.has(k))) {
          tracked = db.exec(`SELECT dictForm,secondary,${list.has('hascard') ? 'MAX(hasCard)' : '0'}
            FROM WordList WHERE tracked=1 AND language='ja' AND del=0 GROUP BY dictForm,secondary`)[0]?.values || [];
        }
      }
      const index = new Map(result.map(([id, deck, name, language, suspended, lesson, course, terms, relations, ...fields]) =>
        [id, { deck, name, language, suspended:!!suspended, course:!!course || !!Number(lesson), lesson:Number(lesson) || null,
          terms:terms || '', relations, fields:fields.filter(f => typeof f === 'string' && f.trim()) }]));
      return {index,tracked};
    }

    self.onmessage = async ({ data: {bytes: data, wasmBinary, collection, lang} }) => {
      let db, step = 'unpack';
      try {
        let bytes = data;
        if (bytes[0] !== 83 || bytes[1] !== 81) {
          const format = bytes[0] === 31 && bytes[1] === 139 ? 'gzip' : 'deflate';
          const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream(format));
          bytes = new Uint8Array(await new Response(stream).arrayBuffer());
        }
        step = 'sqlite';
        const SQL = await initSqlJs({wasmBinary});
        db = new SQL.Database(bytes);
        db.run('PRAGMA query_only = ON');
        step = 'schema';
        const cols = new Set(db.exec('PRAGMA table_info(review)')[0].values.map(r => String(r[1]).toLowerCase()));
        const time = ['created', 'timestamp', 'reviewtime'].find(k => cols.has(k));
        const tie = cols.has('id') ? 'id' : 'rowid';
        const order = ['day', time, tie].filter(Boolean).join(', ');
        const rows = db.exec(`
          WITH graded AS (
            SELECT cardId, day, type FROM review
            WHERE del = 0 AND type IN (1, 2)
            ORDER BY ${order}
          ), stats AS (
            SELECT cardId,
              SUM(type = 2) AS passes, SUM(type = 1) AS fails,
              MAX(CASE WHEN type = 1 THEN day END) AS lastFail,
              substr(group_concat(type, ''), -10) AS recent
            FROM graded GROUP BY cardId
          )
          SELECT CAST(c.id AS TEXT), c.interval, COALESCE(s.passes, 0), COALESCE(s.fails, 0),
                 s.lastFail, COALESCE(s.recent, '')
          FROM card c LEFT JOIN stats s ON c.id = s.cardId WHERE c.del = 0
        `)[0]?.values || [];
        if (collection) {
          const {index,tracked} = collectionIndex(db, lang);
          const reviewed=[], fresh=[];
          for (const row of rows) {
            const id=row[0], meta=index.get(id);
            if (!meta) continue;
            if (row[2] || row[3]) {
              row.push(meta);
              reviewed.push(row);
            } else if (tracked && meta.relations) {
              // No history yet. Keep links for coverage without populating the review table.
              fresh.push({id,meta});
            }
          }
          self.postMessage({rows:reviewed,tracked,fresh});
        } else self.postMessage({ rows });
      } catch { self.postMessage({ error: step }); }
      finally { db?.close(); self.close(); }
    };
  }

  async function embeddedSql() {
    const pack = sqlitePackage();
    const binary = atob(pack.data);
    const bytes = new Uint8Array(binary.length);
    for (let i=0; i<binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const decoded = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const lib = await new Response(decoded).arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',lib));
    if (Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !==
        pack.digest) throw new Error('library');
    return {lib:lib.slice(0,pack.offset), wasmBinary:lib.slice(pack.offset)};
  }

  async function load(session) {
    let url, timer;
    try {
      const bytes = await readSnapshot();
      if (session !== active) return;
      const {lib,wasmBinary} = await embeddedSql();
      if (session !== active) return;
      const code = new Blob([lib, '\n;(', workerMain.toString(), ')();'], {type: 'text/javascript'});
      url = URL.createObjectURL(code);
      const {rows,tracked,fresh} = await new Promise((resolve, reject) => {
        const worker = session.worker = new Worker(url);
        session.cancel = () => reject(new Error('cancelled'));
        timer = setTimeout(() => reject(new Error('timeout')), 45000);
        worker.onerror = () => reject(new Error('worker'));
        worker.onmessage = e => e.data.error ? reject(new Error(e.data.error)) : resolve(e.data);
        worker.postMessage({bytes,wasmBinary,collection:!!session.collection,lang:session.lang}, [bytes.buffer,wasmBinary]);
      });
      if (session !== active) return;
      if (tracked) {
        session.tracked = new Map(tracked.map(pair=>[wordKey(pair[0],pair[1]),pair]));
        session.fresh = fresh;
      }
      if (session.collection) session.items = rows.map(cardRow);
      else session.cards = new Map(rows.map(row => [row[0], row]));
    } catch (e) {
      if (session !== active) return;
      session.error = ['sync', 'unpack', 'sqlite', 'schema', 'library', 'timeout', 'worker'].includes(e.message) ? e.message : 'load';
    } finally {
      clearTimeout(timer);
      session.worker?.terminate();
      session.worker = session.cancel = null;
      if (url) URL.revokeObjectURL(url);
      if (session === active) schedule();
    }
  }

  function summary(row, history, start, today, currentInterval) {
    let [id, interval, yes, no, lastFail, recent] = row;
    let changed = false;
    // The local snapshot predates these in-session grades. Replaying only
    // post-snapshot entries handles Undo without modifying any Migaku data.
    for (let i = start; i < history.length; i++) {
      const entry = history[i];
      if (!entry || String(entry.cardId) !== id || !['REVIEW', 'LAPSE'].includes(entry.type)) continue;
      if (entry.result === 'PASS') { yes++; recent += '2'; }
      else if (entry.result === 'FAIL') { no++; recent += '1'; lastFail = today; }
      else continue;
      changed = true;
    }
    recent = recent.slice(-10);
    if (Number.isFinite(currentInterval)) interval = currentInterval;
    else if (changed) interval = null;
    const rate = recent.split('2').length - 1;
    const ratio = rate / Math.max(1, recent.length);
    const level = recent.length < MIN_ATTEMPTS ? 'neutral' : ratio >= EASY ? 'easy' : ratio < HARD_BELOW ? 'hard' : 'medium';
    const label = { neutral: recent.length ? 'Early days' : 'New', easy: 'Easy', medium: 'Moderate', hard: 'Hard' }[level];
    const total = yes + no;
    const days = lastFail === null ? null : Math.max(0, today - lastFail);
    const miss = days === null ? 'Never' : days === 0 ? 'Today' : days === 1 ? 'Yesterday' : days + ' days ago';
    const gap = !(interval > 0) ? '—' : interval < 1 ? '< 1 day' : Math.round(interval) === 1 ? '1 day' : Math.round(interval) + ' days';
    const pct = total ? Math.round(100 * yes / total) + '%' : '—';
    return { level, label, yes, no, recent, rate, miss, gap, pct };
  }

  const host = document.createElement('div');
  host.id = hostId;
  // A shadow root keeps the page's styles and the badge's styles independent.
  const ui = host.attachShadow({mode:'open'});
  ui.innerHTML = `
    <style>
      :host {
        all:initial; position:fixed !important; z-index:40 !important; display:block; width:max-content; height:max-content;
        font: 500 13px/1.35 Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums;
        color:#f8f8ff; user-select:none; --yes:#54e2b9; --no:#ff849a; --dot:#acafc9;
        --muted:#bcbfd8; --border:1px solid #ffffff24;
      }
      :host([data-level=easy]) { --dot:var(--yes) }
      :host([data-level=medium]) { --dot:#ffc675 }
      :host([data-level=hard]) { --dot:var(--no) }

      button { appearance:none; border:var(--border); background:#10132df2; color:inherit; font:inherit;
        font-size:12px; font-weight:650; border-radius:20px; cursor:pointer; padding:0 10px;
        display:flex; align-items:center; gap:7px; height:27px; box-shadow:0 2px 6px #05061a14;
        white-space:nowrap; touch-action:manipulation; }
      button:hover { border-color:#ffffff55 }
      button:focus-visible { outline:2px solid #afaaff; outline-offset:2px }
      .light { display:block; width:8px; height:8px; border-radius:50%; background:var(--dot) }
      .counts { display:flex; align-items:center; gap:4px }
      .divider { height:11px; width:1px; background:#ffffff30; margin:0 3px }
      .check,.cross { font:bold 13px/1 Arial,sans-serif }
      .check { color:var(--yes) } .cross { color:var(--no) }
      aside { display:none; position:absolute; top:100%; padding-top:7px; right:0; width:min(240px,calc(100vw - 60px)) }
      :host([data-open]) aside {display:block}
      :host([data-outside]) aside {right:auto; left:100%; top:0; padding:0 0 0 24px; box-sizing:content-box}
      section { border-radius:16px; border:var(--border); background:#121530; box-shadow:0 9px 26px #05061a4d; padding:14px 15px }
      header,.line,.legend { display:flex; justify-content:space-between; align-items:center; gap:8px }
      header { margin-bottom:11px; font-weight:700; font-size:14px }
      strong { color:var(--dot); font-size:12px }
      .line { color:var(--muted); margin:5px 0; font-size:12px }
      b { color:#fff; font-weight:600 }
      .legend { border-top:var(--border); margin-top:12px; padding-top:10px; color:var(--muted); font-size:11px }
      .marks { display:flex; gap:4px; margin-top:8px }
      .marks span { width:17px; height:17px; border-radius:50%; display:grid; place-items:center;
        background:#54e2b91f; font:bold 11px/1 Arial,sans-serif; color:var(--yes) }
      .marks .miss { background:#ff849a22; color:var(--no) }
      p { font-size:11px; line-height:1.45; color:var(--muted); margin:9px 0 0 }
      [hidden] {display:none!important}
      @media(max-width:620px) {

        button {height:24px; padding:0 8px; font-size:11px; gap:5px}
      }
    </style>
    <button type="button" aria-expanded="false" aria-controls="details">
      <span class="light"></span>
      <span class="counts"><span class="check">✓</span><span id="yes"></span><span class="divider"></span><span class="cross">✕</span><span id="no"></span></span>
      <span id="status" hidden></span>
    </button>
    <aside id="details"><section>
      <header>Card history <strong id="level"></strong></header>
      <div id="stats">
        <div class="line">Pass rate <b id="pct"></b></div>
        <div class="line">Interval <b id="gap"></b></div>
        <div class="line">Last miss <b id="miss"></b></div>
        <div id="trail">
          <div class="legend"><span id="recent"></span><span>Latest →</span></div>
          <div class="marks" aria-hidden="true"></div>
        </div>
      </div>
      <p></p>
    </section></aside>`;
  const el = selector => ui.querySelector(selector);
  const button = el('button');
  let pinned = false, closeTimer, retry = false;
  function showDetails(visible) {
    clearTimeout(closeTimer);
    if (visible && host.isConnected) {
      // Prefer the empty margin on wide screens. Check for clipping containers.
      const bounds = host.getBoundingClientRect();
      let edge = document.documentElement.clientWidth;
      for (let n = host.parentElement; n && n !== document.body; n = n.parentElement) {
        if (getComputedStyle(n).overflowX !== 'visible') edge = Math.min(edge, n.getBoundingClientRect().right);
      }
      host.toggleAttribute('data-outside', edge - bounds.right >= 280);
    }
    host.toggleAttribute('data-open', visible);
    button.setAttribute('aria-expanded', String(visible));
  }
  function dismiss() { pinned = false; showDetails(false); }
  host.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showDetails(true); });
  host.addEventListener('pointerleave', () => {
    if (!pinned) closeTimer = setTimeout(dismiss, 115);
  });
  document.addEventListener('pointerdown', e => {
    if (host.hasAttribute('data-open') && !e.composedPath().includes(host)) dismiss();
  }, true);
  // Do not turn a tap on the badge into a card flip or swipe.
  for (const type of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','dblclick']) {
    host.addEventListener(type, e => e.stopPropagation());
  }
  button.addEventListener('focus', () => { if (button.matches(':focus-visible')) showDetails(true); });
  button.addEventListener('blur', () => { if (!pinned || button.matches(':focus-visible')) dismiss(); });
  button.addEventListener('click', e => {
    if (retry) { reset(); schedule(); return; }
    pinned = !pinned;
    showDetails(pinned);
    if (e.detail) button.blur();
  });
  button.addEventListener('keydown', e => {
    if (e.key === 'Tab') dismiss();
    if (e.key === 'Escape') { e.stopPropagation(); dismiss(); button.blur(); }
    if (e.key === 'Enter' || e.key === ' ') e.stopPropagation();
  });

  function draw(info, status, message) {
    retry = !info && status !== '…';
    host.dataset.level = info?.level || 'neutral';
    el('.counts').hidden = !info;
    el('#stats').hidden = !info;
    el('#status').hidden = !!info;
    el('#status').textContent = status || '';
    el('#level').textContent = info?.label || '';
    if (!info) {
      el('p').textContent = message;
      button.setAttribute('aria-label', message);
      return;
    }
    for (const field of ['yes','no','pct','gap','miss']) el('#' + field).textContent = info[field];
    const n = info.recent.length;
    el('#trail').hidden = !n;
    el('#recent').textContent = info.rate + ' of last ' + n + ' passed';
    el('.marks').replaceChildren(...Array.from(info.recent, result => {
      const mark = document.createElement('span');
      mark.textContent = result === '2' ? '✓' : '✕';
      if (result !== '2') mark.className = 'miss';
      return mark;
    }));
    el('p').textContent = n < MIN_ATTEMPTS ? 'Difficulty appears after ' + MIN_ATTEMPTS + ' graded attempts.' :
      'Totals include retries. The dot uses the last ' + n + ' graded attempts.';
    button.setAttribute('aria-label', info.label + '. ' + info.yes + ' passed, ' + info.no + ' failed. Show card history.');
  }
  // Optional title enrichment uses the same already-loaded module as Collection.
  // Never send card contents to a remote service. SQL-only results stay usable
  // if the site changes its search interface or disallows page scripts.
  // Run only inside the active app. Safari may have dropped the initial
  // resource timing entries by the time a user opens a long study session.
  async function studyModule() {
    if (location.origin !== 'https://study.migaku.com') return;
    const valid = /^https:\/\/study\.migaku\.com\/assets\/ApiWeb-[\w-]+\.js$/;
    const links = Array.from(document.querySelectorAll('link[rel="modulepreload"]'), el => el.href);
    const url = [...(performance.getEntriesByType?.('resource') || []).map(e => e.name),...links]
      .reverse().find(x => valid.test(x));
    if (url) return url;
    // Use the import table of this page's own hashed build, never a hard-coded release.
    const main = Array.from(document.scripts, s => s.src).find(x =>
      /^https:\/\/study\.migaku\.com\/assets\/index-[\w-]+\.js$/.test(x));
    if (!main) return;
    const response = await fetch(main,{cache:'force-cache',mode:'same-origin',redirect:'error'});
    if (!response.ok || !response.body) return;
    const reader = response.body.getReader(), decoder = new TextDecoder();
    let prefix = '';
    try {
      while (prefix.length < 16384) {
        const {value,done} = await reader.read();
        if (done) break;
        prefix += decoder.decode(value.subarray(0,16384),{stream:true});
        const asset = prefix.match(/['"](?:\.\/|\/?assets\/)(ApiWeb-[\w-]+\.js)['"]/);
        if (asset) return new URL(asset[1],main).href;
      }
    } finally { reader.cancel().catch(() => {}); }
  }
  function studyScript(action) {
    return '(()=>{' + studyModule.toString() + ';(' + action.toString() + ')(document.currentScript)})()';
  }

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
        byKey.set(identity(record),record.tracked);
      }
      for (const w of list) {
        const key=identity(w);
        if (!byKey.has(key)) throw new Error('Missing word');
        w.tracked=byKey.get(key);
      }
    }
    async function resolve(api, input, valid, paint=()=>{}) {
      const changed = {error:'The card has changed. Open the picker again.'};
      if (!valid()) return changed;
      if (!input.word) {
        try { await readFlags(api,words); }
        catch { return {error:'Could not read tracking from Migaku. Reopen Track after Migaku has loaded.'}; }
        if (!valid()) return changed;
        if (input.summary) return {count:words.filter(w=>w.tracked).length};
        paint();
        return {words};
      }
      const match = words.find(w=>w.dictForm===input.word.dictForm && w.secondary===input.word.secondary &&
        w.partOfSpeech===input.word.partOfSpeech && !!w.individual===!!input.word.individual);
      if (!match) return changed;
      // Re-check the precise token after confirmation. A dictionary action in
      // the meantime may already have tracked it. Never toggle or double-save.
      await readFlags(api,[match]);
      if (!valid()) return changed;
      if (match.tracked) { paint(); return {ok:true}; }
      const saved = await api.WordListMgr_setTracked({...entry(match),language:'ja',tracked:true});
      if (saved===false || saved?.isSuccess===false) throw new Error('Save failed');

      // Follow Migaku's own dictionary action. Give offline devices a bounded
      // wait, and report a local save separately from a completed sync.
      let timer, syncPending=true;
      try {
        const result = await Promise.race([
          api.Syncer_pushSync(),
          new Promise(resolve=>{timer=setTimeout(()=>resolve(false),3000);})
        ]);
        syncPending = result===false || result?.isSuccess===false;
      } catch { /* A local read still tells us if Migaku saved the change. */ }
      finally { clearTimeout(timer); }
      await readFlags(api,[match]);
      if (!match.tracked) return {error:'Migaku still lists this word as untracked. Reopen Track after syncing.'};
      paint();
      return {ok:true,syncPending};
    }
    return {words,add,parse,individuals,resolve};
  }

  function wordRequest(action,data,signal) {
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
      },10000);
      channel.addEventListener('mpkt-words',event=>{
        try { finish(JSON.parse(event.detail)); }
        catch { finish({error:'Could not read the card.'}); }
      },{once:true});
      try {
        channel.textContent='(()=>{'+studyModule.toString()+';'+trackingWords.toString()+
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
      #choices button[data-tracked=true]{background:#163f46;color:#d4fff0;border-color:#469f91;opacity:1;cursor:default}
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
    const done = button(header,'Done',()=>dialog.close());
    dialog.oncancel = event => { if (done.disabled) event.preventDefault(); };
    const sentence=createElement('div');
    sentence.id='sentence'; sentence.hidden=true;
    dialog.append(header,sentence,status,choices,body);
    root.append(dialog);
    for (const kind of ['keydown','keyup','keypress','pointerdown','click','touchstart','touchend']) {
      root.addEventListener(kind,e=>e.stopPropagation());
    }
    dialog.addEventListener('close',()=>{
      done.disabled=false;
      body.replaceChildren(); choices.replaceChildren(); status.textContent='';
      sentence.hidden=true; sentence.textContent='';
    });
    function showTracking(options,valid,save,onCount=()=>{}) {
      const update=()=>onCount(options.filter(w=>w.tracked).length);
      update();
      if (!options.length) {
        status.textContent='No dictionary words found here.';
        return;
      }
      const trackedCount=options.filter(w=>w.tracked).length;
      status.textContent=trackedCount===options.length ? 'Everything shown is already tracked.' :
        (trackedCount ? trackedCount + ' already tracked. ' : '') + 'Choose a word or kanji to track.';
      let selection=0;
      function showTracked(btn) {
        btn.dataset.tracked='true';
        btn.setAttribute('aria-pressed','false');
        btn.disabled=true;
        btn.append(createElement('small','flag','✓ Tracked'));
      }
      let pending = false;
      async function select(word,btn) {
        if (!valid() || pending) return;
        const token = ++selection;
        const {dictForm,secondary} = word;
        for (const b of choices.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b===btn));
        body.replaceChildren();
        const label = dictForm + (secondary && secondary!==dictForm ? ' · ' + secondary : '');
        if (word.tracked) return;
        status.textContent = 'Track ' + label + ' in Migaku?';
        const confirm = button(body,'Track ' + label,async b=>{
          if (!valid() || pending || token!==selection) return;
          pending=done.disabled=b.disabled=true;
          b.textContent='Saving ' + dictForm + '…';
          status.textContent='Checking Migaku’s word list…';
          const answer = await save(word);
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
      // Suggest only an unambiguous target. Selection never writes to Migaku.
      const targets=options.filter(w=>w.target && !w.individual);
      const suggested=targets.length===1 && !targets[0].tracked ? targets[0] : null;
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
      const {id,deck,path}=input;
      const valid=()=>!channel.dataset.cancel && location.pathname===path &&
        /^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(path) &&
        !!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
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
      const c=hit?.card, course=hit ? hit.type==='CourseCard' : input.course;
      const accessible=x=>x && !x.del && !x.seedDel && !x.isLocked &&
        (x.deckId==null || String(x.deckId)===String(deck)) && (!x.language || x.language==='ja');
      if (!valid()) return unavailable('Collection changed. Reopen Track.');
      if ((hit && (!accessible(c) || hit.isLocked)) || (course && !c?.isSample && user?.isFreeTrial))
        return unavailable('Migaku reports a locked, removed or moved card.');
      if ((input.course && !course) || (hit && !course && hit.type!=='CustomCard'))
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
      if (!words.length) return reply({error:'No Japanese dictionary words found on this card.'});
      await individuals(api);
      const stamp=JSON.stringify([id,deck,course,[...targets],[...sentences]]);
      if (!valid() || (input.word && stamp!==input.stamp)) return unavailable('The card changed. Reopen Track.');
      const result=await resolve(api,input,valid);
      reply(input.word ? result : {...result,stamp,sentence:[...sentences].join('\n')});
    } catch { reply({error:'Could not verify this card or its tracking. Refresh Card stats and try again.'}); }
  }

  async function collectionTitles(channel) {
    const send = rows => channel.dispatchEvent(new CustomEvent('mgk-titles', {detail:JSON.stringify(rows)}));
    try {
      const url = await studyModule();
      if (!url || !document.getElementById('app')?.__vue_app__) return;
      const {default: api} = await import(url);
      const lang = channel.dataset.lang;
      const user = document.getElementById('app').__vue_app__.config?.globalProperties?.$pinia?._s?.get('user');
      const one = channel.dataset.cardId;
      // Course summaries contain the titles, lesson mapping and lock state
      // missing from many SearchResultCard rows. Read once per reviewed deck.
      const decks=one ? (channel.dataset.course==='yes' ? [channel.dataset.deck] : []) :
        JSON.parse(channel.dataset.decks || '[]');
      for (const value of decks) {
        const deck=Number(value);
        if (!Number.isSafeInteger(deck) || !deck || channel.dataset.stop) continue;
        try {
          const items=await api.DeckMgr_getCourseItemsSummary({id:deck});
          if (channel.dataset.stop) return;
          const rows=[], lockedLessons=new Set();
          let lesson;
          for (const row of items || []) {
            if (row.isLesson || row.lesson) {
              lesson=row.lesson?.id ?? row.id;
              if (row.isLocked || row.lesson?.isLocked) lockedLessons.add(String(lesson));
              continue;
            }
            const c=row.card;
            if (!c || (c.deckId!=null && Number(c.deckId)!==deck)) continue;
            const id=String(c.id ?? c.cardId);
            if (one && id!==one) continue;
            const related=c.relatedLessonId || c.lessonId || row.lessonIdForCard || lesson;
            if (row.isLocked || c.isLocked || c.del || c.seedDel || lockedLessons.has(String(related)) ||
                (user?.isFreeTrial && !c.isSample)) {
              rows.push([id,true,null,null,deck]);
            } else if (c.isLocked===false || c.isLocked===0 || c.isSample || user?.isFreeTrial===false) {
              rows.push([id,true,[c.title,c.subtitle].filter(x=>typeof x==='string'),related,deck]);
            }
          }
          if (rows.length) {
            send(rows);
            if (one) return;
          }
        } catch { /* Search and exact card lookup remain available. */ }
      }
      const limit = 500;
      for (let offset = 0; offset < 100000 && !channel.dataset.stop; offset += limit) {
        const hits = await api.CardMgr_search({query:'', queryField:'', kind:one ? 'CARD_IDS' : 'ALL',
                                               ...(one ? {cardIds:[Number(one)]} : {}), deckIds:[],
                                               typeIds:[], offset, limit, lang});
        if (!Array.isArray(hits) || channel.dataset.stop) return;
        const rows = [];
        for (const hit of hits) {
          const c = hit?.card;
          if (!c || !['CustomCard','CourseCard'].includes(hit.type)) continue;
          const cid = String(c.cardId ?? c.id);
          if (one && cid !== one) continue;
          const course = hit.type === 'CourseCard';
          // Mirror Collection's sample/free-trial check. An unknown access state
          // is not sufficient to open a non-sample course item.
          const allowed = c.isSample || (!user?.isFreeTrial &&
            (c.isLocked === false || c.isLocked === 0 || (user?.isFreeTrial === false && user.subscriptionTierInitialized !== false)));
          if (hit.isLocked || c.isLocked || c.del || c.seedDel || (course && user?.isFreeTrial && !c.isSample)) {
            rows.push([cid,course,null,null,c.deckId]);
            continue;
          }
          // An uninitialized account or missing flag is not an explicit lock.
          if (course && !allowed) continue;
          const values = [c.targetWord, c.primary, c.secondary].filter(v => typeof v === 'string').map(v => v.slice(0,500));
          rows.push([cid,course,values,c.relatedLessonId || c.lessonId,c.deckId]);
        }
        send(rows);
        if (one || hits.length < limit) return;
        await new Promise(resolve => setTimeout(resolve, 25));
      }
    } catch { /* Local word relations, deck and card ID remain available. */ }
  }

  const finder = document.createElement('div');
  finder.id = 'mgk-card-finder';
  const panel = finder.attachShadow({mode:'open'});
  panel.innerHTML = `
    <style>
      :host{all:initial;color-scheme:dark;font:14px/1.45 system-ui,sans-serif;color:#f8f8ff}
      *{box-sizing:border-box}
      button,select,input{font:inherit;color:inherit;background:#26294f;border:1px solid #444873;border-radius:9px;padding:8px 12px}
      button{cursor:pointer;font-weight:600}
      button:hover:not(:disabled),button[aria-pressed=true]{background:#44447a}
      button[aria-pressed=true]{border-color:#a29aff}
      button:disabled{opacity:.42;cursor:default}
      :focus-visible{outline:2px solid #b8acff;outline-offset:1px}
      #launch[hidden]{display:none!important}
      #launch{position:fixed;right:22px;bottom:88px;z-index:1020;border-radius:30px;padding:10px 17px;
        background:#242548;box-shadow:0 6px 20px #0005;color:#fff;display:flex;align-items:center;gap:8px}
      svg{color:#61e5c4}
      dialog{background:#161733;color:inherit;border:1px solid #3b3e67;border-radius:20px;
        box-shadow:0 20px 70px #0007;width:min(1080px,96vw);max-width:96vw;
        height:min(820px,93dvh);max-height:93dvh;padding:0;margin:auto;overflow:auto}
      dialog[open]{display:flex;flex-direction:column}
      dialog::backdrop{background:#06031bc9}
      header,footer,.row{display:flex;gap:9px;align-items:center;flex-wrap:wrap}
      header{padding:18px 22px 10px}
      h2{margin:0 auto 0 0;font-size:21px;letter-spacing:-.4px}
      #close{font-size:22px;line-height:1;height:38px;width:38px;padding:0}
      .filters{padding:4px 22px 12px;display:grid;gap:11px}
      #search{flex:2;min-width:170px} #deck{flex:1;min-width:126px;max-width:100%}
      label{font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px;color:#d0d2f2}
      input[type=number]{width:72px;padding:6px 7px} input[type=checkbox]{accent-color:#ada4ff}
      p,small,#count{color:#b4b8dd;font-size:13px;margin:0}
      .list{overflow:auto;flex:1;min-height:145px;border-block:1px solid #34365b;overscroll-behavior:contain}
      table{border-collapse:separate;border-spacing:0;width:100%;font-variant-numeric:tabular-nums}
      th,td{text-align:right;white-space:nowrap;padding:11px 13px}
      th{position:sticky;top:0;background:#24264b;z-index:1;font-size:13px;color:#ccceee}
      th:first-child,td:first-child{text-align:left;padding-left:22px}
      th:last-child,td:last-child{padding-right:22px}
      th button{background:transparent;padding:4px;border:none}
      th[aria-sort] button{color:#fff;background:#46497b;padding-inline:8px}
      td{border-bottom:1px solid #2c2e50}
      td:first-child{max-width:clamp(195px,29vw,375px);white-space:normal;overflow-wrap:anywhere}
      .card-actions{display:flex;align-items:center;gap:6px;justify-content:space-between}
      .card-actions .open-card{min-width:0}
      .card-actions .track-word{flex:none;padding:6px 10px;font-size:13px;border-radius:12px;
        background:#1b444a;color:#a6f5e1;border-color:#469f91;min-height:34px}
      .card-actions .track-word:hover{background:#245860}
      td .open-card{font-size:16px;font-weight:600;display:block}
      .open-card{color:#c6c2ff;text-align:left;border:0;padding:3px 0;background:none;white-space:normal;overflow-wrap:anywhere;width:100%}
      .open-card:hover:not(:disabled){color:white;background:none;text-decoration:underline}
      #notice{color:#ffcb84}
      small{display:block;margin-top:3px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
      tbody tr:hover{background:#22244a}
      .yes,.easy{color:#60e1c0}.no,.hard{color:#ff879d}.medium{color:#ffbf65}.neutral{color:#b9bfd7}
      #empty{padding:25px;text-align:center} [hidden]{display:none!important}
      footer{padding:13px 22px}#count{margin-right:auto}
      #more-filters{display:none}
      #advanced{display:contents}
      #tracked,#copy-words{color:#a6f5e1}
      #notice{padding:4px 20px}
      #mining-tools{padding:4px 22px 6px}
      .word-bar,#groups{display:flex;align-items:center;gap:8px}
      .word-bar button{white-space:nowrap}
      .word-bar b{margin-left:3px}
      #word-search{min-width:0;flex:1}
      #copy-words{display:flex;align-items:center;justify-content:center;gap:7px}
      #groups{margin-top:9px}
      #groups button{flex:1;min-width:0;background:#202242;border-color:#393c64;font-size:13px;font-weight:500;line-height:1.35}
      #groups button:hover,#groups button[aria-pressed=true]{background:#373967;border-color:#a29aff}
      #groups b{font-size:18px;margin-right:8px}
      .missing{color:#c6bbff}.target{color:#ff90a4}.context{color:#ffc081}.watch{color:#bbc3e1}.stable{color:#60e1c0}
      #rules{color:#b4b8dd;font-size:13px;max-height:24dvh;overflow:auto}
      #rules summary{list-style:none;cursor:pointer;width:fit-content;padding:6px 0 2px}
      #rules summary::-webkit-details-marker{display:none}
      #rules summary::before{content:'›';font-weight:bold;display:inline-block;margin:0 6px}
      #rules[open] summary::before{transform:rotate(90deg)}
      dialog.mining footer:has(#prev:disabled):has(#next:disabled){display:none}
      #rules p{margin:5px 0}
      #mining-list{font-variant-numeric:tabular-nums}
      .word-grid{display:grid;grid-template-columns:minmax(0,1fr) 19% 19% 20px;
        align-items:center;text-align:center;gap:6px;padding:9px 22px;color:inherit;
        border:0;background:none;width:100%;border-radius:0;font-weight:600}
      .word-head{position:sticky;top:0;background:#24264b;color:#ccceee;font-size:13px;z-index:1}
      .word-grid>:first-child{text-align:left}
      .word{border-bottom:1px solid #303152}
      button.word-grid:hover:not(:disabled),button.word-grid[aria-expanded=true]{background:#24264a}
      .term{font-size:17px;overflow-wrap:anywhere;user-select:text}
      .reading{font-size:13px;font-weight:400;color:#cccfea;margin-left:8px}
      .word small{font-size:12px;font-weight:500;margin:0}
      .metric{font-size:16px}
      .chevron{color:#c2b9ff;font-size:21px}
      [aria-expanded=true]>.chevron{transform:rotate(90deg)}
      .links{background:#12132e;padding:0 22px}
      .evidence{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;font-size:14px;
        border:none;border-bottom:1px solid #303152;border-radius:0;color:#d0ccff;background:none;padding:7px;text-align:left}
      .evidence>:first-child{min-width:0;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
      .evidence>:last-child{flex:none}
      .more{margin:6px 0}
      .word-empty{text-align:center;padding:25px}
      @media(max-width:680px){
        header{flex-wrap:nowrap}
        #mining-tools{padding:6px 9px 4px}
        #copy-words span,#groups span{display:none}
        #groups,.word-bar{gap:4px}
        .word-bar button,#tracked,#refresh{font-size:13px;padding-inline:7px}
        #copy-words{width:36px}
        #word-search{font-size:16px;width:0;padding-inline:6px}
        #groups{margin-top:5px}
        #groups button{padding:4px 0;font-size:12px;line-height:1.22}
        #groups b{display:block;font-size:16px;margin:0}
        #rules,#rules p{font-size:12px}
        #rules summary{padding:4px 0 0}
        .word-grid{padding:5px 10px;gap:3px;grid-template-columns:minmax(0,1fr) 18% 21% 12px}
        .word-head{font-size:12px}
        .term{font-size:16px}
        .reading{font-size:12px;margin-left:5px}
        .links{padding-inline:6px}
        .metric{font-size:15px}
        .word small{font-size:11.5px}
        #notice{padding:4px 10px}
      }
      @media(max-height:500px) and (min-width:520px){
        dialog.mining header{padding:5px 10px 0;gap:5px}
        dialog.mining h2{font-size:16px}
        #mining-tools{display:grid;grid-template-columns:4fr 5fr;gap:5px;padding:4px 10px}
        #groups{margin:0;gap:3px}
        #groups button{padding:3px 1px;font-size:11px}
        #groups b{display:block;font-size:14px;margin:0}
        #rules{grid-column:1/-1}
        #rules summary{padding:0}
        .word-bar{gap:3px}
        .word-bar button{padding:4px;font-size:12px}
        #groups span,#copy-words span{display:none}
        #copy-words{width:32px}
        .word-grid{padding-block:5px}
        dialog.mining footer{padding:4px 10px}
      }
      @media(max-width:375px){
        header{gap:4px}
        h2{font-size:16px}
        #groups button,.word-head{font-size:11px}
        #refresh{font-size:0;width:36px;padding:0}
        #refresh::after{content:"↻";font-size:21px}
      }
      @media(max-width:680px){
        dialog{width:98vw;max-width:98vw;height:96dvh;max-height:96dvh;border-radius:16px}
        header,.filters,footer{padding:6px 10px;gap:6px}
        header{padding-bottom:0}h2{font-size:17px}
        #launch{bottom:calc(120px + env(safe-area-inset-bottom,0px));right:12px}
        button,select,input{padding:5px 8px;min-height:36px}
        #search,#deck{width:0;min-width:0;font-size:16px}
        #search{flex:1.55}#deck{flex:1}
        #more-filters{display:block;color:#a6f5e1}
        #more-filters[aria-expanded=true],#more-filters.active{background:#1b444a;border-color:#469f91}
        #more-filters[aria-expanded=false]+#advanced,#guide{display:none}
        #advanced{display:flex;flex-wrap:wrap;gap:6px;grid-column:1/-1;padding-block:3px}
        #modes{display:grid;grid-template-columns:repeat(4,auto)}
        #modes>button{padding-inline:2px;white-space:nowrap;font-size:13px}
        input[type=number]{font-size:16px;width:58px}
        input[type=checkbox]{min-height:0}
        .row{gap:5px}
        .card-actions .track-word{padding:5px 8px;min-height:38px}
        td,th{padding:3px 6px}
        td:first-child,th:first-child{padding-left:10px}
        td:first-child{min-width:150px;max-width:clamp(150px,45vw,220px)}
        td .open-card{font-size:15px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;
          -webkit-box-orient:vertical;overflow:hidden;padding:0}
        td small{font-size:12px;line-height:1.25;margin-top:0}
        footer{padding-block:5px}
        #count{font-size:12px}
      }
    </style>
    <button id="launch" type="button" aria-haspopup="dialog">
      <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 15v-4M9 15V3m6 12V7"/></svg>
      Card stats
    </button>
    <dialog aria-labelledby="heading">
      <header><h2 id="heading">Card stats</h2><button id="tracked" hidden>Tracked</button><button id="refresh" aria-label="Refresh" title="Refresh">Refresh</button><button id="close" aria-label="Close">×</button></header>
      <div class="filters">
        <div class="row">
          <input type="search" id="search" placeholder="Search cards" aria-label="Search reviewed cards">
          <select id="deck" aria-label="Deck"><option value="">All decks</option></select>
        </div>
        <div class="row" id="modes">
          <button data-mode="all" aria-pressed="true">All reviewed</button>
          <button data-mode="hard" aria-pressed="false">Hard</button>
          <button data-mode="leech" aria-pressed="false">Leeches</button>
          <button type="button" id="more-filters" aria-controls="advanced" aria-expanded="false">Filters</button>
          <div id="advanced">
          <label>Min fails <input id="fails" type="number" min="0" value="0"></label>
          <label>Min reviews <input id="reviews" type="number" min="1" value="1"></label>
          <label>Max pass % <input id="max" type="number" min="0" max="100" value="100"></label>
          <label><input id="suspended" type="checkbox"> Include suspended</label>
          </div>
        </div>
        <p id="guide"></p>
      </div>
      <div id="mining-tools" hidden>
        <div class="word-bar">
          <button data-group="mine">To mine <b>–</b></button>
          <button data-group="all">All <b>–</b></button>
          <input type="search" id="word-search" placeholder="Find word" aria-label="Search this group by word or reading">
          <button id="copy-words" title="Copy every word and reading in these results" aria-label="Copy filtered words and readings" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16H3V5a2 2 0 0 1 2-2h11v1"/></svg><span>Copy list</span>
          </button>
        </div>
        <div id="groups">
          <button data-group="missing"><b class="missing">–</b>No card</button>
          <button data-group="target" aria-label="Hard target cards"><b class="target">–</b><span>Hard </span>Target</button>
          <button data-group="context" aria-label="Hard sentence cards"><b class="context">–</b><span>Hard </span>Sentence</button>
          <button data-group="watch"><b class="watch">–</b>Watch</button>
          <button data-group="stable"><b class="stable">–</b>Stable</button>
        </div>
        <details id="rules"><summary>How the mining list works</summary>
          <p>Mine words with no linked cards or a hard target or sentence. Hard means below 70% across the latest 5–10 grades. A hard target takes priority over a hard sentence. A hard sentence takes priority over green targets.</p>
          <p>Stable means every active target is green (at least 85%) and there’s no hard sentence. Watch covers the rest, including missing links flagged for sync. Counts include new and suspended cards across all Japanese decks. Suspended cards don’t affect difficulty. A card counts once, as a target first or otherwise a sentence, using Migaku’s saved word links. Tap a row to see its cards.</p>
        </details>
      </div>
      <p id="notice" role="status" hidden></p>
      <div class="list">
        <div id="mining-list" hidden>
          <div class="word-grid word-head"><span>Word</span><span>Target</span><span>Sentence</span></div>
          <div id="words"></div>
        </div>
        <table aria-label="Review history by card">
          <thead><tr><th>Card</th><th><button data-sort="pct">Pass rate</button></th>
            <th><button data-sort="no">Fails</button></th><th><button data-sort="yes">Passes</button></th>
            <th><button data-sort="total">Reviews</button></th><th><button data-sort="ratio">Last 10</button></th>
            <th><button data-sort="gap">Interval</button></th><th><button data-sort="last">Last miss</button></th>
          </tr></thead><tbody></tbody>
        </table>
        <p id="empty" role="status"></p>
      </div>
      <footer><span id="count" aria-live="polite"></span><button id="prev">Previous</button><button id="next">Next</button></footer>
    </dialog>`;
  const find = sel => panel.querySelector(sel);
  const dialog = find('dialog');
  const pageSize = 50;
  let mode = 'all', sort = 'no', direction = -1, offset = 0, renderTimer, lastDeck, leechLimit = 8;
  // SPDX-License-Identifier: GPL-3.0-only
  const normalize = s => String(s).normalize('NFKC').toLowerCase();
  // Match Migaku's tracked count by dictionary form and reading, across parts of speech.
  const wordKey = (form,reading) => JSON.stringify([form,reading || '']);
  const buckets = ['missing','target','context','watch','stable'];
  const reasons = ['No card','Hard target','Hard sentence','Watch','Stable'];

  // Do the join only on opening Tracked. Yield between batches on slower phones.
  // Card links come from the same snapshot as the grades, including new cards.
  async function indexWords(session, isCurrent) {
    const words = new Map();
    for (const [key,[form,reading,hasCard]] of session.tracked) {
      words.set(key,{form,reading,hasCard,search:normalize(form+' '+reading),links:[],targets:0,red:0,contextRed:0});
    }
    let start = performance.now(), i = 0;
    for (const list of [session.items,session.fresh]) {
      if (!words.size) break;
      for (const item of list) {
        if (!item.meta.relations) continue;
        const hits = new Map();
        for (const [form,reading,,target] of JSON.parse(item.meta.relations)) {
          const word = words.get(wordKey(form,reading));
          if (word) hits.set(word,!!target || !!hits.get(word));
        }
        // A word repeated on one card counts once. A target takes precedence.
        for (const [word,target] of hits) {
          const hard = !item.meta.suspended && item.info?.level==='hard';
          word.links.push({item,target,hard});
          if (target) word.targets++;
          if (hard && target) word.red++;
          if (hard && !target) word.contextRed++;
        }
        if (++i%64===0 && performance.now()-start>8) {
          await new Promise(resolve=>setTimeout(resolve,0));
          if (!isCurrent()) return;
          start=performance.now();
        }
      }
    }
    const result = Array.from(words.values());
    const totals = {all:result.length,mine:0,missing:0,target:0,context:0,watch:0,stable:0};
    for (const w of result) {
      const current = w.links.filter(l=>l.target && !l.item.meta.suspended);
      const green = current.length && current.every(l=>l.item.info?.level==='easy');
      w.priority = !w.links.length && !w.hasCard ? 0 : w.red ? 1 : w.contextRed ? 2 : green ? 4 : 3;
      w.reason = reasons[w.priority];
      if (w.priority===3) w.reason = !w.links.length ? 'Check sync' : w.links.every(l=>l.item.meta.suspended) ? 'Suspended only' :
        !current.length ? (w.targets ? 'Targets paused' : 'Sentence only') :
        current.some(l=>!l.item.info || l.item.info.level==='neutral') ? 'Few reviews' : 'Mixed results';
      if (w.priority<3) totals.mine++;
      totals[buckets[w.priority]]++;
    }
    result.sort((a,b)=>a.priority-b.priority || b.red-a.red || b.contextRed-a.contextRed ||
      a.targets-b.targets || a.form.localeCompare(b.form));
    return {result,totals};
  }
  const plain = s => String(s || '').replace(/<[^>]{1,250}>/g, ' ').replace(/\s+/gu, ' ').trim();

  function labelCard(item, values) {
    const labels = [...new Set(values.map(plain).filter(Boolean))];
    item.title = labels[0] || item.meta.terms || 'Card #' + item.id;
    item.subtitle = [labels[1], item.meta.name, (labels.length || item.meta.terms) && '#' + item.id, item.meta.suspended && 'Suspended'].filter(Boolean).join(' · ');
    item.search = normalize([item.id, item.meta.name, item.meta.terms, ...labels].join(' '));
  }
  function cardRow(row) {
    const [id, interval, yes, no, last, recent, meta] = row;
    const info = summary(row, [], 0, studyDay());
    const item = {id, meta, yes, no, total:yes + no, pct:100 * yes / (yes + no), last:last ?? -1,
                  gap:interval || 0, ratio:info.rate / recent.length, info};
    if (meta.course) {
      item.title='Card #'+id;
      item.subtitle=meta.name;
      item.search=normalize(id+' '+meta.name);
    } else labelCard(item, meta.fields);
    return item;
  }
  function mergeTitle(item, [id, course, values, lesson, deck]) {
    if (item.id !== id || (deck != null && item.meta.deck !== String(deck))) return;
    if (item.meta.available===false && values) return;
    if (course && values && item.meta.available && item.meta.lesson && !lesson) return;
    item.meta.course = course;
    item.meta.available = !!values;
    if (!values) {
      // A locked result must not retain its earlier SQL-only label.
      item.title='Card #'+item.id;
      item.subtitle=item.meta.name;
      item.search=normalize(item.id+' '+item.meta.name);
      return;
    }
    if (lesson) item.meta.lesson = lesson;
    labelCard(item, [...values, ...item.meta.fields]);
  }
  function enrichTitles(session) {
    if (!session.lang || !session.items.length) return;
    const channel = session.channel = document.createElement('script');
    channel.dataset.lang = session.lang;
    channel.dataset.decks=JSON.stringify([...new Set(session.items.filter(r=>r.meta.course).map(r=>r.meta.deck))]);
    const byId = new Map(session.items.map(item => [item.id, item]));
    channel.addEventListener('mgk-titles', event => {
      if (session !== active) return;
      try {
        for (const row of JSON.parse(event.detail)) {
          const item = byId.get(row[0]);
          if (item) mergeTitle(item,row);
        }
        queueResults();
      } catch { /* Keep the SQL labels. */ }
    });
    try {
      channel.textContent = studyScript(collectionTitles);
      document.head.append(channel);
    } catch { /* Optional integration. */ }
    finally { channel.remove(); }
  }

  // A second modal keeps the existing results and scroll position intact.
  let tracking;
  function openTracking(session,item) {
    if (tracking || visit || active!==session || !dialog.open || session.lang!=='ja' ||
        selectedLanguage()!=='ja' || item.meta.available===false || session.opening) return;
    const container=document.createElement('div');
    container.id='mgk-stats-track';
    panel.append(container);
    const picker=makeWordPicker(container.attachShadow({mode:'open'}));
    const controller=new AbortController();
    const valid=()=>tracking===picker && session===active && dialog.open && picker.dialog.open &&
      location.pathname===session.path && selectedLanguage()==='ja' && item.meta.available!==false;
    tracking=picker;
    picker.dialog.dataset.track='true';
    picker.title.textContent='Track a word';
    picker.status.textContent='Reading this card…';
    picker.dialog.addEventListener('close',()=>{
      controller.abort();
      container.remove();
      if (tracking===picker) tracking=null;
    },{once:true});
    picker.dialog.showModal();
    const data={id:Number(item.id),deck:Number(item.meta.deck),path:session.path,course:item.meta.course,relations:item.meta.relations};
    const request=extra=>wordRequest(collectionWords,{...data,...extra},controller.signal);
    request({}).then(result=>{
      if (!valid()) { picker.dialog.close(); return; }
      if (result.error) { picker.status.textContent=result.error; return; }
      picker.sentence.textContent=result.sentence || item.title;
      picker.sentence.hidden=false;
      picker.showTracking(result.words,valid,async word=>{
        const answer=await request({word,stamp:result.stamp});
        const key=wordKey(word.dictForm,word.secondary);
        if (answer.ok && session.tracked && !session.tracked.has(key)) {
          session.tracked.set(key,[word.dictForm,word.secondary]);
          session.mining=session.indexing=null;
        }
        return answer;
      });
    });
  }

  let group = 'mine', wordOffset = 0, checking = false;
  const wordList = find('#words');

  function wordElement(tag,cls,text) {
    const el = document.createElement(tag);
    el.className=cls;
    el.textContent=text;
    return el;
  }

  function showLinks(container,word,session) {
    const links = word.links.slice().sort((a,b)=>b.hard-a.hard || b.target-a.target ||
      (a.item.ratio ?? 2)-(b.item.ratio ?? 2));
    let n=0;
    const more=wordElement('button','more','Show more cards');
    const append=()=>{
      more.remove();
      for (const {item,target} of links.slice(n,n+12)) {
        const {id,meta,info} = item;
        const btn = wordElement('button','evidence','');
        btn.dataset.cardId=id;
        const label = wordElement('span','',item.title || (!meta.course && plain(meta.fields[0])) || 'Card #'+id);
        label.append(wordElement('small','',meta.name+' · '+(target?'Target':'Sentence')+(meta.suspended?' · Suspended':'')));
        btn.append(label,wordElement('span',meta.suspended?'neutral':info?.level || 'neutral',
          info ? info.rate+'/'+info.recent.length+' passed' : 'New'));
        btn.onclick=e=>{if(e.isTrusted) openCard(session,item);};
        container.append(btn);
      }
      n+=12;
      if (n<links.length) container.append(more);
    };
    more.onclick=append;
    append();
  }

  function wordRow(w,session) {
    const row=wordElement('div','word','');
    const toggle=wordElement(w.links.length?'button':'div','word-grid','');
    const text=wordElement('span','term',w.form);
    if (w.reading && w.form!==w.reading) text.append(wordElement('span','reading',w.reading));
    text.append(wordElement('small',buckets[w.priority],w.reason));
    const metric=(total,hard)=>{
      const count=wordElement('span','metric',String(total));
      if (hard) count.append(wordElement('small','hard',hard+' hard'));
      return count;
    };
    toggle.append(text,metric(w.targets,w.red),metric(w.links.length-w.targets,w.contextRed));
    row.append(toggle);
    if (w.links.length) {
      const evidence=wordElement('div','links','');
      evidence.hidden=true;
      toggle.title='Show linked cards and recent passes';
      toggle.setAttribute('aria-expanded','false');
      toggle.append(wordElement('span','chevron','›'));
      toggle.onclick=()=>{
        if (evidence.hidden) showLinks(evidence,w,session);
        else evidence.replaceChildren();
        evidence.hidden=!evidence.hidden;
        toggle.setAttribute('aria-expanded',String(!evidence.hidden));
      };
      row.append(evidence);
    }
    return row;
  }

  function renderWords(reset=false) {
    const session=active;
    if (!checking || !session?.mining || !dialog.open) return;
    if (reset) {
      wordOffset=0;
      find('.list').scrollTop=0;
    }
    const {result,totals}=session.mining;
    for (const button of panel.querySelectorAll('[data-group]')) {
      const key=button.dataset.group;
      button.setAttribute('aria-pressed',String(group===key));
      button.querySelector('b').textContent=totals[key].toLocaleString();
    }
    const query=normalize(find('#word-search').value.trim());
    const matches=result.filter(w=>(group==='all' || (group==='mine' ? w.priority<3 : group===buckets[w.priority])) &&
      (!query || w.search.includes(query)));
    wordOffset=Math.min(wordOffset,Math.max(0,Math.ceil(matches.length/pageSize)-1)*pageSize);
    const rows=matches.slice(wordOffset,wordOffset+pageSize).map(w=>wordRow(w,session));
    wordList.replaceChildren(...rows);
    if (!matches.length) wordList.append(wordElement('p','word-empty',!result.length ?
      'No tracked Japanese words in this snapshot. Track a word on a card or refresh after syncing.' :
      query ? 'No matching words in this group.' : group==='mine' ? 'Nothing urgent to mine. Check Watch for words with less history.' : 'No words in this group.'));
    find('#count').textContent = matches.length ? (wordOffset+1)+'–'+(wordOffset+rows.length)+' of '+matches.length.toLocaleString()+' words' : '0 words';
    find('#prev').disabled = wordOffset===0;
    find('#next').disabled = wordOffset+pageSize>=matches.length;
    const copy=find('#copy-words');
    copy.disabled=!matches.length;
    copy.onclick=async()=>{
      try {
        await navigator.clipboard.writeText(matches.map(w=>w.form+(w.reading && w.reading!==w.form ? '\t'+w.reading : '')).join('\n'));
        if (session===active && checking) notice('Copied '+matches.length+' words with readings.');
      } catch {
        if (session===active && checking) notice('Clipboard unavailable. Select a word to copy it manually.');
      }
    };
  }

  async function showWords() {
    const session=active;
    if (!checking || !session?.collection || !dialog.open) return;
    if (!session.mining) {
      find('#copy-words').disabled=true;
      find('#copy-words').onclick=null;
      wordList.replaceChildren(wordElement('p','word-empty',session.error ? 'History unavailable. Refresh after syncing.' :
        !session.items ? 'Reading saved reviews…' : !session.tracked ? 'Word tracking data unavailable. Sync Japanese in Collection and refresh.' :
        'Checking tracked words…'));
      if (!session.tracked) return;
      const task=session.indexing ??= indexWords(session,()=>active===session);
      try {
        const data=await task;
        if (active!==session || session.indexing!==task) return;
        session.mining=data;
      } catch {
        if (active===session) wordList.replaceChildren(wordElement('p','word-empty','Could not read the saved word links. Refresh after syncing.'));
        return;
      }
    }
    renderWords();
  }

  function setView(words) {
    checking=words;
    dialog.classList.toggle('mining',words);
    find('#heading').textContent=words?'Tracked words':'Card stats';
    find('#tracked').textContent=words?'Cards':'Tracked';
    find('#tracked').setAttribute('aria-label',words?'Back to Card stats':'Check tracked words');
    find('#mining-tools').hidden=find('#mining-list').hidden=!words;
    find('.filters').hidden=find('table').hidden=words;
    find('#empty').hidden=true;
    notice();
    find('#count').textContent='';
    find('#prev').disabled=find('#next').disabled=true;
  }
  find('#tracked').onclick=()=>{
    if (!active?.collection || active.lang!=='ja') return;
    if (!checking) active.cardTop=find('.list').scrollTop;
    setView(!checking);
    if (checking) {
      find('.list').scrollTop=0;
      showWords();
    } else {
      renderResults();
      find('.list').scrollTop=active.cardTop || 0;
    }
  };
  find('#word-search').oninput=()=>{notice();renderWords(true);};
  for (const btn of panel.querySelectorAll('[data-group]')) btn.onclick=()=>{
    group=btn.dataset.group;
    notice();
    renderWords(true);
  };

  function numberInput(id, fallback) {
    const field = find(id);
    return Number.isFinite(field.valueAsNumber) ? Math.min(+field.max || Infinity, Math.max(+field.min,field.valueAsNumber)) : fallback;
  }
  function renderResults() {
    clearTimeout(renderTimer);
    const session = active;
    if (!dialog.open || !session?.collection || checking) return;
    find('tbody').inert=false;
    const q = normalize(find('#search').value.trim());
    const deck = find('#deck').value, suspended = find('#suspended').checked;
    const minFails = numberInput('#fails', mode === 'leech' ? leechLimit : 0);
    const minReviews = numberInput('#reviews', 1), maxPct = numberInput('#max', 100);
    find('#more-filters').classList.toggle('active',minFails!==(mode==='leech'?8:0) ||
      minReviews!==1 || maxPct!==100 || suspended);
    find('#guide').textContent = (mode === 'hard' ? 'Under 70% on the last 10 attempts, with at least 5 attempts. ' :
      mode === 'leech' ? 'Leeches have at least ' + minFails + ' lifetime failures. Change Min fails to adjust. ' : '') +
      (session.lang==='ja' ? 'Select Track to choose a word, or the title to open the card.' :
        'Select a title to open the card. Use Back to return here.');
    for (const btn of panel.querySelectorAll('[data-sort]')) {
      const selected = btn.dataset.sort === sort;
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = btn.dataset.label + (selected ? (direction === 1 ? ' ↑' : ' ↓') : '');
      if (selected) btn.parentNode.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
      else btn.parentNode.removeAttribute('aria-sort');
    }
    const matches = (session.items || []).filter(r => (!deck || deck === r.meta.deck) &&
      (suspended || !r.meta.suspended) && r.no >= minFails && r.total >= minReviews && r.pct <= maxPct &&
      (mode !== 'hard' || r.info.level === 'hard') && (!q || r.search.includes(q)));
    matches.sort((a,b) => direction * (a[sort] - b[sort]) || b.no - a.no || a.pct - b.pct || a.id.localeCompare(b.id));
    if (session.items && offset >= matches.length) offset = Math.max(0, Math.ceil(matches.length/pageSize)-1) * pageSize;
    const fragment = document.createDocumentFragment();
    for (const r of matches.slice(offset,offset + pageSize)) {
      const tr = document.createElement('tr');
      const cell = (text, cls) => {
        const td = tr.insertCell();
        td.textContent = text;
        if (cls) td.className = cls;
        return td;
      };
      const title = cell('');
      const name = document.createElement('button');
      name.type = 'button';
      name.className = 'open-card';
      name.dataset.cardId = r.id;
      name.title = 'Open in Migaku';
      name.addEventListener('click', event => {
        if (event.isTrusted) openCard(session,r);
      });
      name.textContent = r.title;
      const sub = document.createElement('small');
      sub.textContent = sub.title = r.subtitle;
      const actions=document.createElement('div');
      actions.className='card-actions';
      actions.append(name);
      if (session.lang==='ja' && r.meta.available!==false) {
        const track=document.createElement('button');
        track.type='button';
        track.className='track-word';
        track.textContent='Track';
        track.title='Choose a word or kanji from this card';
        track.setAttribute('aria-label','Track a word from '+r.title);
        track.addEventListener('click',e=>{ if (e.isTrusted) openTracking(session,r); });
        actions.append(track);
      }
      title.append(actions,sub);
      cell(Number(r.pct.toFixed(1)) + '%');
      cell(r.no, 'no'); cell(r.yes, 'yes'); cell(r.total);
      const recent = cell(r.info.rate + '/' + r.info.recent.length, r.info.level);
      recent.title = r.info.label + '   ' + [...r.info.recent].map(v => v === '2' ? '✓' : '✕').join(' ');
      cell(r.info.gap); cell(r.info.miss);
      fragment.append(tr);
    }
    find('tbody').replaceChildren(fragment);
    find('#empty').hidden = !!matches.length;
    find('#empty').textContent = session.error ? 'History unavailable (' + session.error + '). Finish syncing and press Refresh.' :
      !session.items ? 'Reading saved reviews…' : 'No reviewed cards match these filters.';
    find('#count').textContent = matches.length ? (offset + 1) + '–' + Math.min(matches.length,offset + pageSize) +
      ' of ' + matches.length.toLocaleString() + ' cards' : '';
    find('#prev').disabled = offset === 0;
    find('#next').disabled = offset + pageSize >= matches.length;
  }
  function queueResults() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(renderResults, 85);
  }
  function changePage(next) {
    offset = next;
    find('.list').scrollTop = 0;
    renderResults();
  }
  function chooseMode(next) {
    mode = next;
    for (const btn of panel.querySelectorAll('[data-mode]')) btn.setAttribute('aria-pressed', String(mode === btn.dataset.mode));
    find('#fails').min = mode === 'leech' ? '1' : '0';
    find('#fails').value = mode === 'leech' ? leechLimit : 0;
    find('#max').value = 100;
    find('#reviews').value = 1;
    sort = mode === 'hard' ? 'ratio' : 'no';
    direction = mode === 'hard' ? 1 : -1;
    changePage(0);
  }
  // Keep the exact stats session in memory while Migaku shows its native card.
  // Deletion stays in the native viewer. Tracking uses a separate picker.
  let visit = null;
  function notice(message = '') {
    find('#notice').textContent = message;
    find('#notice').hidden = !message;
  }
  function lookupOne(session, item) {
    // The title scan may still be paging through a large deck.
    return new Promise(resolve => {
      const channel = document.createElement('script');
      const timer = setTimeout(resolve,7000);
      channel.dataset.lang = session.lang;
      channel.dataset.cardId = item.id;
      channel.dataset.course = item.meta.course ? 'yes' : 'no';
      channel.dataset.deck = item.meta.deck;
      channel.addEventListener('mgk-titles', e => {
        clearTimeout(timer);
        try {
          const row = JSON.parse(e.detail).find(r => r[0] === item.id);
          if (row && active === session) mergeTitle(item,row);
        } catch { /* Leave existing labels intact. */ } finally { resolve(); }
      },{once:true});
      try {
        channel.textContent = studyScript(collectionTitles);
        document.head.append(channel);
      } catch { clearTimeout(timer); resolve(); }
      finally { channel.remove(); }
    });
  }
  function endVisit() {
    const v = visit;
    visit = null;
    if (!v) return;
    clearTimeout(v.timer);
    v.unsubscribe?.();
  }
  async function returnToStats(error = '') {
    const v = visit;
    if (!v || v.returning) return;
    v.returning = true;
    if (v.via && location.pathname.replace(/\/$/,'') === v.via && location.pathname !== v.session.path) {
      try { await v.router.replace(v.original); } catch { /* Restore controls on the current Collection route. */ }
      if (visit !== v) return;
      v.session.path = lastDeck = location.pathname;
    }
    endVisit();
    if (!v || active !== v.session) return;
    if (v.removed.size) {
      const session=v.session;
      session.items=session.items.filter(item=>!v.removed.has(item.id));
      if (session.fresh) session.fresh=session.fresh.filter(item=>!v.removed.has(item.id));
      session.mining=session.indexing=null;
    }
    if (!finder.isConnected) document.body.append(finder);
    if (!dialog.open) {
      find('#search').autofocus = false;
      dialog.showModal();
      find('#search').autofocus = !matchMedia('(max-width:680px)').matches;
    }
    if (checking && !v.session.mining) await showWords();
    else renderResults();
    if (active!==v.session) return;
    notice(error);
    find((checking ? '.links ' : 'tbody ')+'button[data-card-id="' + v.id + '"]')?.focus({preventScroll:true});
    find('.list').scrollTo(v.left,v.top);
    dialog.scrollTop = v.outer;
  }
  async function openCard(session, item) {
    if (visit || session !== active || session.opening) return;
    const id = Number(item.id), deckId = Number(item.meta.deck);
    if (!Number.isSafeInteger(id) || !Number.isSafeInteger(deckId)) return notice('Card ID unavailable. Refresh after syncing.');
    notice();
    session.opening = true;
    try {
      const props = page.document.getElementById('app')?.__vue_app__?.config?.globalProperties;
      const list = props?.$pinia?._s?.get('list');
      const native = list?.data?.find(c => !c.isLesson && Number(c.id) === id && Number(c.deckId) === deckId);
      if (native?.isLmCard) item.meta.course = true;
      if ((!native && !item.meta.available) || (item.meta.course && !native?.lessonIdForCard && !item.meta.lesson)) {
        notice('Finding the card in Migaku…');
        await lookupOne(session,item);
      }
      if (!dialog.open || session !== active || session.path !== location.pathname) return;
      const course = native?.isLmCard ?? item.meta.course;
      const lesson = Number(native?.lessonIdForCard || item.meta.lesson);
      if (native?.isLocked || (!native && item.meta.available === false))
        return notice('Migaku has not made this card available. Check access and refresh.');
      const viaDeck = course && (!list?.onClickCard || list.isInitialized === false ||
        !Number.isSafeInteger(lesson) || !lesson || (!native && !item.meta.available));
      if ((!course || viaDeck) && !props?.$router?.push) return notice('Wait for Collection to finish loading and try again.');
      notice();
      const v = visit = {session, id:item.id, list, removed:new Set(), entered:false,
        router:props?.$router, original:location.pathname + location.search + location.hash,
        via:viaDeck ? '/collection/course/' + deckId : '',
        left:find('.list').scrollLeft, top:find('.list').scrollTop, outer:dialog.scrollTop};
      // Migaku reports confirmed deletes, including when it advances to a neighbour.
      const watchDelete = store => store?.$onAction?.(({name,args}) => {
        if (name === 'setJustDeleted' && Array.isArray(args[0])) {
          for (const n of args[0]) v.removed.add(String(n));
        }
      },true);
      v.unsubscribe = watchDelete(list);
      dialog.close();
      finder.remove();
      if (viaDeck) {
        // Let Migaku mount its own course list before asking for the card.
        // Keep the finder session in memory throughout the round trip.
        if (location.pathname.replace(/\/$/,'') !== v.via) await v.router.replace(v.via);
        const until = Date.now()+7500;
        while (visit === v && Date.now() < until) {
          const store = props.$pinia?._s?.get('list');
          const row = store?.data?.find(c => !c.isLesson && c.isLmCard &&
            Number(c.id) === id && Number(c.deckId) === deckId);
          if (row?.isLocked) return returnToStats('This card is locked in Migaku.');
          if (store?.isInitialized && store.onClickCard && row?.lessonIdForCard) {
            v.unsubscribe?.();
            v.list = store;
            v.unsubscribe = watchDelete(store);
            store.onClickCard(row,location.pathname);
            break;
          }
          await new Promise(resolve => setTimeout(resolve,100));
        }
      } else if (course) {
        const card = native?.lessonIdForCard ? native : page.JSON.parse(JSON.stringify({
          id, deckId, isLmCard:true, isLesson:false, isLocked:false, lessonIdForCard:lesson
        }));
        list.onClickCard(card,session.path);
      } else {
        const query = new URLSearchParams({originPath:session.path,deckId:item.meta.deck});
        await props.$router.push('/card/' + item.id + '?' + query);
      }
      if (visit === v) {
        checkVisit();
        v.timer = setTimeout(() => {
          if (visit === v && !v.entered) returnToStats('Migaku could not load card #' + v.id + ' in this deck.');
        },viaDeck ? 250 : 4500);
      }
      schedule();
    } catch {
      const message = 'Could not open this card. Refresh the list and retry.';
      if (visit?.session === session) returnToStats(message);
      else if (active === session) notice(message);
    } finally { session.opening = false; }
  }
  function checkVisit() {
    const v = visit;
    if (!v) return false;
    const path = location.pathname;
    const inCard = /^\/card(?:-edit(?:-mobile)?)?\/-?\d+\/?$/.test(path);
    const origin = path.replace(/\/$/,'') === v.session.path.replace(/\/$/,'');
    if (v.returning) return true;
    if (!origin && !inCard && path.replace(/\/$/,'') !== v.via) { reset(); return false; }
    if (inCard || v.list?.isShowOverlay || v.list?.currentCardDetail?.cardId) {
      v.entered = true;
      return true;
    }
    if (v.entered) {
      if (!v.via) v.session.path = lastDeck = path;
      if (selectedLanguage() && selectedLanguage() !== v.session.lang) { reset(); return false; }
      returnToStats();
    }
    return true;
  }
  function closeFinder() {
    tracking?.dialog.close();
    endVisit();
    notice();
    clearTimeout(renderTimer);
    if (active?.collection) {
      if (active.channel) active.channel.dataset.stop = '1';
      active.cancel?.();
      active = null;
    }
    find('tbody').replaceChildren();
    wordList.replaceChildren();
    find('#copy-words').onclick=null;
    if (!dialog.open) find('#word-search').value='';
    find('#copy-words').disabled=true;
    for (const btn of panel.querySelectorAll('[data-group]')) btn.querySelector('b').textContent='–';
  }
  function selectedLanguage() {
    return document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected]')?.getAttribute('data-mgk-lang-selected') || '';
  }
  async function openFinder() {
    const keepWords=dialog.open && checking && selectedLanguage()==='ja';
    closeFinder();
    setView(keepWords);
    find('#tracked').hidden=selectedLanguage()!=='ja';
    if (!dialog.open) {
      group='mine';
      wordOffset=0;
      find('#rules').open=false;
      find('.list').scrollTop=0;
      const narrow=matchMedia('(max-width:680px)').matches;
      find('#search').autofocus=!narrow;
      find('#search').placeholder=narrow?'Search cards':'Search words, readings or card ID';
      dialog.showModal();
    }
    const session = active = {collection:true, lang:selectedLanguage(), path:location.pathname};
    if (checking) showWords(); else renderResults();
    await load(session);
    if (session !== active || !dialog.open) return;
    if (session.items) {
      const decks = new Map(session.items.map(r => [r.meta.deck,r.meta.name]));
      const deck = find('#deck'), pathDeck = session.path.split('/')[3] || '';
      const wanted = lastDeck === session.path ? deck.value : pathDeck;
      lastDeck = session.path;
      deck.replaceChildren(new Option('All decks',''));
      for (const [id,name] of [...decks].sort((a,b) => String(a[1]).localeCompare(String(b[1])))) deck.add(new Option(name,id));
      if (decks.has(wanted)) deck.value = wanted;
      enrichTitles(session);
    }
    if (checking) showWords(); else renderResults();
  }
  const more=find('#more-filters');
  more.onclick=()=>more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded')!=='true'));
  find('#launch').onclick = find('#refresh').onclick = openFinder;
  find('#close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => { if (!dialog.open && !visit) closeFinder(); });
  dialog.addEventListener('keydown', e => e.stopPropagation());
  function pageBy(delta) {
    if (!checking) return changePage(Math.max(0,offset+delta));
    wordOffset=Math.max(0,wordOffset+delta);
    find('.list').scrollTop=0;
    renderWords();
  }
  find('#prev').onclick=()=>pageBy(-pageSize);
  find('#next').onclick=()=>pageBy(pageSize);
  for (const btn of panel.querySelectorAll('[data-mode]')) btn.onclick = () => chooseMode(btn.dataset.mode);
  for (const btn of panel.querySelectorAll('[data-sort]')) btn.onclick = () => {
    const key = btn.dataset.sort;
    direction = sort === key ? -direction : ['pct','ratio'].includes(key) ? 1 : -1;
    sort = key;
    changePage(0);
  };
  find('.filters').addEventListener('input', () => {
    // Prevent taps on the previous results while the new query is pending.
    find('tbody').inert=true;
    if (mode === 'leech') leechLimit = numberInput('#fails', leechLimit);
    offset = 0;
    find('.list').scrollTop = 0;
    queueResults();
  });

  let active, lastKey = '', queued = false, anchor, frame = 0, trackUntil = 0;
  function trackMotion() {
    if (!anchor) return;
    trackUntil = performance.now() + 650;
    if (!frame) frame = requestAnimationFrame(follow);
  }
  window.addEventListener('scroll', trackMotion, {passive:true, capture:true});
  window.addEventListener('resize', trackMotion);
  for (const event of ['transitionrun','animationstart']) {
    document.addEventListener(event, e => { if (anchor && e.target.contains?.(anchor)) trackMotion(); }, true);
  }
  function detach() {
    cancelAnimationFrame(frame);
    frame = 0;
    anchor = null;
    if (host.isConnected || host.parentNode) host.remove();
    dismiss();
    lastKey = '';
  }
  function reset() {
    if (dialog.open) dialog.close();
    if (finder.parentNode) finder.remove();
    closeFinder();
    active?.cancel?.();
    active = null;
    detach();
  }
  // Migaku reuses and transforms wrappers while dealing the next card.
  // Keep the badge outside those wrappers and track the actual card rectangle.
  function isBack(node, store) {
    const side = store?.cardSide;
    const back = side === 0 || side === '0' || String(side).toLowerCase() === 'back';
    const fields = node.querySelector('.StudyCard__fields');
    if (fields?.classList.contains('--front')) return false;
    return back && (!!fields || !!node.querySelector('.CourseStudyCard__fields'));
  }
  function follow() {
    frame = 0;
    if (!anchor?.isConnected || !isBack(anchor, studyStore()) ||
        !/^\/study\/?$/.test(location.pathname)) { detach(); return; }
    const rect = anchor.getBoundingClientRect();
    const narrow = innerWidth <= 620;
    const top = Math.round(rect.top + (narrow ? -10 : 10));
    const right = Math.round(document.documentElement.clientWidth - rect.right + (narrow ? 8 : 12));
    const visible = rect.width > 90 && rect.height > 15 && top >= 0 && top < innerHeight && right >= 0;
    const css = host.style;
    if (css.top !== top + 'px') css.setProperty('top', top + 'px', 'important');
    if (css.right !== right + 'px') css.setProperty('right', right + 'px', 'important');
    const visibility = visible ? 'visible' : 'hidden';
    if (css.visibility !== visibility) css.setProperty('visibility', visibility, 'important');
    if (performance.now() < trackUntil) frame = requestAnimationFrame(follow);
  }
  function place(node) {
    if (anchor !== node || !host.isConnected) {
      detach();
      anchor = node;
      host.style.setProperty('left','auto','important');
      host.style.setProperty('bottom','auto','important');
      host.style.setProperty('margin','0','important');
      host.style.setProperty('transform','none','important');
      document.body.append(host);
      trackUntil = performance.now() + 950;
      follow();
    } else if (!frame) follow();
  }

  function update() {
    queued = false;
    if (checkVisit()) return;
    if (/^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(location.pathname)) {
      try {
        const list = page.document.getElementById('app')?.__vue_app__?.config?.globalProperties?.$pinia?._s?.get('list');
        find('#launch').hidden = !!(list?.isShowOverlay || list?.currentCardDetail?.cardId);
      } catch { find('#launch').hidden = false; }
      const lang = selectedLanguage();
      if (active && (!active.collection || active.path !== location.pathname || (lang && active.lang !== lang))) reset();
      if (!finder.isConnected) document.body.append(finder);
      return;
    }
    if (finder.parentNode || active?.collection) reset();
    if (!/^\/study\/?$/.test(location.pathname)) {
      if (active || host.parentNode) reset();
      return;
    }
    const root = document.getElementById('study-content');
    if (!root || root.classList.contains('--lesson')) { detach(); return; }
    let nodes = root.querySelectorAll('.StudyCard');
    if (!nodes.length) nodes = root.querySelectorAll('.StudyCardCourse .CourseStudyCard__card');
    if (!nodes.length) nodes = root.querySelectorAll('.StudyCardCourse');
    const store = studyStore();
    if (nodes.length !== 1 || store?.isAnyModalOpen || store?.isUndoing || store?.isAnswering ||
        store?.isSessionActive === false || store?.currentStudyBlock === 'DONE' || store?.currentLessonCard) {
      detach();
      return;
    }
    const node = nodes[0];
    const back = isBack(node, store);
    if (!back) detach();
    const card = store?.currentCard;
    const id = cardId(card?.id);
    if (!id) {
      if (!back) return;
      place(node);
      if (lastKey !== 'no-id') {
        dismiss();
        draw(null, '?', 'The current card ID is unavailable. Try reloading Migaku, then tap here to retry.');
        lastKey = 'no-id';
      }
      return;
    }
    const history = store.repHistory || [];
    const day = studyDay();
    if (active && (active.store !== store || active.day !== day || history.length < active.start ||
        (active.start && history[active.start - 1] !== active.previous))) reset();
    if (!active) {
      active = {store, day, start:history.length, previous:history[history.length - 1], cards:null, error:null};
      load(active);
    }
    if (!back) return;
    place(node);
    const key = [id, store.studyCardKey, history.length, card.interval, active.error || (active.cards ? 'ok' : 'wait')].join('|');
    if (key === lastKey) return;
    if (lastKey.split('|')[0] !== id) dismiss();
    lastKey = key;
    if (active.error) {
      draw(null, '!', 'History unavailable (' + active.error + '). Finish syncing Migaku and tap to retry.');
    } else if (!active.cards) {
      draw(null, '…', 'Reading saved reviews on this device.');
    } else if (!active.cards.has(id)) {
      draw(null, '?', 'This card is missing from the saved copy. Sync and tap to retry.');
    } else {
      draw(summary(active.cards.get(id), history, active.start, day, card.interval));
    }
  }

  // The study page is a client-side route. Monitor navigation and keyed card swaps.
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }
  new MutationObserver(() => {
    if (active || host.parentNode || finder.parentNode || /^\/(study|collection)(\/|$)/.test(location.pathname)) schedule();
  }).observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });

  window.addEventListener('resize', () => { dismiss(); schedule(); });
  setInterval(() => {
    if (!document.hidden && (active || finder.parentNode || /^\/(study|collection)(\/|$)/.test(location.pathname))) schedule();
  }, 1500);
  schedule();

  /* sql.js 1.13.0, dist/sql-wasm.min.js and sql-wasm.wasm
  https://www.npmjs.com/package/sql.js/v/1.13.0
  MIT license
  ===========
  
  Copyright (c) 2017 sql.js authors (see AUTHORS)
  
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  
  
  
  # Some portions of the Makefile taken from:
  Copyright 2017 Ryusei Yamaguchi
  
  Permission is hereby granted, free of charge, to any person obtaining a copy of
  this software and associated documentation files (the "Software"), to deal in
  the Software without restriction, including without limitation the rights to
  use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
  the Software, and to permit persons to whom the Software is furnished to do so,
  subject to the following conditions:
  
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
  FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
  COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
  IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
  CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
  */
  function sqlitePackage() {
    return {offset:49060, digest:"0ef2ebce851a1d81fcc7d7874b08ec697d38014f83812fbfbaa6d3d28fe4e937", data:`
H4sIAAAAAAACA7x9CWAb2Vnw6LSja71Hu6WF/5fV1DuzHsuSfMTRZOJVEudOnI2Tza69JpkZjS1FsmTrsOPY2iyl0JazHIXlbIECBQq0nAUKFFqg0JZeHKX0pCcUaCmUo7T0/77vvbkkOZuF/Um78sw7vve973rf+94x4w8+GEk+mFyolNfXzWJyrVwrr5QNrVWu15K6aWjtpplslcxkvVFeLde0anKlXDWbSQ1Ka41mslWHUkmt2jC14javbRbTCHLeXSOfHK+tr403N6rp682HsunsRDozXiw3W5g0tqU11yAdamHFY/Xk+flLSWx54eKp5Fa5VUoWt2vaGuBVrW4nV82a2dBagC3hMpw8V2+YyXJtpd5YI8TzyVKrtd7Mj49vbW0B3KJZLW820kZ9bbzdLNdWx5qN8hiCHeNgxwgQtD0eiYyPJ69AjwDiWr3YrmqN8k2oAjQoN5NrWq1NKLgpY7QbDbPWcoqbyabZamGlci05t9Y0GuX1lllLlrRmsllfA1SbzbbZzGNTFqKrgE1bJxQrULxi1sZNu+Y4qzA+NZPLYKVTtaRWLJaxq3LySglAb9fbRC9zzTAeaDqoaKxMuZVstsrVatK8sW4aLWIbPNYbraSWXK3WdeBSXb8OWUkkMVD22jkEYV6Tsb2tUtkoAdZJTa+anOXQWnGcF9bNFeQAEuNKYeEclqzWtSLKAdS+VDK7EIIK1foWxwCgJtcb9bUykVNrUVVIrBWTDbNZr26ahC4C14wWkD/JhIjBNHkTUG9L25Y5mygHulJ7oGXh2g/JFRDXZgnysEngV9rN/dU6sb2eLJpQDtKSK+2aQegTmhqCbYB0AlmRDli02dIaLQsacB9YpFWZ/NTbjeQCQ7xa1htaYxvbOlnfMjfNhsxA
2g2slVdLhDkn8Fq72iqvI+3La2ZTJuJAsWZbb5obbRQ+LAgZW2ayWMdeM1KBpG5pkAv8B+zKNcCvBii1sDc1c4unGKDdK0QYxnQmYs0WqDRBJBBQv2G22o0aFVxvmJvlersJDTBOc5oTAS/NH5vPJ89pFZOxo1ZvARGNKlLVFrfyCmNLmQHUG/UtIGdkU2sQ3YBUp5sXuFioyXaNcaGoRLxFIM+mmshwOFqvrZRXpeROJJKEf9CQ2A1R2qGspNWl7nyFsjv0i8RYATI8ANiXzIaJJHlg0wT6AeMsBlE/bUSYqLHWe/uChOdvooM7l3XGARkQQ220O8ER+d8yTK4mn7mBctdG3Qe9ROnRVlbQviBiloKA1KHBSgLQ9XLVFqIm6ibUMGBQIVEFjpfJ9HQZJ9IDsITuFsGUrJuNVplZjXJLBnUDQbwGEnuxXbsmw1O92WKPZsvoQ10aIphCAoRVs4UCTMMaGEKz5lgQJFuvCXEBnK8BR1pYh6wEqBKXNzQG3OZ5yHWK1HA7ua41uW5oSbdQcyMtJ9vcWHpag6qNLQApO5bHUmnLgppr661tDsWuiwrFi6nJ1va6CXzxtDqsqskHbBV8IDnrzc4ndzqKpx9z544eBQMFvQeGgWInQR+gK0hYaKReK+g49DjCjxZCg842GiAr0LqV05TcUBfqqMzYDbK8HB1MKDeS9a1aD2CZkXzNXNOhfLlF8kK2uuztveXczDMAxy3EVE6XpQc46AeWFbtiT5bHFpmNRr2B49JR1MciFUF1Trr+MSUX0SDMYfH+lSTFUwnt2R74Sl7wyb361b8dbzMd+83NW6vPXIeoz71pu7vJpT6Esguk19vNksv2ddMFdRG1xjZRjGvNJIfAh3nLa7DdBPIUaTRpl6stazTz
UtxlZUX2x9XxjqR0my/0LNFFaZoMWZBOo140rXEL7deY45BSFvNuuC9TrzSZBUKUPZZVPF9vcZeHukNe05bZMDTo0zWmYdc8CoCs9+hnt2a6CQnl8d8aJz53tlwcU9xFO5Fu4hNijXatie4j+JS2P1SHcW+rUQbc0Yyh3nV5d9yzNFdWyL0DSoGFrFbHkHvg/wx3DxBkKPgo0TLRS8VBAW0CuqlrZfJf2JCAhpF5KvPHLp8tXDy1OKdmQcxd71dPnV+4VDh/FDNWqtpqU3a3p7dbrGcGGJuyJTNoGrhDDa5Ju1YzDbPZBB8tqWurq9qqOa63V5uOd0UekVlGg5v2WigyOSVtExnbMKFv62THPIzPSjjUWFyzWe0ukqMitunaQoyv9bDyGiACsskGVd0EVa/xYdXrj6DZI0vYbNFMCeQSpLXhbnCCGmRsBWEntWM+31qdOlMHoawCuk1bA6DpdXR3Ld8R/T1QSaScmyge+pTR2WTANO6ME/e9kC0GQSG93uYOjMl8URxIbdKVW+nkKRTOFs0xmjjNaWjoPIPobWkNj2fA8eQcYU40DuGY2CxDsybzUKBcwyy2DSQln09ZogwEAVzKK9u8QdJB0Moy5AGi64DrFloMdF5KWm3VNhMrbRj3zbRX8jXEHBzxsuFFoElU4h4nYFll/kjPLMrCCtSwaaIBtMGvWaO522/u0rp+lgtJ4tFVlrxaB+aQVfPo0pqp1WxXCUfVOlKCbAbOLLBHlihyU51GD0erbUMa1UOnHwd+84ZhrrMR2+UaMWZrODiR07+irOzuqtwAnrMMYJdnwtPJJ8FKmqammL+TUq26W+VaEfqiQ5ZdNzVs5V6pNypm4wRNUxYM8CZlow8MLukjI3vlpMFMNlHSoAhIJXR47yLp
GpAZyoG7XgT5aQAyVhGsoaTQ30Mg0I4SWUnXazAK4lzwlO3oFVVL3UVpx9F8cVWuSjtNsHJGyRo7IIHGmJRer1eBh6l80cBys9l8RlJ08LorCitQa6P5SeVNyvfm8T7lVyhPHsvC/70lOGHy5RWx1q5WVVWtSlVdXJUUs9pEvaHkYbWarpq11VZJ2kGG1dSiJlZlU5OUVQRdk618amBFE2tShwBsYu9SVxp1kKXChVPkFOeTgBY6hfZ0FacP1TaJIkhau1ap4ZCFpEiKqdHqaEpKp1yogzhoMNvOE6KdjjOnY5QEjRMZlkvLckPNKI1Dq0pjVM0y5FvqmlgdnXywIafKE7mUJG+rJUME3wo6mwUCbO/u5vCP1FLLlG5RYoKnXvekTlLqzrbaUiIttWKI25KyrVbpr4XJWRX9x8vlWmumgP4z1JdPA2KnD7WU04jY2aXTy+r60vbo6WWlpZ5ltGupSHulxlyxltTh1Ko5PWY830H9TT+sqasKPRV1tcqe5jU1y56qOlDDqVh0VaTiVbUErJJGeXFTV8vAYiIKFwyeLpFJ4M5w6nLNijfhLMLAuSCMh3UYlXE6gQZx4eGzSS6HktKGZm/IHBJKKz1WdAs4e1/U2Pu6ThRwsDYBQ4YzBgNr2pqppoo6Pl9NjYqTuYOTB6cP5A5OPXhOa5XSDTCV9TVROnz4cMbuyLC6ysSgqnoAyTU1NZ4CcQGCj4yI8NZtEGqztfx1lGwsNFuBp1GoMVqV8pGaBPSrauJwRh6GphrqmiY2ZEY9aA5+e6BBck1lwrBq6ZYtLy01A1JppSutQ9vK6GhLqi21liEVhq3GUTBGhRbK4apa69Soud3s5LSk1NQ6vk0dOCAp64CkvCpnZAuUDNhtYB8UVgW0h6hAQ5jJ
eLoheglTkiRbrNbEEtcapa6LPJVnr+gq2HN6XNDgsYM9Kak3xUlJrqgraWOroa3LG2oFiLFRBSdm4ioY7lpKtkyYvGRRyU5aluQtdwWjCm7J1c2cp5JTdtNd1rxhGv3KyT2t9D4ArKOedslTaO7RbOSEu+x6wwSfay8s77B1EH0XSPjrquhuuma4y9Uwuk4jzW2qbOjPBNunfwCQdQ8WOgzdV1vmjdb/AGJD74Gow2j/P4C43otjsd4G43VnMJFwvRDAoqfkyB3Wb/TWB9KDioGfD5CK5o3bCgxAaHogNFvm+h4S2fIUNBuNtebqHuLQ9hQ16tX2Wg3+tGutvZTMU6GotbTbFt/qB/8OKI/d1ftU5YLV0xV3xRv92nxa+YGK230rbrf6q77Deah6s19VNPZP12ahX0W0vE/XyyOeijBzNPfiwVFvE+BQNkj+APZeNu2Yp8oKRqjAruwlbl5GUUz4qjVqe00Lf+AuQZK/3fGfVLq5Dq2IqWRKkuSSB0nyIfckOaBZ6VN8T+ZC+ev9wJP4RfqqUrUf/D2kDoqX+xTfWzGggtnNcHCCnRp7SElV71MJPSFvFSi50g88V7c7G8EAyGo/IJwId2a0AUixHxCytXv1clPrU4NCqE+HPJpAD4m01dWGuYoSbNRrXcNYpG/jdap/0Vwtg0luzN1omTWcMlqh3L3Ea9PTbHu9iG2W6vXKnY5IipGGKWirjiKfRn125pfM6xzmEwPms6cWWtDCGi1Foh9VTDFvjSyHCG4rm16QU5ouN7lzKs1SoaM418pzD9o9o7YdWlbuGJUbznQ8yOFQ5Z783jFuNIFBR3JVbRqiVUXhk+VVPkvOZjJ5hv1wRuEpWSsla88X2cyFe60enxfmux0vxlu6h5hsDhSBnour
KsdM5n9xAmcRb8tGUoapqQfiiX4Q9wYIHdZdsHAqkbLqp4Ztsh8pr56qtbyTMpaW5Mu6zfY6xiKBpDaWrIDYjeHJZ4YhB+ZB0wtw1WwdAdV/RlDZ3GzbTUegxQ3PuzPD75pXVyU+4a+yCX9tqYHz6tXRxrJiz567UXShh3NimMnt7sJMxpb1CLWM+gX4j4zQGwq0iIgtLbuw2XRElONRY3hweb3p9KIhWbKbZzO+arrdNBljmCad0MWGlKfHLXxUVq1AgDuCk8tbyXZBT/6EJ/9kT/6kJ58zzFXI0h1eColiByJWe0h5lLyX8+C8ND2xLk4hJJdcVdsuMtWATDVgVw3JxBspOGSqSbac9bZWaM6TFepiIJcrKMAiYlX73YWe6JainY4lNtaUG7gWQfGpggDBnHvpdvKz8PBZd2d5uXVbLXqV4rw9T+tft2bsUbfRrvUoE8moW0QVt4TaG0IcQ99lmvUu8jEFrYKCVvcwTA2MFCl2IHCVAoE8ysTFxA4ZeMxs3WFsVa7ZUYmxrJyRutA68kzR+m+g09D7oiNHerBpPFNs+jUHBk9VxdXdjDS7YeTXDcnV+mp3i3PP0Ba7jLCcwf91wWs90x5449HWSGuHlJmMsYgrF7KugDQTuX4ldFzxbrlgpFv1BYIrSr2FrQC4DW8001OoN4xtBQrndNEu3HFigHY4mwodQSwjTrkO80n2DFujoj1N0HqVgtaKlwnHvEx1wpAKM2TpirndhJw0mKY5zXDW30GCqXRDbRhilRlGJQNeQGNkpAq8FVeXasswpnSsLnQ7YEe9LVumrwpWr3rIDjRWkfNEEQJZBWM9mt0LJFkTt/FiUcCGiSuijuXJADOOOvZsZAQTjuxl4Hj1voOHslkvF5PYa0sJUL/rYOUk
RVrRetwZhHUb/NiAFEF0jrlcy6JZNVum7SWu6Es8a1mxwuwZ15BUdDVYg8lCl5fbFTtn9XaK9ZpJPjKTRpVHvUEX+ROhCcpghcNp2FVsrxnwKlqBeEpY06Ew9/6OaS1NR63gjrTV06aG2kXxWKWliSX6xRB8Y3unn7nasAO88H+ZB+pxDakE6udE7tfEqhUSZibYFSMGhJG8Nck9ChGuDgnsLoInZ4g12RtUZhyoLVsk4pTfIdXL80SZAct2OoaGNquBvLZps66rbU3k6HKSEg6RhtKhwEZ1e2eLxMfLzjXdI4YchmmhZvLVCU8dGNwvmmtaGRdd9xjbXSxf12f537wLxY7iOPrO/Gphe02vV3Ghkh56ctIwi2xorTpYBNGF0VJX7nIflLBhsBzmno4Gjhcu4eNTtm5BQ3Y77hcPLDPzjzK2yl0Sm+arXMo7fLmreyFi05I/PqSVJI870/EgjNF+D8ZgIe8E5wgzq6QcfMENkcXUbfUGSoV8lukM2iHy99ECrYnbIOQzIOMga5YyneWS0V+L5G2mPGclpimn3ZqyDS9n3WoDbZxmNv8Ux4pryGmSYIYOX5sF94/5fkhpy/GTuOk5BfJwSt1hccVmvtXjB8ukS8380nJH5g74KUmST6VZOp8dkDuNIMklb9mssy0hU71ztuohUtyKnfPoWQP1zMM6GOm6WCc35Ja0008N0GFpqDWYN1TBmLERAX3S/jKHRFJWHZKAq+GaN7D+RFpSH5n0TLed5huWKWugH+3uBW+7S2u4bHRLxQmXaJNQgMcJneg1natcbs/X+X6MepI3lFKcGTAuAzOpsCWiZkuE2/aCLV1dVmtezJlpMO0ITNPjKlhmC5opWs146i+l2GanlMe0cIeGyRBfUdT7ODY44bZo
Lil9ai1oTq2C5Fpf7KXqlr0iaY1525p3MbOfgnYtd0buYL3TGf7ddCST4qaB29QXdRDcOyUKkN0WREl+WqLIDlHY42PoShRE/ixZiZa6yLejnHxTE3Fd20s3a1hmnoi33y5A3QFIJsKukQ811XAvHDthK4zBeeDiWFrfap7D3Vxl7+YZDvGoDamLE94ViC6d5PR0d6A5v1W7wHalb6dxH6tFZjmCIR+LlgsaqI8ku11ElsR1saA5PAQLJm+DAVBBbuDBHlXOqtW0tr5e3WbWpyVxy0nWHmqdpo0ufCKCCWeljpzaLJfLKVv6SYl7Rbmlu8yKvSMHJtdgUNmc8DYDKKeZHf3uIhrrIPgRtXJrd7e/W4NRFFBmvlbkKnXKLnYKJBTKoEFm7iy3b4Va0m7Zdcam3WyxnZpaEqs4OeVaEuZYChumwRZwnt6Ok3fGyKoKM7erzoKXErkD0FUv6Gov6CqXkbMeGTkln5Mvaoy4j6ptHRKy0u36si0/Ku3uittLj4IA4LznHIgXwYCnJUxeThv1GkgUjMQkclS05Za4c5bEHTekHY4mlgI/ANo/bqD8dWyRk097MWbInrORtcT6oqY2AK9zyxb0R13Azy0rBPxRr2yfIsRdpahVr5ifVRwSqqefRuZbTkApSxJ/FtTptlLPVl1O1usVj+myrWhE3HQaQA2S9zaryqo1gYM0N9G4Q4PmgEdValbwdyZfVVPlWhNYnPKEdScwg2HnyTiI6Yxkqa4QLdMkKxCBYkN7UI/yrfBOV2mnvq4ZlTwoUU3pNNTG7BHxhtyQ8qkUOJotemvRGyjp9uHzFNJJnys8enWhcBy3b1+aOzF3kesu/HcKwyIYFyEPZQX3grPNpVqS1U0pq0AGJAJ7F7cly6yVr6dwLcym
MqcgCwmupC2PXTXZZtEjMMyl0+mVjnxUU1Ppce741Vcb2lpKPqapoibrknqY+6G60pGPqamUPKfJxzUlAv0xuMatNNWGudEug8OYWmnS6gh/W9daJXg/pl69Wiw3cADErV7KcU3VALCmntBETZqltYeLZ+Exb81LAWYaj9keh3FzYbtmiBjfmINqTXhJPuPKMpesjjK8ksaOXmD9HBnJHrI2n2qN1U0u9iB+QBN3xlJ2GUCuVzXDFMcff3x8VYZ+gD54KjerZcjOSUq/nbZsmzJA5kc5+cZ2dQXI49DagmfeKLdQ3lRNscnfsXZKatrurq5JujZ7TG2a1ZU0bRgECU2XGuZKvl/rxbrRRpd0ZMR6SvMTcwu0/R3wOqb2z0o3G4YErD+WphOfzSvlVklM4Up0PiXNRlKp/DHe84x8zCHS0uwLl9MPjsuplJSuas3WKdyXM7+CLpE0mpVkHV0rLggoRDo54I+eO3uy1Vq/iCc9my1FT+PONjF1Yu5SStbkYdy5ivGy9Tpo+iXompqic1R6e2UFdUNPN01w1lmUx+Vwu1a2nProEnpECkhLMiW5alqHF0VDLkocVbMfqmYXqhmMA9wGVShfw3N0qohgcxnw8HB5V2u1m7u7rpeREQfMrCE6L1K+KFqFyG2r12idXi3Cs0OGDhsvdVXb0sCcrJhoNjV5B9yUookHZKvNfKoJmjnGDlClOjRnAspXLDroacL8CGEuep1NnWMwGkkl0Qrq6Xajig4oNnpSU1fApADxd3dhNG3WQe6r9VU2o+IJMEG2SwFIpyB1xlvUGtG1ZrO8WhNX5CMw7B1hUT2lS7FRgz1JPFiAqXgE/wg4Jo1t+Ywmn9XU4ax8TpPX5RvyeU2ek4/L85p8Ur6gySdIQDWP6NMR
/3EQYyViu1EPayKzhZp6RkszHgNGJ+cKF2bUdZKXU7YIAtIsKzutnteszOx0V+7lGfVG97qskwl1rbyemhM5dc4CO5Hrrgm5x+26PdnHIXueIXUc5LNPgelJ9YKrwPRkVwHIP0nZbBG2J/8yFODZiIGTTxtdz6gZecFiqUXeS6iWO3gWgI7vzaYRGoxa9GYWxdSoNpqSUsopLKcgQzNcSrGhK6ZeaDbNNb26neZnCZjwQqV08ki7XC2yo1FjzcLCwtzFS6fmzy/Qvus167KFNHCb0LsMQx+zGDZyjxBy6ISf1iTLjbP0bY4w2sMUcRdvB4MkmqpeBpMIILRupkOavUv+OOYfJ6A82Ieeg14H7Lkhw2MthB9qun1ECo8mN9eSKxqePU5ZCGmdrr5c0Wgk2rG6YfBuPOLuBktyU9V12h4MpdUvsSjtAEeusUZpbzu2BhjX2HF6HoEh1PLJ/TvFzjVJBl4XwW/upvKjRGVGWmACI/fIiDu2ZJ1p6Y/YQgt8gjUgyMjIMJh5HaYaw4bDMENlplG/vWm8ExLYLQEttC5aEBeaVgHrNDjni00DKJlaAd8Si6B/ibQrODbYdbsB9tzeRwDc06nFKh4dfEzbYTv758CZWCArnVLQlLYabaOF4s/98zU8/7dqqte4pUy2zAZgR0elSC/QGxH372gd6Zq1Jo7QVA3YhLRbZMM4BQkzhzRrFUwCu1kqr7RESVwBJ3W/hrsWNDw/Ies6G/eYyUTzjyfWreKKBsNIjb2g4+fMY1E6VYoX7+hpGOO4SX4whRNHyIEHa8FVt1Zay9lU3tpLsKQt85VOgNEvNTttJ5/XlrTDh7N21kTOzprDnJydMz1p55zEnAkrZwUNpJ03r3mq8Q2HVu4FzVP1QTvjOK9lTU9A
Qa6Va5swrS6yVVK0VKtm6xFaygER0kGE2KkBQwfa1uooANzw7e6CaXTGrZZLq6iHyjMiK1JOzXgOQiFd+yUjYS2KduchZTlJu7OQtJymKt9t1XVui9PYIm4XAIvIFnW7soHKx7vq3ZbMzR4ykwIU9b6n6y6ZN1rHTDxW2KB5ius9z2Yk8hFy/WHMM8AVOG+pRFHVRw1amTBUXdGWjGUwVqJxWC1KijQKWXjEavqQMaaPjFjuBrj21rpoEpcaqR0RVLCta2y4kQ2JLXcUYR6n6IcMReL+rLakj44uI1RzJJubYcklnjwyPUHtHcypKuTncpOSVBxV2UaD9Ao4yEf5QRoRsiey0qFD07slNj4RoIoLkKlCfQZnMiPNYntTUCGb2y1htUoeUg5gwgwmQHIFk53601NTE9OHzdk9EACvWDTHVCol71Fmaip3cHrXBEHMyFPTE7nMLiCRyU1I1gLanrAtO1vsyJG2PWnTaJaPzzDPl03dnsxZC+4GsLeoanZMBWwkOOnFsTGH/MVlJZXG5RFzVqOd2TCFKspZgJjmyaInXTZGR6W8AdrZlQxA0ZvQJTLGhoIJmm1MEZozhnXkinv+BTMzaEmjY1EFVDOQSSuNTfAw6ASOiqnzVls0m8PgNowYIFWHh4eLkjysS+nr9XKNMiWYqu7uihhhgJZhwCacRxGwhYioz8Ib0E4aBZRWdBdK418vPj4+uyuJS483H19YfnBWEsXZ/OPpnayc6+wuff3j48ujmP14eunr0/Dy4K4kQYElfJT2j9NiJhg4jn4WfUZ9KbOs6PAnS/I+DCgNW3oDOCqgUapuT2idMFtSG9WB7auEnoZqt0bj+rjI0Nh9fFx6fPzB/eMSQJZLfHxzRUk0J0hiNLbXW3WHEzpOMdgp
u+PlapViFrotbZDLKlAgn0o9wpYwoIxcZvQS4W9JF6H7MGDK16H5dDqtuaVQx+CNgVMdjyyOZUEY0RViAgmyCu+zKJF5DNW4jtzZZs2QHN8aZ7Z8v0ShsUrhA355AR4cZDdQsPCzbvKzCk22KjdsWFQHoqsGnQHUFUvkDEcMOzpKnN5H4kyUOJhBAihH4iypMmypAgEEzoK0k+tRcpwVRha0vRnFcPwWMLASN8Oa+5CgATO+bO4AWOFZMEf5XGaSP6u5PBkVouTUgYnJCUwXIWNSRmB5eJqw2dmR22QiZB5SQFqImUNFO+6QUZhZAJYAXYrAJAvZEiBaciPKzxFXvIiWiMAcpYqNUoUV3vAWRiBKhZnMUVGsMFsItjcj7W7QCxoU6neFpjk0DLGxUl8CO7SsVshuYh6jCS83mu0pCYPIbuXw4Wm7AjY75dTI9dSA4QJrZHN2FWN0orfUZIZKzdgN5WZYNRg0Ot606e4kfMeEZWdDkjFmduSGbeIjfIrA5mMldJpGyZq0oYAhgwTZR09xedJ6U505k9GR13Ta5Gy5XjWdTbXWdPSWdsq19XYrD/LJ7lbAJ0PP6x1lC8vdAFUnT+OGru5QoMl227A+nalPN4rmJjNquktDz4uTE4BqutXaRl8i3TTNCp41BkvQkWmpFWFRftrQ0ytNipjiKxgS/rZnPoZZbVkmSaYc8DLtCje8yExnnA3DJugeE+miUoIBzZ52ojzb1a3G2Dxqw9oYwcDlDsLEHNpl7hQYjgrbGGd6G3Wfv67s7jqluRiZo6MkOSUSZhpWiaQa+szqMZgKwfuW6KyAgHjQBSJP0/mN3s5b2yk4ARQTOg/NS646rMcyImTa60Cl3o5HOkUH1TVClb8Ye+PdkbdBhoCswNQ8YV3R
PZcS8OCLa+jSVTbvTNPZdDE3NY2+ATo1Vry62SqWa+mVIvUOptIsAE8DWVHGBR+swztiEq1M115VmDwb1XYRRrTU3PxxcBrQIDvhjaSpdDKHyHFwDc1g820IqXZrZQwmheyyhH6uOLsGo2+8gGXh0scaBcI11ZMipk6RaiZTksw3Imjch3m8hmsAxHggJiMbyRP4VjDYNDCYMgwDmKYCifnctuN4XxvcAnC5hGEqizKpz4onNfEI8JWZAkmSrUcwIFI+khlWye9naWxfke5WVpyDs8xZZ0XjdjA78iXdXoLemdfzuamZqWn5YT0/JZ/X89mDWfmCnp+Ympg5IJ/T80sTcm5GhiFBzmXlSeAuLhJmD8jZg3JuGh8hc0rOQakcWy/f+3/LII+XnbaTmY78iPO6lJuUZ6jMTZDZvel16nb0+u+R63YgAZ95deeKRse45Ec1B/15vvx/HicMlIuXIWSnZw5O4U5y2ZXrNhy5yakD07ip3RiZzk7CxGh3dzJz0JPitSNg0SPz6SsauNb4R90plhv5HVT9/M4lLT+fPqulL2nyZf54WZPxdq72Ontlz+CksteSDnYcQ0XslT3L7Vq1XKuwJPYsN9awGVYIH8n8O0nsRW5urzk1+UtHZjGv/M4jiNI5Lf2IBlSkUPrt0O5Xj1plL/jE7DB7p0dwidlbWQdHmD1e16E1wuq2REJ4Du7Wm4MEAGnrd4ZwAVqUwJ09otucVi6AZ7AGdWHea0BxFVmXBpKRzQYf4pwriYGBxPO4HUnKT+QOTM+AQEQ4DC4WbkhIzW5QlGbDuqiht4sgaW0oj0KWISnbCyb2vxsmpTGYUn6G4gJdEMgHskC09W4Abd2qrhh8iDX4+GX0DF0KWVvAeUlfVg3QQ40PdNaAZ/CK
lO52uBZ01G7L3gKEWfyxAyLeNxhRNKCPlO9ecYFCPYmoymc1FAHHD9vpKBh12VQtimgemoI4FvNZKFKu1VV8gcc1WuGlP/BGOqZikXa5iOGo9Cr/i46dGtHoLwiRxoUIqFi+aarIRFs8ulrlRbBnDrP3KEJsZfYvzxOxcUZuJADyRNQsOuucAa6cNSvH6M4xrBy9WrGRpte6UWmqdM2MYZarImt43C7ozJFhnOCLE3ZcJVlfWUphX1JyirCCv2v8L7WYWpbYkK1TCE3ESBo9S84ZCNYixTnZI8kBjRm47U6fJREghaEcNSPlRUPFRJnldK/qyAYONyhbJkwa3RJG/VyDiarOhI3GFQCpS7iLg5ll0fLz5tObOrh4YKadsaLfMGNldrgVZwmOM11UH6bYn+NHosPMBh5bmCTbJcUtLkUUeveAMzUlKUd1XJjhu4y0NK7c1Fqol+BzQrPLwM7zRGBNYSkwgbVEQbe1lVczvK9rXUrf4cMPY7jdJhkBRbNr91ajcYnVYlO2h+lFLrLAJ3bO6Ne5Z9IEG+cc27KUSoPApeEnnU67DyCR7VjuWCOixRi0gl38m8xOHsDDewpTQzViuKJ01jjElxlJj4e79djTo9yME7YigDBwnQN75Z6uyaYd5mVzhvO0qmYett5BPu2AhKbaomvnjpk4pkGVmUNgoku2nEs6Cb6TIJqyOaqBWvA1SxaCzijFQ5pShJkPznOKy2ppyYQ/rn57JlgyXqC0o/NgN5ixdTvuLZZU3BmCfnjRjTLDVOkeKVxDC210sNAEQMPIsd1dz8AgEdFLkmscUZ1KoiED8lyNi9Zuc3yz5qFd9Wj20lMJen6IarmLExk9TUWomgni3CmpUEexJsvW2MbNd0apHFZL4ByWON+0G2JJ
rjwoZjOTM+BqHq7M5vLZdDY3xS71kkGeKkRIV3GcsuGNU3tauhLUO8S6aqNb6RlQad8gLnC7iToy4vRL6t9X3lVHZNyRAtJTE6frbNauEClt5PENZK5oa0ERphWapX94OZ2BYTswP/Um3YSaxxEbzLZrGGWTao9PQ1Us3SBeH9b30jsdQ7NuXcOL7xD6cF/ovQEbl1pGaGEmh4EFFE4m98OOCkg7Ju54KLIg3oOu0XScUtjWl5J6TBf5yoikwBznBnqHVeBTSS4hrYpqiSuRB5kZxj62D/2QsbtrjOp2DFJy+1Oq5mWgLuU1FjNzn5NGDWC7cDF2hqWUdWK/hoMYW4IxrTg1Xiszv7IC2daJtTN6vigX9DxGMq67hkZnAkBpGaC6QTvG7JklTgGcrXZ8ZYbcS2NXnZie4sG7XZXuf3P8yDm2W18+jk6efIKiyCd1NStfZOmndMT2NPxm5DNU5rxKS/DW+nujUatTkLz/+vsFDVfS5bM6r7VKziQyn4UU8Fp2ut3Xe9IsvaqnKbnTtAtYIK0s8Bo7WN2S814IVg4BsYu54FhphOM5C8ezdHLkHP1qjD7evlls0fAaUzyZy/aX0nBPuxrh7VGUmEf5C/i6J/XRUfZChOO3GJKXbPArVtATLrJn5piyIs5jt42n7tO4Z3cdWI0qbgMfQd5T/9n4CEjP2pkkGXmnrDo2MT1NQJms2VBBaLxQUYoIKhfKLrCQ7QELHkCn41qaX6CFYZj6sciiVycn0Zeu6bOzIv5Rcbdhz/IdW3YbH0/B2KvY0p6nhcHJzGFDwTXEHVLanpWVDVxZ2XAitUV1TpdNutmxaw2C4rZsGCpR+/bKEqBdQTvPeM4DrbielMZrV7Sl0rJEb7TASa+muqKLOLqpRV6LLSKb
akUTaevwKJWjKCO6tUWZ3p3QMLpHeJHoxixo1cgItX/aPi6Mi1JgN/jWsA2lM1xMa/rubgXXAIGOQDFsWoMZV73OLjK1J03FrrFguLK7q6f3a8w9AECugIHXu8yhZfXkgx/N2VV0sysCrRMBqKdFHAOKrNPcbSiNZt0LXXitUrnWBq+1Y50f5F2UKUJR5OfvOSITgIhzBeh1tqXOWgVTFOqHRizkHLNcEVLS9E1dpoVa4p3D5uXZa7gzaJz2Q+S1UT2v4fIqpZIa21n0RuMag++6cPa83jWzo+AyeohWaJocRUMVjUOHpqQxGDTcS1hFaddauRG1UYNcmhdd5DWdVo7qzmwdW7QmH2UQozQ71QYkuIhxBuijRA8wAumOC6KrmKjojFjgjOpUcoeeqChJeQenkrre6bg2iLrnJM4UHiaS89j31I2UJM0aQCQ7PDebyefyU5MUh/cIlCHxnSEXl6gXgL4uLeNav2pAq9bSpcHojdWdjhJ7y8WREXyyt4sYdlDaaZ7wdWjnCmPtMEfwnCuwtSc9kSaMZrwFRlQH7gVXiCY7PTEzSc4XVzNXMRfrllJ4edcW/NfYSi0vaSMT4P6NTGVzzEODHJcT5nBgnssYEMS2CDBNoOUy1wJEIyWhj0XKnjuY44x28rdwT9SwNfdCG492wMm/4ck/MGGv6rIFTOum5pzjljgy4mA47EzMeTmQBLR6/I3PanMZbvrAq7V4yORpC/BwIF/U+wUFNGenpmkzwQTDyfajOoBsS8CEkSNY7EEQwwpk1Jgg7O4yI3cdd3RaxbIZ+xxDD4iJbB+qsChe7xiIMXB7ruiw+RINtOoJXFVVemu5JsZOE5eIPDAE09zcs8cca53FTZUIayyLSgPzaGYLMgqODofBTwG/Bcey
YWhVX5b4EpDiMb6AbUdLrxShNEeACrt14bIbDYYTatA5bTZ9UWd7nntxf8RmLd+xMIt+8GUNB49ZLa8rxdlZsEYUnFYWMISjYAjAYLutC67lZGxJPe5dTYYkwoAONxAKNJHyLkUeyNCtbzZKW1yOj7OV7XOAhdsUXtHdtpCJiE6SNTIy551PZTN8qwiM41YHF3CLbk3HayrQ8KCw4fAADzTbRxmEEbwvGEfgPAM0OFNgsXdwdpLX5Ct6fgfXm/I6OPZ4mF9hA6BIzACXVVeYfwBerDELcwMtX6SrIsAN1uUilADrigPmKd1aa3Jp4qNd7EIvb4epC97iIfGQhbqKUt9HfnNsNsY2i2m4sYU9eQtlJL6FBExKkQuvd0Xc5PEStv6zl2LxbIRBSLu4uEbTaXVyYsY2HaxvI6AUU7s01ZXdJvwylZ/KZrvL4xaTXbL9nvKP2ZRyrefai7a4GmwAvRkGCgO1i6F3RNMGsugyqThZlHrcaCaFJFQ9bGC7lHocb2SOzmoWkcK4453kzlO0yEXXtQrWQ2Z3JoLBzdsOife7Br3by4kV6kQA4DiBudf5GaS90NLtRbwepMhj6KNBThVqB+PBblLf1J4O2z47Uyalp+tD9mn6wOLEz6wTPLbcrxeawQRGY33Yr+WHdQt/LrY4ILF1P9ps5/BLNxwfiZvlHTQ3eYPpBFvwGRnDUUOmeWremafKx3Vw2F2Y1DQLk54777VZGzmLuOh1G2zF2eu4GYalRjTi6n0M4ASjsR2d0m8bV2ZiP4/sIVerH3es3uNySt6Q6UuOLW1t3dXfjptydR6bY+YE7VuvUUNZ6fcBAHtg2GnkM+ATjqbyOXkrP3XgAOAHL1MHZmQtn83MHJRTGrxnMwczHfRIEVgfy1L03AF6
7TI/BowLqXgWmL4AZe//xgGoA3ZoZHpy1nBZvjw5lj2fS9EkGKCdjdEYk3Z22+OUziV2IljGiWzmQE6ST+vEaKVoh7RpEgVzGxbXG6bJNiIh2Ss7Om3k7h4V7E10Zo8EFFUyosYumGhciQCwmU6fcCCwwVrh7J4T6yPq2FSWaR9gg6FG8IX3HnUxrjmMmy1M8FX6z7RnJ3J5GwCUTOH3YtQLaIDB7x6ZOjANRbL5eRyjKFXKA4bdQ53OpgdWWxjJ6BYjE3TK7NIpUza4TpkUxcb+AU8OZHEfOzhobCNAUaZJN3m5MkXdwHWwdtkBNNkOMuMCYL4I7pR8Fj0LmY44MkfGtJwsPO/JHxFzwBgMQVE2RnDkxOPL1frqRX64uYkkyMJ0BZe1zmD44gy5XFnXdi9bxzasY2p8+ww6o92uMbSr02p7nV9QQnMOcgBppyAG+q1n0T7apEvOGXHr/h/0v6GBZXa1Fzm+9ORyINyG6TY4sX11Fj1pcx1tA5G6XVB22xM4Bln6zcFvj/HSXOFMBoYjATlnvV92mTO6oveZw8Xd3cxhs58/dnv8s2xFgWRjJJc5eCA7NSX1KXfBvTDQ10azzmMcqa9dLvU9hsJG3pJkuhY87AOFLtr2UFRX7eZctFBwYcmBNKrqfefb69qzRr/Ms0w/Csj2kQ2LECjmrDHwTSdHRkhUM3Lu/yeRuxc7rbsw7ozY2+5zXDodbWZ799utlRm0mKDWVjq+ece4U/yYk1kz6vSxWjrvlMIhLnWNe2Z83KeRGvlIK1TscAUM8opzLt57WnkON4CC9ZTxHgqFoUN79gz1CJ7WsZBSCUVw6U36sE7Rtf7i9PIRZwW9gpcrwQzViW4X6cNBw7o8DD678kh6G6Pj+EednrSmQ/g6Onro
0MxuBvdVg70nO1uSdkr99kVLO8YsX2JzdgYa6Efync8luSJvyFtO4HJTzchH1Yxy9NCWctS9o/mEqouWvVzXn2YP8wm2dry59x7mE649zCd4aH1zdFSpLG2MHl1WT3Q2cTX3afYwb1pL7P26oWxCFwAkHZA1RAS8aUfaj/bpwJbTIluOKT3NVuRN3CBHszy0EOTKXMHlJIffJ9xDBA8UOAFz+3oCkMSxbIbW3enMB4aAWFSA2Q5ne3P/CZ0dVLFP+tBZFJfgneSzAuuQIm30UuBtdJK/0x6u45AwwxNoikFFsjme1C4XWcI0T1jlCbkMT6ANXicxZdJ94pHtS5Ko7ASDRvun6N0CxrZS8WkU37aFJ4YuwV8RZ1R8D44rDfflGN40an0y426dlpNXqnWMOY9n5yaAg9jRSdZT40WQ9GB2bppqTk3vUbPoqjnNiFb01DyQ26Om6ao5wwhlemrOzHhpVa7VXYu+dGrilMHvFpJPG+6Dx3NLo6cMOlx7yhhVJ117T87gEsRZQ13KyBNZeTojH8zK2Rz8N5WTszM5OZedkHOTk3LuwKQ8kZmSJyamluVzVvmpg/LBDJSH/6agzkwWykOdSahzYALKQ52JyWX5vIGLxfMGHUg6p2FACZy4zKEzBhh9vO0AD+5S1I0uqcjgVTEgiCi5j9FFJR35AquMgn2WHWbH2C3wdli0YEmUjOBV8DznDY/jpvOz5AaOYY9hQKldw+3vKdpfDc1lcTb5jMvLD1PXFgz7GNzwRcM6XrBzeWHuYj61ZepX8ePWKfns/InzhXNz7qQLhUsn8QCafOHKMfp7ch4LjJfqa+a4q2bh/Il87zyrpm2WV9kdrhH7OV3VaqttbdVsok/dk7iUWYbeHE1J9h02qbGUnLqakkZT
6cuXjo/NpOSr+aMUc/NeltSRdVqRQdokHzYk2zI/bMA8c9baWgbPedrESslcUflnD6iqJhksYngNR151/w6WxknmRUO1l2guGh35oiHfcJ/c5AeSYP58EwNTeCjphkxRKWcTwyXDc+iMjYc7bBaU3+QpOHTxMw4wgNhbJOGZ/xGP4l2um44RP9qRab+HC8RNcdM+DcU2dmzKR10VMKC6sgSEHdWWuUMFc6GKmmGhBGsM2oCEjUNFa/1vw1pn3lLNJWNpY3lZ2ZoV+YkfsUIXz0pyCTLULbEIf2AmGKFXfIE5uoYnIksOSZx7yjalHewewNnSxIpVwpkhgreySWd8N/GEb96+SZ1yhoc385sdjCHJJu6uLjo7THQV1wtmb4r2Zpl8WXNeFGe3DK440RIvrdn3eFGScoNvkNE9+2EN+RGUIPkxuUDScNlIM2ETH6NrZrHmY7wmm849wiUM4/gFB1PUz8ugn5cNlV2YolXOaetcRB+zWACloJCzJQDXZzOjBi3NcoFi7YL3Bj40YINNm7SrB+NxKqQwtNB/tPiAYB+xz88ZKqKId5GzMAmaLgAKA7aYtczWFhvIxS23LbqIHxYkf9Zy/LeUCLsdxfm25iql4xUcLUxKJxfMVrJw9uz8lauXCkfOzl09cXH+yqWTeN+80++xbIdhQdt5nRs9+qJhn4d1sOi6AbfPLSXON+2ZOvTLU4rqTjlPdyXI1/N0MYK8kk+t4HsR/uK7mU+ZN1pmo9YwV1LyOivdUUDP7e/j4fXEMvusUzOf2kSzDYZvdmk5v1Rcwsfl5Y696wN3o1ecJfjR0Ypkph1QTJSwWmV5GScyKDslYLjGzmHtFFU8ZW26Dm3hBV72axbPnUKn8CDROv1eh99p6FY2NwWdyuYmoUvZ
bJauBse2DvKtbBu2T6dkczOHN2Z5/oaUt55eFMGznfCfvHH48AG2ZF5KUryQF6nQVhKigWkByNgAsnJlyaRewZB+8ICczU7J2cxBfh8i9GRZKalFNxalWb7gA3puPb3IQqJESPBkMERF+yUnA3D8X4b9siNTB+Qp2fVuUdctGezrz2LP9nMsK3YXPsVFFNc5zPzOSl4D71uybqFLr3Qs8YbRmysuLhI6A4hykZ9+Rc9TUq7o4jzdgadcBs+8tbbOn3B8dj06Q7WkRETXbaeX2fQNkmEelgN/ifYm59FbyPATPTRxhKkJJFXkRzSWx6YMbOrHPr4GlSWlpotA5Yy8rbNn3OR4U3eVbbW2UzIW8aZlIdHeINljeXH2L/HbOciPyfBpKu7sxAy2P/Est+eW97g0NgbjtvKImGJn+lNISHhru155/8ebpbWU543RsiOJfQiGpy1TFq5WwjheAchh2O/jK/i9AmDSzqPWzWQ6O4qUghx+IO3ABAoh7uFzHcqiFRJ1h28CobUMQ+U7jU31Eu4+MVRrbYeff8vv3NTBBGkVM8XOxdjnqJBqJgtVy+Vi3hgFXbZEytoMaDhb6u2lQbZpFK/fEE/gjTT4xZAmDPDW/jRxSTaWAbYhpde0dXhlb64zpXg5uj1UduRu2hCB8YSF6swD8RWvNjIqauoQfS2+bCQpRisna/Uk5RzmN90/CkQAkXQ8KrwuBrWtQRNG5z4nfjsIeg4dOam18slro0v6rE7JOnMo2q41BvbBSoA5W6Qixa4i1kCC3z3M2/JhX9rl7Nly2pX5UpLs2i2yx+LHFfBuXdtVh1W+jYgPZtaphDEDd4kArz0YWPtLcPuX3TswRmwaz9bkRsZm+Mg/lptRXCv67sC7Zyv/2OQkXvWWUoyR
SX7uFq2JMZLjb1v0luVvN1wXnIyMzLP179mxXD7jOX58Z5033Z03lQjHyGS9v96H/sxlwggErscZssHOvunencj2lWB3jEnRjUnRYkORIVJyIeKgoTM0HsGVOn4Eb6ffShyuPNIaRBd6z5qU6D1SAvNxQ3G2IhGeXfdLZfLM4pw2RL7V3uRxLtrAekKH0VmR8Nw+R/systqU8BA6/x4c/66bvdWLf8fN3ttAIV7r623Wggk1KPPMXdWUM0qEwct1laETCBm6zwrGaN7oBGs1awPMdGxxdw5g3TFdS266liy6lhhdV28rfzJtAUSu4+HIc7heDXpkzhr5omLOzrIdqZdoT5BpBbZN1x6jkwbITclydivPAOmKG+mKhXSFIX2yC2ldHTuYyRzIHjyYm5o8AM7FwdxhfXe3O+2QPnteO5/nlx7rbGEKMCo3IRmdHo71dFZxqSA7okH3qeIJ1dssIOACgOFWWMnS9mdfXU/04Rtf5dC7jKOBc3t2ZS4tqh6yLs0Zm56BeT4GRtjVU46j9iwje+ZOBxmSF9o+MYw3Tj/LNuRo35HGviHJNeDI9oAjX6Zzj/J/h4GR2xLldBc26CX1jnzMgBVHclPT9igoF0eYA+1omSGbsxoSD+iWxwdJerYtxY0++IINZtd17DVcc/Rn0djl7Ztx6njHpMEM7bON5uYdkdXjUGTwKiCvzpjoULgcCbPfNpJhc88N+2gKItweenbtczNZcc5CFuUSfpdGkjfU9SVjtLIMOlmi2FsR7wdiaeqGRbuKJ3JwZwTbchNsyyLYFiNYu2fg76uatJHMVgP9GbSuu1u3dq6O6az1lWdsGp59u9D479iFDB0AvIlbOvNTWTr6N7sfN4/kI+DGp6zlUBoukusaePV0ey3bNqa1
Uv89k3Jbi7LxDDxp2tjHPCeXFwdzZb49mwnp8SVa2RidzB2cPDh9IHdw+sE5kEdaewF5xWdawVGymQMTByazM7kJPDcDGp+3U3IsBad5eVPFRZfK6MY4LrwYo2p2Wrl9K8rerZR6WimxVkruVthOcVBDdkiWR6bF0uysKeEiMFt23uozgQCnZovteZbELXmHFsPymkwLYPlSx76Fx+LjZi8fI3syctPNyE2LkZuMkWs050UxAjGp0suOgQcEFVxS6siFLqXR+vg/Wh//R3P7P3T7tX29AlIMl9qXdFod0+hbuqZRrxXx67yQzFcpKeNcudZumVbGjJNxst5uWMl8yZLSqQmePO2CU6+1Sjydr19S+nFg0mOmBnP5sSx0guVPusFti9Zmz64KrCxDiT7cZrxokvluxouymQxbhIC0TGb2nJE/a0hLbkyWR13ojmV3WdN8eXRMnM48qFnLnDfrNX6oFJejDRYt4zdVeDCSI9NyVpL61eMKuHfVzJ41CS9GYdEYxjsD+2KmuscZQ5J2QXq2e0ZIHiPbMfvIkdlHjky3HJldfrTZ7UdvgB9dtD+kJ+ojOf7hUZjJ42MOUzdu61g7O6DuoNzwBru4p+c4dP+d8Ez9eR1xAzxhk+3mYpsYttJndKB2iUi9lS7oyvGlCr1sdk92jz4TA3DUbQCOWgbgKDMAN/uySNop9WFQqQ+DSm4GlZwPA1WAFSYPouQwKFfybNqtPP2RclqtAHdUsu6BvMED8Zqs4SnsCrspaWSEP4i4KwR3peMCzrPtutTy1uLTeWNJw8tZjCooDipBvd0SKTFdLtofgKIEvu/be1GmoTaZ8mA9srfuKsoFgxKv4NC5bjZW8JPhNcPajCJ10JGkkuoORijlyKN07aJzH9mRfO/C
qa32UpfWl1wWwbyNDTA95fa2Mtbt1GC+XFczmI61twRlGHdO6WqFo7jBjIemN50VzWuXLx3dv5M5pFZmU2OpfGo01dm/w+Olrg0XG+PTIDzpda24gF+9EHNyKpOSnKIbL4L8nuxruKyro8CC04KCaoIki9ZSdPaAJLdhlL4B2gDPUp7nFF05VAr4wVYBXJ5NkxJyWdCQmYnpyRnZoIQeZsr1vLMmfsNamgH6HWZryw6EQ9Y9G8PO3aqGGskqk4dVQzEeVHPWpnL9QTE7ms6NG7hB2mWPtVEYkaanJ3I4l9PyOzAS2LkuTLsvZHBuqABp4pczSGP2J0NcywmjdDMqLwODGZoBKEcroWCR8YMjfLaTte8cdC74Mfl+lw5t9ba/O211uiPP5bvvQViAaZ79LUQKpfHMEl1Gbqq06edBk6SupLhu5HBfR7u+ZOK9qsWu62ghGW9XBa/RKj3qiTjKx7vwQWxs4bdWhxVr3dmwETXVw8VRmKdZQLESU4yiC7p5uwBpZIPOdj3b0c8kn6Gs3z5KvE7XmuF9n7O40926IG5ir7vZDuQnFbyjaDTHb9I/ydw4z/34J7mz5kl8tsNZST512dpj1g5aYS0akb+qO9cYyxUVj09WDhlKxdo8sKFydstbTNRo2qCNqjN8NJ8zwFKu40ZFucTn/psS33My5iiBPgqjO+6mPLTFA8b9tuuW8JN0JSgqdY6qeuf4UpGE5mg3lU48AyqdcFPphH3Mk1HpWB8q/f+JfXKCryG5yBk6iZ1zRMG0dxPjsQPc8M+XNTPsDhzRdLb/d1HjfxzpSfJIz6nbKaT92Sk8+Uq3dM7iM796GObCz4KORrxK2vpfkuF17dmV4f9VEa7k542OvKhERO+3efCj7vb5OWTKIlCb7yxQ
zmjqYvocG68eg8d55czYmLICNq1WbtUbF9u1Y+a6CbjVjLLZnE2LZyQFBPHMyMgC3cyjLmjW96Bkw7V7eLFzZnT0aeDwixm1/KNGB8m54v5KzxWtudbvS28GXg7fXRAcFGtI1OhBMcSi1Uc8yyYpl7XZWZV/i8/E0zmz7hcx1dyojuHWI/r6WEo+JuWPjXYl2guXosg+MESnjqW0tb+IrVqvpK9CtXLLnLiKnzbGnV9id9pi+oLEvrhlp9Nnj6+2zBut7hqunMX0w1Qv4srmX2m6uplTXSc6vCBcZRbTFyX3aRFXKfz0bHfjlLaYXuhGt2GCA9xdmCUupi91l6av1u+JHeUupi/vhZf1kdoeUlrpi+lHultk34G/ShcVcddF3CN7MX1FYgHr3gJE9b3rc6Y8und9/LLgbepj9mL6MV7fzVaz0VhrrnZ3macuphd7OozTs6v4PT78hkN3va7cxfTV/vKH343sL3+Us5jev0c9cIybe1SkrMW0pvWvyj4B1L8uz1tM63tULtf2UBfMWEwbe1QjuvdXM8aRotZH4NvVFiODa8Ip7lFkMW1qknMDS6S3GO9bH+HwFlhMr2i98sXLsE9K8ph0XyisxGJ61UKnHxik1t6IMFqW9saCPhN4ewCQv5gu7w2CDs5ofWtT1mL6+l4ssXV0b5ZwPa24WeIqZX+S+yre2bSHyvcWWkxXtT6ay3XbqLd7hdOTtwhTze4+FbWW1r+qK2cR3IA9DJ4tn/0NDpfNuranxWLqehsIXJ3X9waxt2R7CyymN/oAQSPlVbOeAcMpsphuaHsNG1TKhUuPhrgLLKabjoJEugtZ+tEfBNOPVl8FowIeCe3fGy5Q7dv3xt7cC20WzRv9SNy33GJ6sw+l4W/PcL+BqrbVI101
jOTgWFvsV6srdzF9o1c8S7gBvHdc4smL6e3eKnjID12WnrGMpy+mb2o97hC7ufeq5fF63SLZOkrXBbG3zmK64GaFXdGNIPvS+NUSflW9r3S4Cyymj/QVEDzh2I+PlL6YPmrxDZ3lMn6L8eoafeaDqOJJWEwfI3LIK5TqOJ/O62J6zibzRXO1DN5dY+5Gy6w1odvWVnabSbcpsZg+zgAhWscci3MMVfIEx1m+YtgZVxC/k1bGFh2PEbdw8nGKIX2TUm5CwmmW0NRoU6/YxEJnNNpxu8L2fy5omyZl4qkShSdeNJsw0aAub2msj5ResKh1kyUaWw1tvc9hm2G8OjVtbpqNbbGkHk7V2AfdYdJdgnmY61BJqfsICju/a46MDBdnrZMzeXacRT18yTqnXqLPvGvFokVFtaBBQsNcq2+aThokXb50fOYS3ymrtrEQnoE4evX8/MVzhbOqiSnEchAuteh+w5rztQXaI3tDcx3VfMzwzgLxa714x6tZhJkZXk7LT6jRkQn8JuXxhVMwcYMuneIXeEAXFLxJNUM3Vq2wT8oouvVcb7cUw3oBnwNKPYKXgUChFG6SXfTs9ObbqSlXAiCsKMBI0UEYXFDfowKWgdkdrwEN8RqGt0bWVQULSUrdOpHMccp4k6jtrDeNoGelzmL6PIjZaVolxmN//FudSKAyM3swn5XYDHa93sRvedIxnD7HSuwCMHe2n9Ul+3EZJZQ/299p5bFuJ8P6Dut+59OBRUBTE/dr+MlLugj4jATT8scMxbpRxPqI620wo3yGGD0SXvTE0GIfgbWw0nXAANrUwDhBc7PUXH4Fzyawr9nOiq4XMQV1a/jRRvzGody9JNT17qkIxfFjXni3e1aS8vjQsTqEPLhtj5gUO4V5n/BxGfG2
3+x+OSl0zgnjIhjsjkQiSf5vfDx5qWQmmyWzWh2DwunrTfqus7lmGGO0MZ2+zYsf+Eyu1k3I1EHF7eo8isDOhyiU3JEUC6oJgPgnoddZyCOpm3jon1Uzi4gHB1EGLBc2qqebPDiiRDpdYOrthlPKjghFIlSq3EzqZfzyX7W+lYQXo75eBry16hrIWdK8oRmt6nYSd/knt0paK7ldbyfpZt2SWaOXNn0Cykyemz92+Wzh4qnFOTVL23L4d4mBHtjSyfoWmlU5uWUmi/XaAwBBq7Voyw4HgCXx4p52VWuUb9Jnk/Hwl5fGINdJ0brOgYV2kmCOkw+w46UPJEdGkjybQJmeXGmHKM1y0nZ9hzqMExZhtsrVahLN6hYhyAECyrqJWNOXCuYWppP1RvJofW2tXju90Ad+mn+t1ttOJ8IvnrC7w0J/DF+LSdQflrH0gLZWfGBZSrI+sERxaVl2xfiSOz1SoaBc9WmtH/E4eXjWUopJZ2q5G3NBa675BEHwvSo4d81/65bv1jUf/gRu3bol0C+lCJgnXAveYgmhW/yBElj6E/AavmVlCFjjCbuoYGUJ1wZuOYUQ9q5v95oPS0J5hPSEhcQT2DzLwBf/rV3h2r5bt5zqg67nANSDPxZwd0mB4fCEhQPH6gleDzOwNv0+QVjtYvO7DnzqIJaI3rrlAhvY3cVi/l3ehSeoAQYXO084W0jxZNbOLnRlEFqzsPc/geX8BM6Hj+6GeI4LzhPQuyeg+hNP2Ex4Anv5BCsd6ar7BOunjQo1H8L6nIoEiEF6AjsWv3XL01FkwK7/k74Rn+bThEH41YUA/BrCfvgt0q8p+OB3BSRJ863Sb4nKlOn5Ov1WhCD8VoUo/K7Rb01Iw2+d6q5TmQ0hDL8NqtsUhuC3RSlt
KrNJz1v0e4N+t4Vx+L0p/F/4LQgZ+D1CGB4lCMeE++B3jiAfp98T9HtSiMHvKYJ5muCcofSzQjjwocRfJ8LBAb8vFPAJIV8o4rsrHAr4nxOIDfrg1X+Pzxfwgc4890VBQYj5A0FfGGoJwedB70KhoDA4INwb8N8TDkNln98XEwIBAR6Dg+F7QwHBL/ihjgD/FwJ+IQhFfP6g734hEIRE/3Nj8ArPXxMKB8KD99ybDMbjghAPhZ8bEoRwPOwL3RMbBHUV7vEPAnohvw9qDQRCPn8oOxAa9A0NhkK+wXAg4A8KoaAPGg3eE75/MCCE7xJ8QJe43x+8HxrzPT8OaMVCwYEXQCfCoXBQCAYDIUAC8fDFAyMAPOwDjACGEIxDJyE3PPCALxC4b0AIhn1+P8AXhKDg8w/6BWEw7A9ik4AmqwQvg777gkI4FsA06GQgFB4Y9EGv7wvcEwiGQ9jPQJBVCQGl/YFAWPADzAC0FQm+YFD4muDzQsEcvPoGhK8TBnyJQb/fH04MDAoRMR6KDwjhcGgiMPjcADQ8GAbihMLA0QgwAPkG3IsjA++WHvTdPTl1dzDoC/pD4RigAA0hrwRAMzDgB0wBma8FvIGNodBdQI9BqA+4Q89CgQEgqRAYHAC2h2KDwecMBIEAiDrUBu4KwvTzn+MbCPvCQSAB4B9KYOMhH3DQF/o/AaCQEPjacOA5xA5IDwr+QYEQ8N0bgoaBMPf77gpGIn4hLgwGB3yRrwM8Bp8PqISEBBBJDD0/4Mfu+QEvwRdI+EOhQGAwEPYn/AkQImEgJNwV/1p/GDmCvQr4/PfeFYAOAMZAzwj22Bd+4B5I2Cdge6FwBAQ2IOD/gAPBGPAdBCAYZGjFBoAWIMfBwKgMZAKy+cIHQnffHWI0hO77
AzMHQcBjIBtA4YF9AsibL3gXZPtQNYIIFETJ50OxRVIKgfhAyBeHfoeD8AtI3//cwNcOxhJyKOwHWt0Vf84gUiU+6PPHA4OhONQJ+cNfl7jLH4oO+gafH44DZiDdIAYCdBHhIi7IwYDfH8caQNwQoga0GvSH/AMgmIHQ1/ohAWkBigIdDQAPQPf2RYS8EAiHUX9CoH9BISmEnxMOB2PCcyBdQKwF5KDgGxSC96IeoygJ94MQIJGhgwPY2XDARz32JaBHACOEYiEMCPv8qNf3xveFQwO+oG8ADQeQSgF6+fyx+5BoIJ6+yMChASHwNV8DOgCWA3TLdxdoRhgo6hNeAHRXgc8Dh4VRoOjg8/y+qCDMhqLPA4m+G9RTCIwJvrsfFIBAQAcSWOQ3IB4ejkTCkcHgC58rDAYGHvIPDAwH7goMAFcBOSAb8Drux15CBxJxYWDsLsAFehEejAnPhdwCECv8NQAOug+sAioB8tANYBRITQRwBTkUngfgQB+h/UEwbXFAIBEPCSNflwiHB/wDKLqghkfCwCyUAGJRPOIHS+r3D/wfH7DyhbEXog3ExvzheGAAjQn0ChgC3IO+gDBGhEGQLCiEsu8D+wsKExASRwE4mQ3B+iOQlQXTMRBAiQ8jAYCUIIPQawGtrrBvH8o7tA9mYwBY/YL7fFgltm8fOkCgpb4hIfCC+4Qwarpg5QDVwlAFeewTjoEKvygaBZmDV+CW8H8FYUggC++DsSqYAhVKgbCjIbizf2TugN0+IYLIA1ghEsB/QaATSHbAP0DYQQnghlUi4osEIohj2JWGsogKEQIBBwOEqohcA0z2wCbo53louIL0KiBDiWBOjv/2fXGAkzQIVJ04Qv9C9g/+ATbCkLcufCYAeuF7r//JJ/3hfeBs
FV7/9rf6owOv9k/5zgGxzwu/POCbh25dEB7wPSyM+S4KX/H7FoD+lwTVd1l4n8/3iPBKn++K8KMh36PCS/y+x4Qv+n2Lwjv8vqvCO2K+/cKP+fyaJhz365rwezG/oQkfDfqLmrDgNzXhgz7/iiYs+lc14YK/pAlb/rImmP7rmvCYv6IJh/xVTTjlX9OE3435a5rwOzF/XRP+0+df14S3+PwbmvDbMX8Dfv3+pib80j5/SxOe8vnbmvCGff5NTXhTzL+lCb8V89/QhN+M+bc14Y0x/01N+PWYv6AJ37PPf0QTfiXmPwp1Y/5jmvD3Pv+cJnzW5z+uCd8Z95/QhPfs85/UhN/f5z8FyMb8pzXhr2P+M5rwgdi+dwG3C77opwMPvDn2+egvDL544GWxl8Y+FPy0/8f3/WX0L6J/Fv3V2Hfse0Ps9bFfjv1G7OWxfx98WfDfo/8W/dfoF6P/Ev3n6Beifx/9h+h7Ap+L/mP076KfiX46+l+J/0j8e+LLiV+LfTVx+Mm7ngq8L/re6Hui746+Kzr6p9F3Rt8RfXu0+ifRP46+LfoPif9MvDb6j4mnAl9I/FPi84m/S/xt4kuJv098NnHzh6L/lvho4iOJv0l8LJH9F99XEv+a+GLiXxL/nPhc4jOJTyc+lfhE4pOJj4Nr9VOJn0z8ROLHEz+aeHPkI/EPxz8R/nj4XfE/jb8j/vb4O+M/HfnD+A9G3uX7xfhr4j8ff138Z+Kvjf90/KfiPxn/ifg/RT8b/dvop6Ifi34w+tfRD0S/NPBX0fdH/zz6i7Hvi70y9guxn4+9LvZzsZ+N/UzstbFv3vfTsZ+K/WTsNbGfiP04kOfHYq+OvSr2o7H3x/4q9t7Y22J/Fntf7M9jb4/9YewvY38U+5HYu2J/
HPuL2Htifxp7Z+yHY38Se3fsh2JPBZ4K/GDsB2JPxb48+P2x7419T+y7Y98Fqa+IfWfsO2LfHvu22LfGviX2zbFvir0k9o2xF8e+IfZk7KvR/4p+Jfrl6GcG/zP6pegrw08F/iP6yegnoh8OfTz6N9GPRp8c/Ej0w9EPRT+c+FDig4kPJP4q8f7EXyb+IvHniT9LvC/x3sR7Eu9OvCvxp4l3Jt6ReHviTxJ/nHhb4o8Sf5j4g8RbE29J/H7i9xJvTvxu4ncSv514U+K3Er+Z+I3EGxO/nvi1xK8mfiXxy4lfSrwh8frELyZ+IfHzidclfi7xs4mfSbw28dOJ1yR+LPHqxKsSP5L44cQPJX4w8QOJpxLvjXx/4t2R90a+D35fmfjexPckvjvxXYlXJL4z8R2Jb098KPhtiW9NfEvi5Yl3Rf408o7IyxIvTXxz4psSL0l8Y+LFiW9IPJn4avy/4l+Jfzn+n/Evxf8j/u/xf4v/a/yL8X+J/3P8C/F/in8+/rn4P8b/If738c/GfyvyoeDfxf82/pn4p+Ofin8y/on4x+N/E39j5GPxj8Y/FP9g/A/ib42/Jf6B8O/Hfy/+5vjvxr898jvx346/Kf5b8d+M/wbUfmP81+O/Fv/V+K/Efzn+S/E3xP86/ouRD8Q/Fv6r+Pvjfxn/i/ifx/8s/r746yLvjb8n/u74n8Q/HPrhyMfCfxx/G3/6o/jr478Q/7n4z8Z/PP5j8VfHXxX/0fiPxD+074fjPxT/wfgPxJ+Kf3/8g/u+L/7K+PfGvyf+3fHvir8i/onYx2Mfi30o9h3xb49/W/xb498Sf3n8ZfGXxr85/k3xl8S/Mf7i+DfEn4x/NfZfsa/Evhz7z9iXYv8R+/fYv8X+NfbF2L/E/jn2hdg/
xT4f+1zsH2P/EPv72Gdjfxf729hnYp+OfSr2ydjfxD4a+0jsw7G3xN4a+4NYzP83/sjffvyFf51IgAOR9CX9yUBBGBKj8z7fraQQfKjwsu8MiuAmPpQUCr9Cj3f7hGFf4cnfC+J/8J70Vab9QuE1kPAaSihQQhQqvI5VCArRaIvgif5qKoR/1s8jxKGf3Be8VfCFrJaTQWj5LqiZDBV816f9VSxagpf7qtdT4BhM+4cgLzjtj8GfwLR/EP74p/1BaEpQfH4Ek0dHqAD+lS8Zir4K3KBbLxQKQ5VUcL+AwIRUoPDEtP9YMogVY9AkNDz0Bf+wLxkQ/ccKT5wFvAKFW1Ak6oenMWEJE5K+oVF8uTIX9wH4AYYBwBMJTzHmi3reoQa8BKESYf0UoFbwsUrwJxhNBgtD1/cL0buEAtLpne8Whj4SLESjcchHwkB749GoxZKCQCzZhz3zDX0uEL0E3Qo85If/JYUxQUj5kz78EzgOdf1xmIkOwzQvChVf/wXfdciBHvGnSgryo0kfoDmMPYE/MBmNQtloVUBwc3H840P0P+Gfj1OnPgjwzwV56vuBbgLrx/v9wCtK/Kj/FKKOj+928t+N+ZD0iuBcnJKGXroPaww9EH0uvM+BdAlYYmi28FX4F9jAHlv9/3PA6nt9ttSEHalxZGWYWhSQL5iBsuJjspIMkawUvgICgf0loQq7hSrsKXgnQkWwkuGoiEQBcguF57Ug+cn/CmwUBlsNeBzcpDd4et5moxF9AXbahS62lgwP/T5gHV3iPROOTA7Ng+f2EIiEUJj8chRQAWoEFF8KZJS1jEoWRCBDnxpAVEX/84Z+Ivj8ZJCRF9AdyrKHADwEo28AV+wWUOJWc9iP6bGUT/QfSsLPQ9cLwkkk1TDATnHQ
Agp+BP8cSoUqoCD+1s8PvS+QAg4eQ1kg2qIYPwSSAgmhwk/dOs0k46HCJ4Q1kK5PCLXzmDL0atLuY8OkD0DMh0h+/a3riHUVzQIKAJTgqQJPBXnw2fLAZH7oRwai+4FKTH8DoL8BprOUP/RxtFSkRL8As5lbvl3fE0lh3DeU8hX2byDGUgCB+QqD9DYaADU59lX695G3GMGHjjxp/bsFxeyso0XI+qr1DyH4vxy+C7vtK9yzMce6PQh/GVrg6yV9R4QDgUFKx+aoUzFUzHuG3uR/ftInBQaHwYIwZJOB23XqC3anRqCQn2nCq4BT2LDvp1N+QqAAHAdBAUqBAeHkAvs19A+BaB4sg0uzgL2oI1LgZYDkZabCQz83gDr3YwMoHEM/H6WGf8Ln1r1X+qPRji9wi1kYoGiAeo5GhoMOPEQ2hGf5KCsuREFAMCflLwSv4yDx4pcMJv1kdSvJQKPw5De8+CU3Ntif41AcyvpTZIv8FgQyKJVohnXfR/0dE+4FiANnyIhAV6/nhXvpCSUIpPS1YCqa1HHRP5QCgl5PBYkd89Qf/+uG3hUEAMJpNI/MUFD+0HXs+5cjgsCt9xBUBXMQJX4zWqNhGOLPWC3g1IneDUgOfRh0rSCA2A+VotEprtWDKdLAkJ8ae4mP1YaOXABxJBaCZt+PbPi5fdHoT97vux8l4qM+MM/7yQwP/eEAEPpn3h4a+i7fcICGl8JnhOvDz4W/LwN63cMGs9jwgDMOfL8PdRfoypMCha/6NmAwTgQwqBXFIk8hv0id75727y8A6KQgC98HI8b5OJBk6PdC0BgMTwOi/40ADTV/ADX/tX6kyMCY8PWFF/tIFuD5DbxbbyMuDaApuWfozaHns9rD0OIA4IAm940+VM2nfMDrNwsb
RBnIg2Jv9lH+m3l+tPCkD9GjvDexvDdR3/156B6zQkkc2oQh9fmsz4CwALrgf8jPCYGACrGNlI9x+tHUvoJ4fXiIKUMc+hwC0Q2egNz4mPDCgm9jOBRNDhUGh36RBu39hQEcRuNDZ5E8sVAURlMwzcODNuRhGouqw4lkiDdR+Iz/+vBgNDlI2jEcBQzhTwAfk4NjwlBhCHs1CHKBCWAdCv7N4SCKP4wLx+P+JJgFFGbAEGUscR1gI+V43xg93sro8VZU4d8aAM7ZqRVKRSt8Is5kRfQnQe/DhcETw/dzVR2OgOAmzlu2fH/hk4BhDJj03OEwE1N0zYDpp2kkD1UI/xDhGAWbz9BLhQHB1F0nQeXRRQNaBpJ3VSw8w0jiuwAaGsjkXYASjrF3jwm+wpd9J+ICAsRxDv87/YLhe+Ev2JAwwB6+D4UWhsd7T4B4OO0l7watPIGtQRa4TSfiOCAPJu9DECeGvuRPwfi9HxlB3AoTeQdT6GChccDa6I5ABTSyg8lBGCEKb/4EjNhDDcU3RAVskoeHgyhbrGNcqpL3Oz1BHytceJPvOFKoIJyFzkQ4mZOhRhzdKCEZAQlNxkVQGSL1PkQPdPc/0Id7qY+wDKBrBr7FB2mcAz8K/rLh6M2/9E7lgP/d+C4cAMUqfOkDQDKS7FuWhPf+z6a0Dyn9OdD4oWgssC8YHhyICf5YJBHyxaBJHHeHUsFxX5hMWuFtvuuFX/tGxGHo+tAMUOw+EBLOcyyVDJ1BtwTNYgj7DnLvT0YcURgETgG1hVDh/Z/3RVODhZe/xpccLLz6pf6hb/e9AB0pf+Gzb/FhLtDIv/ECdKr8hc/ZST5MEjgmfzkOw9CMRXxySSn9394PRBsqxBJRjv+YECRMcGqBtPYj8Fbh9S/1
X6eU/bzia3PwkISexeJWVVQLqpr2QcFJrDrtz/Dyn34bkiKDFWKsAop6V51jrM5DnjoPVaBO1KIw+B0HAhd4gU99Efv3bgGhRqwS0/5rPPsVL8f6H6XsfVY2uCoHA+u8xIs/jgA+TyUGozYLh1BrNshrHLyOYh9mXg/gSe2/wudB4BU+Xv//kffuUZZV5b3omuux99p77V01q7saiqpW1162UB2q6cI0DUIrPStUFyA0JPHByckZGo9nhLurzbWKPsg5aagSiRA12CqJmEG0JSS0CZ1gDvEJ0ryUE9F0DEdJNJEkJJeMeK9cgxETsO/3+31zrr2ru40ZGeP8dRmDrrXXmmvOueb85vd+NJQdkmYcZdWsGWbVN3Nf+rBx3/yffo9kOxphbnK4tscHwluf/zLeOsC3GoNFFkgBmk1wnhuX6nA12GyP78HrX4/cDDZ7l4DA3aG/r45AZkF3x8PBjfsVDjIdBwd1aDyFh5yIkDt0OPT5cYDBYU4xKciFFQDebB5yEJuUmb0f11uibxjXXFLk75/Zz5leCs7C436XgzjY0mwT6W5f2cLW4kfOH8/pj47dJ4sCRGzL5K5BMzlDgNTDCqlzIvkKTvg9Mzl4U/uUBR30+agJfcqPW2P58eMm5o/Dcd++0cnRIx1vCYvNLg27jEoBs2sgqwq6FUL3+gpHclNpukKbnopAPuQPePo0YK2iXCewo3xiM/CJwE/XkJn42wifLnT/taBypB41mWvIXgsxGi8T4bFiXsunu3Rvv2rjFJFDMDxP+BMBE6Skdk+b+mEHQgnG6wC5X6I8xXuEQZwvG8v6a38sM2urPGTGGjJwEQilYt8G2RqZXdmY8nxT4G8iz9+QLdmuJI/8yybhfl1zgWxZE+83y5otunCKL0zH
F5bJkrBXY6BFG9zLZSncGFdAiW1b2LfVmBy977kSOp2uKH+UuahwK+BXfs1ALnIdkcPs7WnVkBVtYGzhoO0lmC7Yf1mkhFKbbC44TbDE4RK0M9wFP5Gq1J2r3JriD9Y53E8pyJb8YzCV8OBR4ZsfNfpI/sqzx+pnj8mzx/wz/pWnT8m9p3iNjziXH+LuAGziX7fJTy4C6+d5PjBOYD7OEDqbXkxcNe3VP2/uo883C12xv9ciFyCkFzvov5to3Ng74kmsyGrc57JitTrT8YHYbhGy20FH++zpZUegG2oZuWPsf9we7+NlQ3a1kn3ehGNPdlFom7I/P5D5/6qs9QaMu0EZwyaGd2CrFAgU8vcBDTxp+pDTilXVRgD6heMvzRTES/wylIeElF+iwlFQyyTKDia6r14DI/IJEYH/CbATkWYREtBxSpm1TReDBuhzreKVnAoEIxXP8RGzYKYiEDQvRUu3lVFZyVAWIAYWaWlLrRYTeBUJZl51XF4OtY+kvbjwgmgZF1fXQk0sW8lFVFkr56Tx1UK636i8TO4wdVAL+9FkEjRlNQajFXtojCAP5hWOhlFetDSUZXEb5wQKAlwXp3FY/xX27704AuCRe9N7+jLmPojTV8aQ/oPsX0v7lP1rTcCn+VME+HTnBcE4NFoMZPgTCe+fEDRqTk/yILrfZLxMDnijWHpFEOVej9eEFaeISVXfwbhQBdI9se7O3TGPxd1ciJtij/Xcu1qCCTbrvZ5IbrV2EUcUcr9Zq2gEV1qcA2GXoLe6ep3K+ZZ4mB1UMSEImgVgYHwPmG/o+NatVbPYW9Piz/WrVHb6cUzXvEbX+e64Bq2HdfIPU60YqR60Q5nQzK2a16kc+ERcxSpwE8M/EZO0TMePx15v4R88HvNIQlW4
5oUj4f5ja+8/pve5JDqPR0H87ZWVTlCItXzbqG9yWJscjuVzpyLdjHHF9cIS3CXEYQUEsvgJ6jco2Sf+vKaqRs1A59YcRp5QaE7lmwvwMougCknRiUpqxu3Ncl/WFjDozl9yR57lgS3ui+N0xVwnYDZLDXRYZuldjmLVhMatMZ+SuS9BgzjwOpADAVorMif1FMC9E3KZn51Yl/Uyt//zhhpkeyH2g22elDYluC73ld/CwxIPDR9KT2cnEV7kuO6ZexOKVqm9sAAYGoV5kbHkvZm+fSJFS3ua0Emh0TOV0NQd8rXzIno1FKM1HBCmDN0QhEDUyZtNGV0eoCnvGHKApmzuFuGobKjGCHBpPC9oDzVkKGmo4iMZNxC4WSCezOu/of2m/vu/ehWPJyvcKlAVKLizBUJ1FvbNk5QYpwXcC9qVyZjBgSKyxtuGNEl21itaeW5iz0kAVwlnVdxHrG887oGu9YNGdZhE5YLUanwIrsoomyNwsxc0NyHtzva6fPmQ/TAOtDcn/Cp0wtTb1raDqFLKqV8N3omEcJwKRm5QTCpPFarXrES8QttI20baNtK21OqJEOq4jt6GgIV/I2GXh8J+ulWcZeKBuk1unY+dSg7VqsfE690TrywDfYiLydCZIi09ZcIFyoH8WmJaXJPxnlGUudGlS57R24gHExfpjysHZoDnU13YGTn+K2Wc4fo2LuhBI6KoYuuGYuvxikrHDS5dPjciDZ+osJf40rP41ubkoFm5s0oWl3qUXTYK65FeJB2LELqYCWDGi9gCaPSyV08VAojc/xzWE8+6xGW2u0yXcUL15MZlLuvC0XhWoVZP7LtbCu/c7un4DgOVjiyWsHZg9HDvG+BWqxRHSM6a/XRbGuNKmYMGWttbEvArHe2I4kmy
1WzsteTRF6HgbQrPn4s41iyGIDUGYDfnl6lckfk62M6gXEk4/2QXWEvOG/1HitClWwHI84xshHRdd8dD6Jf1X8wS1rWhTAAtDTLronitgZ5dUEoV40/+M0rw7LcDseCjObNPcJVqTOM7+zxeatg78aM3/+8wOnlldm1zmiLNHhNhmFyB/Ut+lTPCnhQLQwcAbICCDFDYClkckmGQI7s7XXFxRqWJ8myLPYh6hVKEN9e6/VQlgS3RNwXbgctLIXV0PBKRPf1OrNaZXMSKe2l+3KOg9S0DBb/773bbZDiR8ua3TG01XFLSFXl93LfiqolmjaCS3RI9aWjGk4fPxMH+pDxG2RxrC94UwZsb99ffi5T/cCfL5ACLmbuWGv3I3lZAshR5OyteEv0QvpcrfEZR1MhkX/EPcdwQosfzojJI1Xi1V4BXzVIQS0rU7dKre0ksEqsMeb+5tBtN1vosEZCgtTZxUlBlSMIhx+myLvSNTSqjEge2wD+O/eM0PAZVMLDKSTsvp1Lt69slw+1kK/dq+4m9y7hI8CLehP6B4KBvGbbSP7H+SWhtzXCJwz3Ua8P3moVem6HXVlFlh8rkUGkO7dtXtcrGoStAFHo55ymISW6R5Vs89LoqmgJRhUA6JQ2IZjJQyhwAnxU/o3DrbVLeivRdIxQNhgDsgH2/cM6yWUdgCUowr8PRUpeXIlkIqpI+/yTqqdZYKAbQoz11sigOxrH0rfsYza3+4OjR5rVzb79+dfWa1wiyGbgF3Clk6lO1ZwCOxL10AxCMjSucSShS3aMPQTVVCYF6PZEVfQjOIhWFjaaKrv0P8sYTD6Xg2CJ3RJunlwNyry2T1woPgQ1Hg4i0GR8Uu4NhaDCZ7FNu1p4K3kehX7HPg95h4SIZ6GCY2hrP
BW0o3/AYb1zajXHFhmR97xyM1/N25bh4sKH2VvmMKZyL2HEfFqZUFAymM/cbYMOHLH/UdcTKjMhDsp1bTVnG8g/3Je6l/pRviSrYRnDKga3dA6pFsE+JjEWZOVio8oqaladkJeS/a+R0ifxdgrNY3CtTfMnFU8sqyE/Hz0LpcFsTsticAe9v3zl3w+p+vBe/43JlrbdMFvyciBbZ9yRTmYuLHkDkZqCIm00tJ6ajAxtMXGt60ipbrhpulQYQYZyXcDnf5TOaBnP5UMgJZOdS92i0oLyZHKldkNYE530n2pWuqBaiQ8z5fzjB/CnbCR0v2MD7BaBJaID1y3Tlf8fAcMB1PqiXwg9AKRTLo16qTEkiDyjSYBWbdITw35O6j5nFkTSGe3yhM5I+UvfP8pfOHC+IcH2QZJ/SbQpeWbhn+yum28CpxkSafGbPEOQTAxuYJS4Q9ilfkk+fuHpBHqUq8YELQvsZIa2/W8wT9EMPbw6fhmVmH1e5G3KcaVno1ZRA4lZLvVEuKV3WxfPL040LvWVxy/IW+axx/B6X3wdj3x1muYXODv8U7RIy8btm1zKUcTWgUlhxv6/QK3gRHxcvcAT38l2e4QPXvyuIgBsXugGPZaMFqIjA1PUN0/ZKhVSJRrYlsr12IBuQlcCqC97bQWEpxoAZ6PnXIxwWBTzVG7bdnxMk4HPQK9Y0/prCijuHGFbVEmWZ23tp94zcuXoj1se8D+HTnU0Ny5r7JMgvBy6WTZqepFcNCH02HatiILKflW/kJLrBoIxJ4J91C/rDylRx2bQLvQb/jQlw50LC13mn7kajs2oIYq5/zhJPl7E3+G0E4AyesSluF2UuPzC9pvyFZje2OwdHFYhhJBZSy05memRQpuka8JmmV29u0rsl+EsY
VBuc1FfpUCPDsFVJ9pmcuX1H089pm744618Mr8n1z+qbJrwZhTcLpWYTpVkIG2h0pa8HaZuZ5L3K6EantcuPW7fo4vOMGoLLRDHHaSU5NBcLRHwp2lUlU30sS8LDC6Eo95MITeO+rnDLvlb4br6ksEoaFYP9yYBtG7KVk/KjQeSMH2WDFtmGXRaZ2r5feHK2LKGn7NpPCwCTx/+ADFZwbhi+AKGFYG+3F2WreCwWOlKLYUrSE0Vs+DUGTy/o2ly8NOqJA0+X/bmAMzbZ3eFyenB3ZnB3dnB3B+4quruwStTvi85CsevuCvxaxvE2Q4rIwFY682pqQXATx5ja7Mj+TlGjzpJ9yV0y0QmlYhiRlYmOt0ZdsH5LxOhAcOCpF4HN5QmxuWrw8KyUyaYFjXLoCqy2NzTrPAPSH8siyo3bKmF7KYjJoha29mcRWPtAXhRn4kzKrOgfoZ9H2hxtjc52yRJdJ6TFeNC+RsUHY7JX2IOZiPqMExliVbkqIHkQvhamSXZHbn4cJ6vBublNu7pQe7xbEAR5u3HQn7zfafpjF07xDAi5oPeH6bcDyi1o5MIufdLOMNXubq5YP3KdPf2ZKJPDkSvnJrvwWCI/tceODsEuoB7AWHqYx3GJwbYKa3ogV15fWAlYxXpkcgzYwpSyC7xz7jbY6IKWFEOm53DxJSMiiHAyR6Ja0BGIG8ge3tVSzjF4Y+giLqldLVVrlwSnPbdOmKDiRN6UgiTp67NOGj2uWh0wZpEaP1yEywKsMcZx8TKUZNDP/C14Ivj1TVDFshU8bXgtdLso3eLYH4kgUE2oIw9Q9iXL3p3nEPx5XgnGTphaOiol8MASem2WB8qi0swdjV4n/zZv6gH4IGjxKZyYdlNz5EUtuxDk1rKKL1EQp+ts
qd++SWgkvn6T194Db/pbs1RDFmce7zeW8wtngwMZDp3AwS8GJ7L3xqY1pNeBfPb++C57GVEWtA7YJSrlea1WIhyRDIbivhxcaEtal8giNCB5EfuBGsf2bFBibDxFz3wehsHI/YFZWCYiyWmaTdUSKFQ87cE3DL86whi2cdJor2JPBfwR0l4bpKogNPihUphzINNl5Kr0e1O4Wf7L0WTpvKiljzr4/gwCecYvhzUUu9NSGT4diOf7DXWImOrRaIkQXambVFNERSB4+j/vBkKP3VHfJvZtRtDGJWta+CaJb7KBTdK1TdhGBETXXHIb2SArVJsXFb21GnmKJ2fJh3/SVJH9oIDRQFF3lwjXG4Gh3v7GywRI3/MIPGkiOl+vCMAWxd+oulnVDtOef+XnbsYQR0ZlZCMCqPHIJhdUv//L0aK78VdWLlI1sO1RBdEpgH62RDPQqS1RFwUt7CzOG52xZlR1cm40XapCtwO/OOOSCysz5f7kq+v24J8+un9Ln4AumOTQb8R73PN/+L6vRH14jMJ2ePhlfXi7AnvKnUW5sz/5hb47tf9JNdN85YOHD/DqrR+6xd3+fKPKzk54hn/MgzSO/pOPJ3sUta3+xdfNnv5dMACV2sHO9+683Vt8njz/wPONMhOZWzsBX2q8Q+V50Wa1+G2khfXvZCtzOeYzZE8MR7jrWnmrKD6SCU7QY9j0hiMw92q3NvNlNg99YZBnTN+Zq0C4Gj/EdSd1py+OWISstlrNvNHI+B+ljPW7yNH9vuDfXJ3QnCWL7c7YVcG8rUZzqkmt/cOkbOyid1RGIem/w6EEEt7tWdVYIL5p6AP0hYepm9k1JBvgUS0VDLfjR5L5lhO4I7QHjNur7LNmzTuwIdjtfDMvhrt+luZgUic/wWdN
p1G4s9x2mciWXVM9kTboNGiII+xfm25CDNGEnPtLJnA7Vm7kvJGF/nm3AfGSmi5KVe2rBXDtHRlQjogUYO7r9r5H4dMONuGiQsJ06iQnmAT/4z+CN/VvNnkT1tDa8zy2B7Nwd7A0iV8aftpBqJcTvw6mUEG44d4OyXqJgrkKJNLXFZO+EdW+2sZoG/qZZW6M3fo5a3zGAvl5ekR0LOaVCksvTYj0b4yVNguAZpuoDfZaBu/a726jlBIH1lW+P0PntzIyANwFbSe0gbht/UNCLjT8w7unR8E9XR3jg2CTqpxJ9tjQTuFW96/eYPivIAB4f3nCLr0SmasGh2sDCkMNAaZVNtTMgEcwCZdpHxEdUUnOMqXi6rtG2J8o+HV8ia4qMJMVJAQ4mMXWY/S9MFOksEXLxM+mgXjN7+IfDbW9tMGBeU12Kj6m74J6MfMTE/sGndvQb9XidMHYeuZ1BuxPZPewwdaOOhiNOupw9LFX7bI3sMUJPLpWAut7uueIk7Uc8asKvcrtH3LtpnuJjj0SmiX2r4jg6/7/l6l56CFPCzADbyiK2xL186YtVG1c49XARTMj95vQvqbCr4V3itqVI3sGFB0DBxzCcOyeekKedNXFmr6zSVHWL3VgZDf2l02VdhO+YNwLNxvXtPNkkZtg9BJlmox7/81GBzHutwaXTz3KAZRZ5f1uov7bHESgWajcXzwaeZbXKrMdRo39veGZiExFMSUKTkzsyX+a+oqveWGeWqvimPnHnH8V5qrLaddMx39S18/MbcSzP3qUjAAAhi4IMoTKMO+KY9md6yh+wIN9Nw0i8aG5o+YdsOlS/3hCVoYciG+NlrG2PBFHc2zTxDetWZu4Zm2wu75tyrZqQmlzkeDzHzN6Ba8e6jXmNsIJEG69
c+e/jipuijnxDEkj2pTZO8vGvp5goLnmvmCBQx8i8xjGAjRAqslNvzJEzFSQHWhGhZfJN3wUzJV0YfaRYukiVbYyp/WLZQwL048TVV9B5R68R6ofghqGsEJxnbrJeL8u9+x+r/L2IRsJ3DueF2CFyfVZAO1XZNBnjCp2n4YBENwoTDdy8TQMHz5yxXfVM+45XhCDf06I9Rj0i97hqRhfE14gn/qALMmCiWl/y9XSJlM5VKX7rgjUyd7bxu6FIIfkzrUhDvJKmcL+Vvw8ZRP7fkP8IYtx8rxgDGj2asOAYo87s3m6KEVqYUvciv3tDGNApKmMsn8wOSQLqqW1OzFfU6B9Ulyttiq40qlYuBEqSR9NoYb8Mt41r7gfQu1W03YrV7kM9LtMAFhDZnkctg4csdtesZmodijaajZB/lnsU0B9oDhnjawUPP3gLVbH2wSXEBFJ4TPmRabbbzPxS1cS+Gw8EysFpWV/nQZL2J+gKi9oaCjyug3eReE/Y6GwenR6hbZFKYSbkXW8A95EWMXZwjsJuB8cPXotST1k11RdtiL7FTqJxzsHQjXZhyYakrxQyQL5rGzYR5vkIxqkuhpY0SByiwoNq3D3nS8UEf6vm4l+hEuQ4/mLSxyQk215JtB+oanKM4RneUv9NjVdNJxdCsI9NEARF2KUuqXeCLVNPUv9U289p+f1tr2Osh9H+MEX9FTK7I2VnbnDkT2vQrxE2RHU+QcNOt7jIN0V6987YMw+Y3t8AH+3bo9vi8HAMZYygx8sDpNdnNTFEcGX4MDR+MYs30i9zkubkbtE36X+mabI/L2j969gFw5H2AVQK7roRKreg273gYQLzKuq8EszWzGqMVWBmD7FLYROCB8GyAd7vWIPUtfR0Vm8qt7/omwxQrah
Kp+UIr68kAqymCGj3laTRC5fcgSIwz6UDe7Pyn3eaYDdOiLkCF4N9MTHtl9CThesc0P1QmH+uMJgsh0NVcrhBE3HF8JNoxnzekZ328sL7bIZ5oDxjh+txxCfc6M3wvS5Pb6cjEe5dj6Xcz5g5AcToKfndKXQi4cdPj7bvr5+rhqQJmxyLTjrC7sLO28Ti8XBzilH3RexTS0qdQF96gacKljdZtxXHzL2Kjm3WQiP/KAJ/WPQdrm+tOVIWfD4/rbpqbuOnubPsmmpUppuY2L3yNmkv5P84ZbJKYQC9PnYg0UJ+9vWaAPiS+CXwnv2o6mqqVJ3OAAacamcgkezXnhYjgkY81mqflbUo8teSztqr3LoVTbCKrMMSdXQdAHlCU5MQriP6GLI3wfx+0w9D/jNk/Py7XqyflxPFD3KEzlHHAlMB7xpwaILhAFlwbVEJZhSvphoC+72GTRyskybIBFQAp3FsroEaLtnkx8eq0I9bQvr2WDMGGxwiK6CVFchQGF2T7VetrzmpluqJEZ8VQuyXFs6kacdOfSPRsGlaBOeWa7okn2QJGvdlugnhUpQ6GH7FEgCR1bhG37H3zNLVXpuRMcH/P4CvF46gw5lZw8nfBtLAxU/9mJJ9fKJeiU0qURDVC1I9+we+jd0qo6z1K12lC8XCHffZu+dOOOv4bEQZCPo5XCiHmvJTvWAh/g/u6cs+m6TEDJSZvnq+/FiRM+1HqVwzKdA9FmX4U8b1TWtfYapKsa5tTUMNNPo5owh6BDUlUN6zzvlkVAHoektiBGxX/RNW6J1890Ou1QM2y1Us6eoT/dydl6VfMJhXkiXJbd6eBUeBhFa7lD60dSoR9mRn3Kpxj/OePjKiRLpBBVoDf3EaHNhv8KJdKFdvMBVS92uBrVW
owilFFmK+PAC/VNWrVIgR4bd5rXPeKCetRswm4neRpyzskf/+h2w8ZIw7ZBm0FNqN2nVFgZMuqbuw1MxiFoT2xF/IJebY3t2cpO/zM9OVv2lnLHnDEljAWvJc0aodAfUtXDfpWT8PIfD/gBjZW7kXGnkRnoNbztJq9yt5gGmd1Td+V6bmMaQU0rxRQZ/tpGxaJbCeAsC9hJdBqR4N9xpnnjGuLtuBa1nfM090L20idh+sFUeI8LmTQld02FvpiIWrj30HXsOKiuBxTvjstttAm0jCF7GPEeG8TFxMsvD/ugpHZlXh5JMzpuSlG2Kij03QSbob7fA0yioHpUXKL3tnR74amZzvSFuaqBf6UK/Ytzh2Ifkl117P1U9O8CAAIh2qDrMalzEqJL4XAk0jG0tCrQ5cbYOO9trIY8C3WvghzDJ8ysr5cU+IRD9qg1EtMqg1wInyRZYSiXcOTGA0GwYa8FL3ai6flkgBBLPuIbLytaUancSJ8dAfsF9ghzOQc/pAD8DjZPDEWx0azzkz78O5K7hvh8JsVpXNu30JNCZ59geaVJn9F1QhhbPYJ+S+zVwHcvAZNxNics3acLcGKyjZIhIYIw+Bxk7le6miubLZdBauGbwiAIGqQxIGTukygZ3O+MayVom7iZ60WL3EZVFlpWYALxQBHoth9n9xm1gct9E+kvyY2+iYUee03Fhk0y0a08VRrIhHZZtOxO+uOH+sv5Q0y/XyVroxwkCy+UnbKkNmIlzmIkHoNMEbDSE0Dft5xLCTnsA63KIuoD1UQ7wynIUg6Mjab1dJbltnPfH6nmbet6wM6Vo0CjX2ysm5U8XllyVLDzLV44QNLEZswCDNiNC0kJ5yNH5rt/tHVXhROA4iXpE0jlFPrYcVRxEjXIua7Kr
mwIpyFZYRCLAs8SfoYu7GQ+RsHr4X8C9JTwSwD2EhJctSGlNxHd24AeTCJQIzYdC0Dp+4VUattKUSdIQ01SrC5mXVUvuBELfqHANr69GARijyqyMYjNGZdx0bx9IY1wu5Rh1oJiUv3QmgAMjaVYd26yW27TX7jQ9ttjkDcg4TzMLgZCr81MtAXBt3NeiPo5NsnMN4xMHRggHTN06yZcFdp2uAy6BInFcneEm4ei9naIHRYtEbekP04Z/ANI0+/2GF0mewN+zEMigEzrix3sqVhr7NH4fifveIj+JXm6lYjNDVIU9vcDFHXFXndPXbTWXu7eTLhpYiWoCsJEqRHUqQVf6Z0b/eMFwtssTl1dcr4+xLX67p8btm/V6PHCmjbq3RB2Q1Gl0g/fMbnjCCfriFa1N592JBIYQ40fd603BNWMbtFgpJkaitENdIvEBgUql3cgTbDihPAR0lStHfK3aQqO5c+x5iFyIei2qilpCGHSnNPsKuhEal2L9hSfFb2HbroV5RnO0zODWRvISiYA7JIqcuOzsXsvHRkBC+KBR207k3s2IAnuWcAuplS0kDlUr+D9E8L20Z/VaJKgUwRr0o1eU+DaIzYDH13c7niUuyLj2RuUDOv6QMRNCRwMhcR7AEjY2JxNz0U91vcuI6mbduExUaLVQj4bqhmXy68DHctINeG5c6lWtpCFo1uWWTPJpYf8zUJXenFfn8hkwQFByIjSbpMrYB5slQy37UEvFHONy4ejgI8Y+PdPXwOFLyfYZPSnmYvXxaCub2iw79oHmJN+nQRU6CXU02ypz2J/yEp59DWXaq3QgZwIyWkvdRAlES28RmuDkAW5NNj9RVzf5KFmw3mkx4WxW5AXPEQL5VyOyEiNEbyNC1cf7AB1BUSOwl7VU
BbzVRNX6dOecceeX6xEWQCPjerk+/7KpQ+8sT7uhd1oxjIfALCeOVPDiqUO96bmod6r0emo5/ZPdOB7OFjNnylPfWZ46d/7PTJWnvUM39dQ7ZVDh+tIhdgjAU/RxNFv4zn+OcGpa8hdEsoUvSd3R+9+wpBbuJLgCqirIs1DEj6fOmX29UzsBV870xlXj0lCNyxjhVBieLOhCIB88Z+hH3VqqfdJE6h+lSkJR6uV6tMk+RwHAr1vyKhC5sU6aR3Yvwn+m4Us+H4B3YB0A81Evfzq0/F42Os9EdVAButczm8GA/Bxczb1CIaHiEKsPUme/p7Y+clga5TKjePUJ4frIqeh7OCN4oQ8rq2d7MrdSwL81eNWSsvElus2MetbbgFdVPKv0kU+qDraP6xZfqB77NO0xvkY2seVUsFlHMLRn6gWyfI3yfTTubOdZLY6lw1yiFi26PmAn9x3Oa2qQSCFjDVAOMTGbyEVg2v4VzwsTJHZ49e8m4YmDB6tu+lOmojI9cs8+DMatq+my0hX8zvDzSiR+2NMv3PcImBkkFxEf4OTyjPKt8U6lS5r45UQb8zyEy65nIuktbOhf67CZ2Jbt8WrsEh1/T+WjuweDw3kvh/Meujs3+r5ZozNY8S5XteMVmLllZTrS4EMLmyncCCl3TS33guihJk7gaqVuXtigKlfEgu8SpmeFmTkVYfjf0Z/8uuPvxSe4l/h7DdJgFX7QfUPVV5QQOsgbQSGD0sKsdEC9FRRKasgN3D6fNrCkr5FGX4iY1gm9C6tClUnAL7Gyc0T3AArqAIBQ1R2WmnpV7Pld6HWGhRbsXAKZY0fQs7V5F2DUlm+Sach1Z14ZCMHkJcIj/p6eqh3qKjynv4NqGYoXju6oLQH4a+yq0emzzU7p2vtZ
5mBDcrf/5mRBXvh1+aNafJ1Dp57DiSaKoxT3dfm+A0EAOxD6db/9Hnb5u/JnaQClx3Sx9sUi6Aw1d43OgYhLGl9BjBQPb8nPHgv7vLsjbFSuoPEFrzj+2WFI2TEYMxIqOubxMRkMUxbw0Y/tjXElKy4cwxnm5WBB5d6FNLUlOOfxToVt7ElnS7RVeQh/XvjU41JoVDsz0ZYBnoYe83EcUXlvVn0vO25jHz9n3JPRnrLTF1ntYNYH63Ikm8r4uGDw7bdIySJk3jFBmV94zJKoUacrMPpHEMTqYOUd1YtcslhN6LYF4H4xpUieSQjqbWpKcu8zCu0MlbhWKHFvbAjzUSLK3F3xkL7xxcrcY1cpPTfW2gfKF+HFUlWdelItQ4IzkXKSfrURIcSw+PKGbHJve/wpPVINdRJfHMmikZERM0L2Ck7au7ojJfdywh5uzndHIB014OndXatMn6GsAUDcJasvYLlrWf4KxOOnQDzc50eHtdUNOCT+mRytoaG6OtRGDtUF5pThfAYEFQyUaq1xr1WfZ+GaR4bkrMUwikdL0LLm1Cb9yFcAgO4hNfe6B8GNQ+1tgxVgXnm9CHy0/FlgJBQ874KqpaV9djzpm/ecebq3KvoC8x1ESpFXyYdzeDS84cRFCz2r8VcYGiMXx0LFurkZe17VpiZie9mGEKAmebLoI8q2WuTjpPx2T3y8iQmZTwhCzTUgRIeUYOOAoYA5k9plCpkkCImj9kAamBFcjqe6Q+z8ST8IhcWz1wqL0HYMC4kzEBKVmSu8Tn7c3p8VMmCbeseNIQmZUrXpgSTYRsYysnht0jjZDnhwQIbvqJXFi3ytWuSjGhZXIne0yJ+6r8BjI4QuQXy074yneh31FGy5P+7YM7owS3YQ/ZML35OQNfRm
ilQDzTvnRrZggihoR+5vhl1osBGY9jDZ1qT+4LnP6eDMs0/BCAlrEqVp0pACLG9jVLVnnd0TwaNNPmOdQLTMhMqIkalOK+gQggDdGBagyyF5OlG5d80K+iUFEgK7d7oyvMeK1tNle7DcDPBTxogc/A0I5vH+z1jcHfZSZI5TutHxdAM71AMw5/ZOQ3OK12uNu0hZy7sN9mujT4fXsm+pVcQl5s1tbAEFNDXxDhfOaMLas/WzkjPMbNUsW2eY6d06OyxKg2rjhjzbTW29JtAZh3pGqaDC/Qyn17AfSb2Rr+v+DvxKwViXl09SzO66FRF+r7EPGuz6gHr67LhYVzkdAOAq75Nwd91fo5cmopGFOnaF5RWJcmZyECbbgCw8rwaIqNeCdNxr4l9NPRoWZdCCAHpMW0ijwaPfTHrc13Tf+wdTEOXLBK9UxvXNqiV9I3Xj34RuHLm43oRkVph+j38QWQP9BMyE+F9QWyNRNpTaNECC7MaEiPkJ2WueM9JNqkNK2oFaQoiKsljopkMkUTjDWQJAV/mGDpZFR3YRZqF+zEEYMLLiNMZ63WUMZmwj/imhw+zY31cvSyFNhfMJ9zprDhrz5DE/ofzRQ5Ro0H7VmNI42Y4mc5Btt8PbWm8qvOoL3U/5bT/X9CxNSkfKXFhzZLqLAZEtZuJpAyq3Vg17XzPIkZxSU8UJmgFz9WX8nOC8DkGLLFXHK6xzz9zOek2VXG7RIJPnsr6snvyeAZD6YI2m2s4aUDwuCmcjLE4faPHyLdG09oCFtX3Ny1OS07FXgB+UBeRH3dssas+FqBwvT3JWnWO9mSQuTypPkiVnBHIB3Fb01h/LHrYBYSnzDuvCgQ0XEUgkLfwUqrLVEN9CQuoFjXU1BTXwRmWdPH3lJpyM6OWJ
fiWw5g8TQeZk8C8v0eP0Rb2R9asX8dVyoi8ChjxolxPlRkaEcasaJW0mbjUt7ZScJ5EplbmUEzO1XK73OziGY7auHLGvAijKJBC2QJK0ESb5CX6AGqrLYQsLKJSKw5R75biT+Lfw5rhsiki/Z5iRqgNhgXyCVxCD/LcJ8hRsB5Skxi/NYUDcpLnAJgiLPKBjAme9FzPtJlduQzkGRhgUpUlGuLerOoV+Ivq5Igbvf79xN95igoQ7leFOsT1+K78KaOFPXyHzQAK+NykuG3ypH6Ujn9zxX1r4Lz3mWy+pKoQj5KX8yYc+VwcpSQDsMrqWlb8J4WoQsNgjxtw9r1Zc32FVSJdlR5NhF4AkWci+/fljFe5cT/Wc7bq/gtIpp9NWU4Hi3UbBsOkBg57E0sZ+wJRjehIIz0UNzwV0oV0Yowp2hMbsqtKeTiL6csy5re5Ll6jirqmn6WnvieB5o+QJ/5cK9HPAI4VP3rSb4gb4I6LXJtAr0y9Mhq8LWV9LO6zQkt8byh4I9BjwBYkxlA69DZraU890VyUYii36tDyFiqJf8msiyJ6iealxJFSAIzMH6a1ue75bnUJ0S+xW0yF7RvjqwlTFvK1yWL2dSvcUiflwMvng52vkpt4+Gqm1yN4Rt2/xyMLuY93vmF0iq9xtdi0zdqZZvqhv78vW7DUlEM/y9elg1BVponwRNz5Rq2DXjagSpkN9A9BPQBEnQzRKyimG2SpMtEpFJPY+4K2Xly/RLR5CKFy9BrVLzRNqlzrULqkaHcgJCV8FlF4s1CCgecSqDlbuZboDG7xoT0jslpPcKyIjDp+ovN2VCV3hZ1H357HhQ/i2GbTJ7XZOv6Gf3vJxnoMmivOJ6lt0OBrg+2MIriArmsaHet8ovXtK6HFyo+59
Ak3Wz5cvpmtlVL54QI0Zt0+Kh4/YDlLC+AcyJnfHdQxYUo71K2J5+onRb+OemEgupdG8tVZwRTUgKu25n3SXavZaRWi0bm2jpufY0Kjwysdxn9XxFPl/g7LuMMdCOP0Stdht5XpUOhoBhFxSCg+5XtnlDdJiA2B8vdyiW0I50q9OwUAbtsf3Qv4ZKU/xd16CrGLhzhTunIKMXzKzkXKKdI4ALnL4yQT0ckzWd4zo92QKlierYIkDB3NsIhMBQA9JlDlw37iQPeA9+ZST5f9jFXZj/AgS4SRozKaGGLWTMZMcp2m8nOxX42h+gcDmtBD0XI4MVV65G1GdEYZP+wKz03BwkZNlZ3q4OoLX9U05ZEQwuTsK06tBnynAJhd6LK2QPYBvn4UXXgNVjgxWUWcyBo2DR0ZB69CbouA7pjwAzAfeKQ46wOql0uqljIWDoNa8sPdSzQ6DOPUpAOTLVCf3soFObmygv0NPY8eq84pyakjxSMYFV2Pu/aacAtSf4A24k7x0Ci4rA/VHDeXNvoK3sk8io6uXAzQuIgH9PLCRS9QGRiXJlL0302Bq1ZUIxkajwqVAKcONFPAZaZ/qQYGegkYaRu6mPBdQcOXuXIdMyF+TN0uN0J7upUHgZ0C/tNlUWnxgYj8jrA2+lz9zhnQTP+ZER17lnq9FivlA5U7beuEnVAzlbP8aM14U1LAElRAm9y1gZOFdARl4i9EheEFTIHBqPZlLMZgkLjbiYmS+bGtoGuFwvZyvtjJpCmdHcOI2nODeS05w75She8VxX57+K19e6ZczlnOEe9fmXE6yn276jRqTldY0DbruTadHsj+p+IsfWy9MSFE4iMLSOQjeOLe0slobZaPuhctKjB1FL01nQoc6dT14iNhSJkF320DYQ6Ok
fpX+Jqqv25XqfvGKswl+yS7xLzK1A3z46pHTemQEmrF93Xpo4DC7tQP/8NWIhlfDbwF0ccXxi7N2VQad1mMOrRMB8LgV8vkQCkLSy+k7a4AHi/r7677SNX1Fw+ciPSF0JMPnIgdZDEJthwibY6rYY0+Vez8S3CYH4Oa5v3tinolxC891PXqBMP77NrXemmN3cgjKMM16gup1Vfc72Oyv+fGP3czEj2YsCKCuL67b3qSCFgEW6lMDLKivtPG6f2XN0ADwukHoPxznpD7Oyb+yYU1dX3UsrT/aUJV8XD/xSugDjt/u+YeZEo2mSf8lV1bIuiFdao+tgCjxa+hjhwENYxXDkPYjpi9DD39AMRig8A2bQKlrGo0MfeUA4XuABBklI5EPGezyNXag4kcDaqcGVCzcQwDwGa/M7vKDJpTdLeVIEI6/ZU7In74I2oNEWoNJxXlVPvTFyqpOwD1NRN/vG5coqIjsCw/9WtBFqvo3FUPGJHqf5bjxtAk6DqKTDbQeeq+mx6XxondFUPc1DZEU2IIdvncSjxXYA7MwpZEav/xtrQOQTGmGg8g99D7IfLNQwNE7YIzGQHnw13ywc9HP7EmdWSGcVYbUirrkhfrg+Rb80On4CdPrBMNxeZJrLY5krCusdnMaOAtlmZAbCVvl4HKHH/RUtQvy6yTmd4Inr9YBsQsayCoie9EbFa59RI1zMJsvrcnGbFRLRjG6ESzmmB7Iuxu1ryUHDbzx/cirz8bgzkAOFp84QJgtxpgMgU1xHMIsRA7vyCqcKliigCiL9DMNZXpHMOXCvXTQQGOhN8An0jA65GKu6Vc1sbhbIdx2eo0Csm+LOD9Hyhzy3uNCskUsGWP6Q/Lh40RXa4xRBZjyBn1CghuFSMnViPyCX+QUaofw
U+XHvE+jqOx+clzYAPeuGaco0YpiNr7vsXIUHRTgottyLAEHYKDb5aj8wpM6W1CiK2aGHQ467OmvfFJq415ydRXLnGQb4kVqOGJOT4tm+Y5jDqlvvsvfKKEUB+9QuMcVlOrUQoVj3q2UbJlVd89Ru1Mf/RUcKfPSatqtHAK679TiATTtVq2qo9TLAOosYr0L2bjt0vZl7rQa8qboUHDqpB4KZrctcPYNh8bx2I5svLWHVGfeh9p6QQmC6CbIskjEEl0sNy1F0o4GWN4U91peJbkdiSQ1zfzQFtEHbDVdqka8q9AmWE7WVWQjCk2vk9ReZVpPaNy71Gh1pJ92MX40ZWOhnvCWDfupJmzedBRANECq0QDSNC1TjZRf0iRynV4I0vB3GaaxJeogdMCAB0lB8hZ7EHRfugh378UerTupj6EY8VbNTXRvYxo776wCnQOk9tR7e9iQpZ/JFbow9KcU/KGsTLYae55htuwm1b8d+Yggbc6od3TO19qsW0FoKbSXBgNZkNIByjTaVrea2Pd2jKtI7mkSaIR9LfNNIJsKVPHYDTlq5fJ5sis4vCOQ1Tim4B1VNDRoHWUcUId+58f7pTeYoEYo7XtvBQ4u+3SBbg+5QNPfr80pngqkRWw1dkJdkMdWXRZ9ywslTSjYw0xYqsUpfqSnkqohtRaU1npcX/sfCvwt+B2sSGhTda/LfYmExH8zKj/qnGlj7qrIcOLV7bqCtIurS21Zrpr9zHfLBez+8AW0XMCPcAHtj1hA3Tg5Fdi3MldHYcy3y8Hsv8Q/en38+q5dokLNsV26gzKfWYvHOFLX0DJZhHNo4XXIanFqwRNYE/y6D+/3/u9y/W69Hsoip8EPSH+FVHIMN8l85Utm4cmVnTM+WQ+vdqiNo6W8iyyF
eg+Qreg2NOxgGxAWNTXqhtvSDsAXMZCB9HsMmjh1BetU/t4BoykmvScX3axk5l/58LAXfz0sgtJYIKulQ8L1AabT2P6JkZOnptcdVfCB7HgjfWR/SZP6wb9bCDwxBd9tHLKHTdXg77JBcwaTQhbD6tITEfR0oC7VBPsNTYXA6KFeWicLZ2Ye8hNGw4vSOnzDfiarvENpqd6kx0Nl6qHW+HCTluepc1mPKumm9erDxasZAmwyhxx/WmvU/bLZNaUwL+v7Wdmf/UyX737lAJYWFYd0mXO/xD6KZO1KD4Jmjlv0QuNmd9gzQyiPKTWUA0TADMp+0GrWAN/bDElYGmA4GogQKkTWU7ysa9/i83RNAEgDzHLBgI9C6GmqAaWyCbzxz35tJ9esvcb3RPyUH7H+/57l912yOpr0G9YPsJnA8nbMvtQOUFhQbsbq8GasHrcZa3YBay6C18DhrHXM8uu6J3VAFjToQ6vdwmq3Bquty4ewnJRMlBC3XldubIRJFgwk+BqwzztPsBmtYzejq5vRCpvBBZkc3hiysucwKv37mldjuhurRa+kW3wnBMhA0WF/O2bRBYa4JCpi1RZCYe+DSzMzq7Pck2Hm5dKDjv1wimg0YQnU1NchdqNJOe33hqvZsA/VWUiXXZ9UPgUnBOGMJeqqdT4+7cKuYvbOCdFCa8Dng0TUJh4sjMwYThjlOpQtjsL46s5hv8ZYI8REykfgni/fMCIcZgfVIFJm+KHOvoTzcnCIrn2XqXZ3PtCvbFLdvkHrFTKMSMs9HxPaEzLMPNKE6p48F75fgwc1gGRAbIt6e+h5WrZVeC7ULISoXr9pXfUST4adzxk2OHBAb/qZMR2ebNX2OHBUIYfQwL1aHd2pqfh+1Ndqma/uaj2tmNFVP8UA
Yg2/1FiEbeq2wKITOT2CNFawGQoYufQiX4yQCZxbPnZTSNul/j5irgR/9Foa3IL31Eme2nncWqcBc9tkSxk3p9U+1R9fJUpSt1n32Q8Z++lsko5Q69be0AhJFwUTka67mhpzxJ1FQfXOsPqWLvwRTZFVrQfZHC3XT3kDkRp2j9BuyRNna+SgKMj3NQ4nBRpL1iC9J4eR3zh6HD2ebXpCH8pkxtRdDg+PrMFqBxSrfe/zwGoHiNXawp2NqoPFHkrOvQkESir/Y9z1twSCv26I5RLxUDgpvuPF6/XUaA8duzaO3cTg2NEGhsHGnFrNOJLZHOe9U0PZMuJTHffbHxhmNI5ghTmyKU8FKWuXY5hAHUwoQuQ4zXUgO7Jzn2yKiB1yjrXk6cmDB+v1XJPxyt33POTGKHbbhrGJAn5DrjsiHiOUsgX/RehGPI1dV9NY8r5VA64JInYCOho9fV6p/+dulo8ofFN03yzHpcuY3WuwJERgus8MHjf944Y+ho2WgXgMX4QLWq+hbtvv0p9UjkC+qV/DB/A9WX24HOpWcUnqj5ws/EfGg2G0YRAi/pU9pRChw7UUutf0tF1u/JlPBVFucMsQzZFWWhlyitigKyNqVcegocIwB4mDlsEwrKHtRuB3TgukdN+V7olLtEboK2RYuK4KvVnHUw/+4Bw5Yus0hnSdsk6gbl44XwjF91hTUiZzA2UEXt4U01VVI8xe4b1iSSHnu01k5WNEdBFcFuEIQKEbdQ27xofXXuyTPsxWIyq0zuKGHVxDfE+9r6UsBCN94eKwtKylofwtbZnD67iDrAhwxlqiY5FM/iRVgmAwZkDYEp1O1k6w5EnIZuc77DLIN7qkYgjEIGoT3597opL4mEWrfnez+ANjcegh0ek26yC0JsMT
9VYdhNaEKbTwIaJscwFSsktH41Af+JF9iJqMOhK8W0aOjYsaAWliHgehmCBLiA8b8c4acpRHEKGGgtmE+VVfkgGOVQxP59ZqxL9gNirmpFm6txqhE8wvADkE389tzKLShOIVT3P7C+U4kupn9P4xaiYo6C/Q8nkaiKzf6p5NsPKjIHNUochRiLbFM3PxO+fSffY8HzFLjpcUvkei3gkKoKHERyA4G3izU+ftGC07iPjMQRO3McSKrzJaqqNhUx04/0T+OysPT9sQOKUB0CG8H6H6G8CNUAj0wf4gGbNQvckEHtfahRsoYfiIax+O3oGHdx5yuCRDItRbQYfk4VsR6C9nRtrwVIz6+m4ljwqyrn+iOciwUmdWOWNtZhUgFAQgu3OHMqukdpHHOsGxVvccHO3CB7wjMI7x402uEBmIUeF7TkfkqCY5wwfkTDBD+aPjvRYU5FnyaFfqi4xXrPQ45c7TbFM+FQ/Zs4nCrx5OkoDEi8r1rrPce3HJyvRaRFwz+SKFBpNkVHDhICCOQADAKDjBws7JMeBJoUdsrF5oLfJ45Yvsp7KKlvUmSKHcFMimP0k65D17svoutwWvyp9T4Cwy0dvAw3Iy3UsgsfUZN1vUiQ1HwQhP27+SrzqFaVH6Qn4LweazTI1T4Hh2yvFl5FSZCLlqh/IdtssXI2fUiMYwy7SW2TjSlZxVhNgM9VEinfKx0aYFjvU4ZzpCRhh1qOG0FQmaHx6tCXCY1fwBsz7QKNWfm8ox5oPZIFztc9ALhILnm6oCgZCIaBYYOEukROljU0FIUKfFk3xEywYfs7DxmLAXIBAfGZPYP2wOItqZXOmTma8knvpo01iTDdF5Q2fBBK+c5Y4iiCvH74navf7tJ2IHp1ng/kSYjx6MNYU/t2nG
l23em60Oucffp4ZD77ceE3oPL8EcucCgJN9TuBWt0D4NlE6lVxLyF2nCs4u6wzmLqDL2nk8NlQsM3WvwtpxgZNykXJm5Z2KtBBoK09kboJMrXqV1Ic1Wk/uEwho8gAoIPsU8M0Jc2NXCbmXkvfy0jNp6EOp/irRGG+usbCs+a+JYKweGFHb27bm6VFrFy5E/2laR2TjlwfE6vZ3m+5QHO5nB/2vPsHqyVqvlZkebBSQzDb2bUdVoprkWBSLsOSzhqS5qfxPjgy4IJXIjVWg2mW5dswtokcVQCqa42Bclgp4oni9jrzFCanAt3MdUevKHJXuOLbXISiGspp0sFhtChcUPaW0JudpaCDuqpUG3q/LRJ9o8EGuialxpoQT7RpVCb8mY1lHE4wuKS7FZKz4LeKW57vkD9eYKn8n/3ZBQoepyH0e5mEmWBfCpa8Z9bBxy7BWjQgTl4YGnI/vN1G1gynctLxByHEpvq4eZ8pAVPRAv79OshkT8gMnvRAtr8/BrAYIfY575kKBvpxpiypJqGn7/Jq30VxbFVq6Jdj0hg1Ie0PKpslOs3/ZhzXyqa3gZM6HXqcc1RVRkbyzkznsfyez7WN1rc3KT0YrQJlSEth9tsjzI9Zo3+TeRY/rWrFjHwnByfSS2r5DHfxz7jJ1zT0T2Ml+qUx6fyVKdsZYpjOeQ7/iwXDMbvtaMZx3DmDXFWLLTXly8xNdSY8ZOv90Tutv2nkZR9PUEahEkd1vcV5WAL/FgNHMtnSNMCDft+Ipx5GYgukVaTdFoAmRNyDiacU8ozKvGoPh7YzKkliwXq5iVD4wPtdJk5FXmvv3NF+5fWfLHAyqGuGRi8dh9kQxMrNaDWE9SzEIGUNIJZEypZSKhRt7Atx3h90+DI4YVo2F/M2Uy
zrTP4q2TPg3x0AvU4vvPCKCwP2B6FTf3H7ge5C+cXyFtPrAJRj/W2yhZ0Kk4y2dcFdYC9oJkqkJ5hd/0n/qzcj7ivcs+LhZMAWLGx4vtYQuG62zU1TMXtPwIFGY8kx1U28DS/pEJRW1ZxOGy0WJQQe64ooACN+ZnVM4YKgUYo4jVJ+IrIHQMCvWGTobKBT6t/WEYxjEy83jo/9WYwVbph1SBpHpQ+FKWfWupiYfl7QegrAVuvkSTHCcF04+yFKwH98tYfPBKVB5IVkKdT4ZJsWRhokjosLmMFcQO/FLM4naQV5Am192/crFfEW+V8hlGz1+S1o29yzDgam5U98LRJPzPVPyrb11yq3cnu6ZwbS7Cn+uW3A+Oyh1guuIiX81Y6yavW/LoYjVnEmr7FwamanlItGiXmRKXLhNajYYYZcsojsSTnbi7EoNYrRoW6NQSYJEmtClJ9cp+bxQbso2qbOHMe6UZLqXCg4haRGkU08CPyE2NJemgFFSlebVk0W8HeOebkwlwE3IlI5wrXHKjwGWl6eWlEVFWVjfLBs1CNwmdNsrhhs74fkomKMHdnu2gUBWv9Ksg51nOoBp7rVyN/fRi1VyE5nEKysGUU0CUR3ThFAdSpgKVDpMphD0DzvFZtILZqsk1mixb6NGWzeGOy/YeWYQWJpSpupnhkpDom3IoM7xHv4yLcQU+nAsk68e/o3wVGZ/kj4sW4G7C9CP8HDXBl+xX/vqRS/vT9dgu2q3pH0srq9Nh2YoxXGn+qlB8ANGSvXkvCGDgot4GLrEsS7oz2TkAixY/GVp//ebWiRZTzWmhS+UJ5T24qHE7xiCXyJ6GOSnQjFepPZgo6u2qznaaub2ic6OV2GtxdypR7eL6Z6m6ln829rVu8ndbPUp+G+fV
a4ZQm7MUquDqJ1F0hpuZTyG9Napuz0U9S1vQSJc1gspCGTQZaLc6Z64wTl6DwWSwSKMF5cfRqG+fxYAgVpRQNye5fFo7va6UrSCo1QuToGJtPgXAysqxQgY10AANKsaHEuAcukp2h2UvBrMYHl83AyNi2znKaxfLbI+m1df5rp2kb8r5DDW/uBLItozIlQvPvQzq2GPoaoTK8ok9IkbQTnvXXL7PziHlgaaQJ5Ho6O74VnkZKd5Nyk5fOAYk/O9Fqs8efCaj/NpazOqYr9M0o4k3+Tdg4Mj1D6wHKexNspdXYV8Nq/Uy0sfemXg3kLTsLCKN1NC3KPQsct3LNkSjjj3NJ6eGyItAaFD7FEfGlqxmOQEpGqL9iBw+KO6aLIdDaOxuib5N+ipQtkszlKW+6HIZcoMjy6wH0rJfjtp/SjUTVi4DUYUrP0ftP7bINRfKx6Qs+z2hpApXsK0vFFWCE5PMe3w7KNczrgtGFp2nVFGrqqVKehMlTOpSmuc1GjUfIDdNPzHuM7cd20/2r/eTDfpRk2iJKONzIdOjJggkivkoFLyPQvn5ycJXTX8XSzH7uyBK12NTm/a9xoU6dBeWZqkoikVf6d7d9L40ZOFyIiJrXXBfzPoS/04010H5a/0iFhQ2PgM6Ld2JcqsUt9LS1xwmEzuWCYQOSsN/UTjZfxkql1X4jOJzj4EtbiNeoV+2p0AMNH83M9vdw1R8PRPK6n4QMYkbZQvfTaVWSw3iLVgm0iFtloE2qzW3crZw0C3M0GLXkbMgDgXMkXANcic9LS7UnkhXmMpE06y1YE+ehVWa4epQC0zDbwzyRovyhmfrgo6qRQVQ2l+wH8hVK11oaa2yXZw04CJh8IiFEREesvg5zdBesoAYxMqLQy6KjZrtbRzo
h5WhVO+XKttMzVlHzwRqrfwN5NQUrLLT/Empsq+muDFVTl0LocQ7Pfvb6YvYzggsysFajcxnyAVJa6hGKFURUku/kqAZ6s+UsYhVPghl6MDjN1yyV7g6eXNXeBHMNA+B2kgRYHya7hbLzjMPL9ks+yF6dyX6bVrai6USBgkW5qy9knbrMlYdZkMLgDX0ndAr+cqUpTDbnidW3bTZe2kXDBo4yb0QIfYKq/fqKdmTVNCOe+JhHgmsSDqGkxjL5xyyV/YS9w19xOXgo8Qflg6/RqtaCwq/Z1CJ1yVXV0yDHrtrlnSFoNp43tfuyyFAclcTrToSK6JL1Av3b7Ky+VaspiCGd+Q+9b9wGniAr3kraoRRQafTqLTsDN4AfpgSOekdeV0IJi12aR0H60GNdQ3pdyD4PlFvSVRnZ1pUZhykOGhvamzXcq9WtT7vjT0k57qqaZX2Xat/ka/lhjv4bW/0pXC0FtDvmiIghxRacGCy2BWX+ooH6V6KTZGm2kClDf/k3Ejr3R3Wx7F/fDSpn8fsIL86tDyiLbUwKRqkdYOEV/bq8NJE/dKT+lJW6PwJk8Gzip/QJ34bKLGwZFpQonip1/MIYKra604tQ2zqvTZDhRhEWsapOBulK9yjILgxytVdZT8CfP14xKzDKGiqSqRPp1r6RCVC+8agphivmsIaNbfF12Rzq7f8wzdE5mqFssNz0U/Txp6po6jwYu76tNdAco3XQglY5nf2IUyQJEXLKDiTz8X7gmeEjAz2peG0dIe5dAolSViXW4Dv/EO9nN1RsY7qteg21SJepu8oXqYuo0ETcqLm1k3HUgA9SoxA2F5n/6Dh1nnhNnUr1O3MlXNmjv5Au6bmIn7HVJnvk7MZz5Wvn7rTfhQlS+M7meUj1OmmSKpO
6h/yMnUexucvX1hwnFX/hAlRLJYCiaM+MKxOZTq13KNIlLHOIlzVoFDM72QVl+YS4AHFozL5PNRHvWg5lJlOoMYzISf5UbMgj38g/IQQsQQXrIop7IVxCWtGy9G198fBYasDByIiLqN0KYcWAxnWjJe0yf1JQ++2sfa3GcwYIqpbTSGfFoAR1yz+54Z4glVzmB4i17NKW8M4i9p5skpLn7DaBUkBzMYnJaxUcjEzFRn6kGnyCEFL57AWKgtUTdjtqr2ZgCsXnS1BpR4iGsoVF6EicIn6lb11jIS4nHnrRXZ/pfsslYtRKLyyFXlPqJiQqTGzzJZos4uX6jwZBjldNAM13ERfXGU+YhwhNwb5BSK3CbrlQv1pqLw2rKzCsk0pXOVjBRrZMPW4p86ViBWoFW/2ndaaTN0GN6EzPXXXFF9khuzMvpyu1S3HwlMX0P4eU8OkShKEXLAq9ytLZoxEI/x8FQYMVXsv1tSxAz98tDifRnJpvyks8TQs5I4dbWJHiDVkyraQm3TIrJ8O+Rbrdijx5NzUhonJyZS4tJr3UZ5e6IsIswg29hRxzDHL4aIzDWzQXCJGMBh8edz4Yi8L4w9CiTgDWlfxUeN+HlVH7ZXpYtWF0oYbT541X6xGlEvGFk+71ZvsUo/lvSNu2CkstMnkAqurdldfA9YL/blAPDOpW4pxeGxcBxYFWqLhXneiJTpugmRoUoggWtlTkw+dWr+NaDOcC6SU+CE9LRYqVGnesBIFacnIp0rKuajnKIQwFoHQ5OtlI+ihBp4rJn2153ilnrzGiJmhGDGOjvdY6ClTpJe5aZmGsmcxbHk63Ct9AfWrS6MpvbXanOZK4rpjK93L6T2MkhY+s+Y4QHIHTV3JFvpis4BDHVk9A5ajg2AL+Zgz
TNUPcbApEpbXsR4ZzfohlAU/U012CLIDKNOi7gmlltT9rT+jhL8M5d+ZJXDCXsowFjl+nzKDIZDivAgI5SEtdu7a9bnbGOpa6w940XBxsxPCRUOPTqbnBrz7Y1G/l2lKY6KlsvNqQq7IieekO+ei3ilC03f2SdNzILcmH4Vy7Ykm+FeeCGKkrqbRykTUewq1fw5+L28aSpI64jG21QJ83RqNjQCN4W6dyQdKkkntvhW6H0VqLN2shm7WKAxwo/RnK9czkk39DOsdY4r5lu6Yz4XGt3GXm3hKOXlD75QhdOmd6boIKtHQlSaKcZ1yw9zKLzFhgs4Y+vHdSquB6jC9JipbXb/KTMtN+E0KeCxo2WzpYro8xecSZtALHVUS5vGC4MWMIayP80UDfYSfD0+a2lAs+CqwTmXXW8RjEMqNJcuGTLKQMlSF4LnKlvptgAlgop8RjTRNZeUTtYabOi3ECJILr8cn029wKAFXA8XmLdPHCM/VVX8DU47at1QnbzUvr7o+L4+uSJdB2wjLKk+eZp1hJV1Q4vXtx82ab4IRnmlA4GtXdoXyQD3zIvpzyU7yFgMn4BPWWAvSjZq6BH9Zx5xF9CFjgq0R+/s+NZ7s8ply/L8f18u0eC6r9u5c3ETeanwIege4QBOZcsmYNE6LK73Q9rU+c1QS5rmogGWg36dHTFskU81oqOUzEFz9aNTX2lHzmrIGnicnBdbgDHpkSO9+1ZX3OofJAgD35/j0C5muMfoxvqYJSwWp9zLUASzjMB7Wl95xRsNiShoWFmW9Am6YDyTaU0F5te9dRGhVwmcvqF1Fmb/xBQp4Nxr9+5cC1omuQ4P4p+r6RHaxfcs0NW+GGbqFlU7UCberjtr0k208cLEiSPhL+IJwWg2uwVxfQ+mR
8Ym0J9xMrQh9471xRiNzUvXbbjxgv890pVq60MeSDDXhNiUozqTF6ZKw0e7AF1jgAp4u2zUmFOVB7j96FIm7pz0kwPVlA5IrbTXT9vm2rnUlgH2RFuZBVjkkidLQGtUVwpALl3bW/j7PHDCC7yO7Wqgni/COgETUJE1VzaUF+YjCLL0I+kwv1/KS2Q2mQhapxlQlP66phhzaqSrNylx5D1TBE1qElEXMEKZOn1hscqEN6GqFmi+7aOHcKNcsBTLrbJCrQyvp0aNN0M1d9k+TKkMBvSz4dF9TqXP6NXDR4EiUOqgkQLLPSHVm0UC1Al76Gq9+K4pi/6CCbXNT5PNicO+YFbdc0HrUN0LATpXSubtND7kDE8AkvQgjrfmmMFRlAkXCzAfbe6cHRbjHxWR9tBbSQ38nm2Y3swowDxpCK6SdSBdtb4RjHROw1jL0bzVV/3EOEooBTo++kCxJU4Jgnb9RDgRytdu3lAngELPVO/j9TkPRiLWZM835QkCWy3uLuqbvryYm0+KXvdSXrFHnicljwmTjYaeGeK1Tw0GzONKOM5NlSZZlkEqN27SLRUu/zJQahm4I9CLbEr3G+TqzX896MSw/YKaEdYEbVyybULGkYzYJTbS05mPF67Le9lNwY7kl7iFDHjnBnvFX4zizht6r3npNxghOFrFWMdypec7jJZSXAGteZYxT1UoDsdczs9bE65mZMVZLv1EPGqRnLBMtXw99ToPhU3586Ft8kdGkz5d0KER/KnmnrkPnAozFWqjeVT7id5KHlFWZKoozMOA2CgrxAP/6Mu7My2HcRJCzTPH2uFZEqZE09UZSTcN798dT+2PhSKiSCqrfz5sqom3CRQNdlcqimbbWXD4dcI1CrVSCuG+oM+ONHNkeOZkMZU7d
g0PPM/oKsCSqfP4uDfjr2x+HJw6ZyMz+p4rab6OZxaFailhXlYo/1TDhSjVMtPNAw8QEeR37W3TgJSAfSHw9UI+29lNXpq4LkLehpyhZiBrbapSTpEnLO80of7s/1SyQp9docUIWWlXnkf0YzKPQqt6XqtGmPh54ZSRGiCLZHO1ZgHqoV2IHU7taqXTiUT885dw5fRbAMVOUqDGYf6fQryLTZ7fHtlAGeKP940SvSlyRZ8XktnrHBx1ZbRuJvS/XvOSzmnQ0UjeWmZKCMww21FGigfyKtQrz6WsMVPrUnk4RmC/bPbyy38j0BnxwY/Xt8hfWvootthbF11tJayW+zuyrAZWutkk0KCHuqzMjJTE85XxFROGgFlkg+Lol1M6OqUu9RLgywwqP8GvAN922UmgSk6t6CilmqS8dxfRoR0xUHbwkEKZVuKWfS/W8R1XB0t+aOVr9aYMHIato0Mf09F1T8u+WXVOyJLrxNBbCIwqONIyj3sIaxOcuuqsvY4CWoaIIBWdlroceLLtz7ev2zc1eW3Xnbv0ff/fYh+T/U15DP3J01I3VbQvvX9SNvZ+1f5+zL6jeOwM0VZ2++WYCWiivm+EJXCQ/u3MfDKO8DolydD5tGhrXzEf4bO+iyCN4kYYrtRQLcE7lssiSdF/T7Lje5zz2w1+a7mRgqRaYxQunI2w3jhhdjvm7leAkjV9F+GQ/506Ys9v/ZRHcDgt/0N7Td7OL8Cz6crR7iuSM/RifuXZtD0MbqKkN6jWjp0738nTfBZH+txouIt1PFE7M9qDqXepLJMq6fPHjYeGWFY+yLCLWizKJL6a4u+zi3mo1Ig9+KrSEQn5EmyG65jPV6CsSQbbxvsHAoxcc5X/f/on/QsIw+nyzGim7V9B9YOTaz2Cl
5Pe1n/n14hUJ/cyp5OKoT0UX+at2uIgu6QqP5bvftLMex/6Z8VPHUmTapHzDgXjumCbtxRAxhkbXPnTLyw5d9AevueDZM8/7xSee3fYn2uipqG6l33/bSpjT1eEi2t1FD7/+Ifz36fP9xX+418+kP5jJZ+/72p99c9/XX3nBzK9887+8pr38GT+T/vBMZrObnzrj6OmnX/Dwrhddc+WP3XNnmEl/KMKtbJyO9T09yQ9Uo/7DnllB+ZSfm9K1l32Gi9goVjPSmMt4Fx1clpbmmdmXe9ckRwrRmfEMArIIqlu5Sn5rAQi6xDBEJAvEp8yKHd5TV60b8ZzZZy9TYzuU695qU/t6hZBB79tVBvMPEZexH0npsgBTFtL/FcX641wg7/RejM7YL2TFPSaUMPd5M7y/Wzp3jk5DqEMQ5sGN5v3gx07f1QkXDJGOBDOCs33kLQIwMRYoFirrbYIBx1viSxadsVer2CMoGpfbWOucP0BpQ3QxbYr6xNhr4d21p/7szDNBb/AuaczNLnv8/0a7lKzcDRo5pCHI1HcOrWIkJN8kUvtoEW7bt0AjNFPGnumFgmtROSRvFU7dex6h7TFjgPCHzKVTIjq6u7+VQHx0d/8F4kUtLVrIJBTTfTL1lhBwR6lajbGAjz6CLGbXm2AfjoqbjLdf0Ut3QLoHFoeOd+beEFLLBvEHCRsPwT3AWy+YwDFOveYnHaq4zpeXz402qKDTtL+WeFuyzFMtWimdBcAE2VnrivcZ9VCGXaj5OsHj05Tuo7nV+DU8utGcfQ249DlzUw/A0PZivWzPXKq3ppXpVJdVuR0L6ZqsO2q+DjAzZ96pry8GrYvcvNM1l7DERx7kEvflafFAcSCOUxpUyKzZK+HTeDnNcqfB5KL+e3NHXzh6
tPk6euAOTMHylXdWsftUfYN5p2CnuYm36J1+7wO4fLV8q1wBBEkLhLYvYucvYTRG7FYfSM8im//oQ+lmOSDZoapx7U/LwyP8XTXnqD1plo1rS/P6LuPjlMW4W0ePvDfw0Py0W/yv3hvponfMjN1B3ru0yytOShOwDHVH/31sYvE9470paURXt4jE/Vdf70lA/BupbvaVmk2IJ2qPnFnKZ1SzqJR7oYo/hlphXLD6Bv0gDC1fxaCdB9grF934W8i+PUgjstqx7WwvqZ1SkkP2k4a7/c9IzqzezhaG6cRdSyWRe8E/QPQghB49D8ngJr5ngR4FMQ1cSMRdFDYKGG+XOn1/xMTJ2siFmQhFqEQG7cVKHnennvM4Gi25pghky8IsxLTzo3Vc+TaxPHSr0mjQemTvcpmieeKbU9KzH5CfbkXd07I7y4zl2uzPTPUUqlXjTBoQF3d34tYKEDWy7MVL3lZ/brROLcxbonWlcNmMEIAvCEAb1ZF2KSpY56+8LZNpo9Sged1S3zvf0YWYYQ7NUtNl6Co2qaQCh2s8x9HmsIArlsRpyRlrK3PdEHJ23RLCsjtl6y45q3PmBiqzeB3vKzT7eN6j9ma8LICNfEb9FpOM98wxugGmCDSLIv/EjOWNoaZjKhj4MUJFdJlwBFT3GE1oBg71sLmIKRAyXW7pG0aT4KisjL4p84tSrw7EG0tCAKhQEOILf2QvFtD5WK5WzUXL+OMdlJdh2w6eDXBuAbVVBwfqq69GKYdvwE8h4Y3VVcELxq3j/Sdwn+5Yrn01hobjy9Xu/KVlDfZP+8zyIFM+H4/gMh2vUTULljkv0lpPXq3IPcw9j0+nJf2uXN6FAfQ5g2EXIH/BBJVfRo4EESRwh8VFUmE4+U7OGbqLtgDy6o4l
zB0ZPmXuz9DxgqoemfFewZGrTyZLy65zdf2qIbXOZGC32liSJVt2jcFTfEaqgTOpyn7IHgv+HgdWQY2BNRkeYtOal8LDTIYbHiBBn4f9ZOSLsjUt6Fzl0qu9n0hoP9SBS/pFGKQYXj4vL/hV/DcsXxKWL/7/8/IxDWBzERoHZA+jEiusZzia0dqjycmf4EwipiDX7AlVNHwsC0Gg//5jmRx7LOPhY3ncKdTDOXRah49l9K8cS9k4ZHL7gbyXX718zCGFW68uE6hhndhD60XhZ2OrsUCOcI5RRIv4e3jFNEIalcjdZ5fc9fQd0awq42VTfWXIartmAYf5Yic4YEZUrTik5DV0XlHiO+2yX5CB37pIk5lbfW/qWcRNv4DIiz47eImB0rYOdJs7Gr0ObJjwal06SZ1RO0kl3kHNnlZH8jHS5JF0QMOK/7NuTn82xsH5OLfYOzTi13tNJ4TD6a3IfiGGHu9AXCp/kQbnPTAP34nVLwZPXWb3Z8H1zYfb0QfQm4fiwMrACg8CTyZYmJxBfOBnmfmg+HmuHZTR5B1HC1W1ad3GZfcOodPxEtP10f4gkP2kQRaWYGqQ7/hkMslYHfmLEtVffcjYqxg7NMOlOStDsNhP1rw8dbofN8rOC6DZjzQ0z0JYT+4a2JdpMm8GAk0ogTrhUOJ6AnLPTOQTrJopBKSp6GNDhk9j/y5GFICL7P+dFCEENES9kDG4pPaZu8u+w3jxMvFhZ9sZQRMjjFJW6W0KIBGBCHya/RaqQ3sTmzpTmyry8GNfMKyrXD869r0f9RYSSDD09MbYKCvaqRJVeGa7fXRdL61t+ZRYG/TPRIGkPYfszc2KaaiU1dQ1gYnjTO9hNhG89VD9mMpqeCBmtVREiWnvdq103Omx9EGm2kCW
OehwCtJz4M9SH1+KsO80SPAG0dq+WvY2FMsz7uZ4EQK/jHWegXb2/fBREzQH+416kqhXcUrvz1BQMCn+m/cP1mJ3Z/ZLBNlw/1/S95pXEAnNwFiaRffMryRAtp5yANLOZEMzuKFvmqCZpfdVNPymdPZA8RlTi7zJpiBjqh2YGazU7Ju4ByL1N+fkpcFJ6lSrjPmDkSJCxgUisjqBI7Xsj9usDR6qG0AiQ6x0pGXkFL38WhF+J+5h3+cZ+saacdO6e8jQxXdTkw8MddDOaKqFyH6sgEL7D+/O7ftMz3gjn2CkUnP+minlTrWMln5q5F1OWVUsR8h6p29fiKsGFeFwK2cVLsbZoGIUA6JYPKup9qVYE25l9gL6cKuyWjlf95Sm/odmtDTLwubKCvZYpotBTaop0ipfgNZsq9lPRwsWHdgrEjyl/Xy+26QzQ6hmaJhrCq7JH85oHxm41XFM32+J2JkcWZ/29pnXw5SFBtUPOrghZu1glF3V8HT73dhlu3x44VP4TtjNBs4fmtSgQAdYd+qEDd1F2gjNGGvQlSTv0Vsws3fEk36DHFxiBTOCQDR0orDzFGyE5VR/e64qBQPFLspIDGlvuxoFQkuDfqaOV+gSYkQktcp9qzKdZ0253zSVmfcKWHzcY7H9j17mlp1ukiNreuIVKsHTEVttoUIuX0hMwx+ZDGo9PhcWKvcF2FW9pwEWIX5DM1PHyJ+1Mfwu5ffbE7AE/sYmuXH2dpat4+9pfWE6/J7R5zPh96w+n+XKIDuRJu5JVNJLVKfGljvwJmJ4NXAj0UwLmkJXbjJgAyxPKAduNOWrvrzT3l6E7BEX6Lu0Nl7I0hQ8mEyxgipLwlhpcTouHfYZaq+PFogjjnwRb7cJjhQpc1Jo8gWaABEOQq+/
1NdO5hYd9XYWraRp6ypKyIx/2namwpymEx5I28YwH0xEeIrFSd9jMehB+5yHcTfR9Gawe+0p1AMxI2YZLTTHaqQJYQSyRKJNvGHoU4bUMkSN0oK8eoPX0DEc0ZN7+7+M98gZh73X+dB7ebBHhdnYvgpb16xLW7MW5z0+uNE7swPY/4BCP5vmpEixv+zGhR+pGH4MSvwG+v3jQrhn5WpHIwcft6/9P8wWMKJUx/gaqwzEjaFphAQxrcPQNA0Ns7F/n4BZcY9ErwZlsne1+PNB1mSOQhhvjLjgmaX5ZR9LBOJsbwYDtRX+0X96FP4Jtij+NDcnr9Q+fAJhf2k0ucPFMKIjQ7t7/AE9eNCzr+AXtXXu8Qdhh2MVCPuPKcJDpN3B75jNCaL4+daB8It6aHnnKXTlZoTU4r3bNPpKkIR7mg+mEVEpbYI9W7Zqhr+F9zhnLIkm3Q0Pplq9xu1/MAX8R5gHGX084zyZSV2tbHR4SFCtLlKHH9DdWx4UkNR4Qr6sHyJPNCZP0/OQYEvLYAQwvlmVkIeCiVPzBnJYnZbPxBjz2w9H6nyHkjwt/NnRa6sDBKOHN/bUvVmdfc/pjdHHoscU4ROINsCh7OIPsgAyg/56ujyoK1XZG6GHa2+UrKYm2bdAfBCSNe5oFAjJhwHGCOuSgZESqYQvBFMraJaxuFzP0I6yC4wXY/GF40LS/XNQWFIzFTTJJWPFBXkiS5IgstJqrrGWZkDVjO92l+bnjveKYMqlTrEefa9Wxd++d/z0+SFlqWQZsROHI24BgqaRJq3oV3k5epWzb6tG+pVcdN5WFaidPl6OXOXyt1UbytF+NVIWV7nm2ypo+luItgRn0+ZbrX7V5lujJfidfmVZhCpDneusHGObZr8q2OakMsPdJntu
8hkKJDbK9ShUto43OmW3X3XZ/OSygfsdNuf9CXlU5nyYYxYWI+TopeufNN/Ww5d1UG0Ys+XjNkYd5SfIDFscZ12/Wl+m7Eqa9aX/dWy7DpMZwRPpCnmnNzCTaoGZnMQustAFvqvM2EWGLtb7LxtF6xaeSBcZJOLy5HKC7zbKcS6Yvj1eNvi2tEBX+nYbTZp4Im83BpsYqcpC/SWLr5pYpCA4DsyiBkUEW1+0OYqgjX3jO+6v0o++Ipmmj6i5L9zL5B7ob1amt78imaCckJyelLfj3+kyu/3AKxJ6pZ6Oh6cnVn7n+nt60NDWz/OPHjgAOyJbRDqH+HZw3vLsdn0WsSEbDP9G24+i96h+N8doxbdi4TdgnUH2YHcgkdWSX79slDuinQsC9PtbVc6Sf/lFVY4qV1jmHN5IjCvMak8USIqpFuPVeNYJRfOTWg+y5Rmt75DR6ruT3yqjva+lo8F+8W8cTv3wYTTNXr3so/Pd5v4hzewWDwIqYyavkgM73YcrX6k18GJ+mPG2rMQrhI3eDbMDnzPkIJhqwvpSWI6PCZunoUip3QoellpYH7w56qvFp4XGWVtllMGNFhdS2wAT596KeobbjIjkt5kf7QVJ7YVMeBmJQpGbR6Ub+tWIkP7fBioCjSRiXQg6Shi1BsCbFmofNfAK5fznWG1PXq/gQ5VCHFIdwYzfbOKLkzIm6eg/Kq0VMfufMnpxxjvdE/vV58s9uZ+R4UL3eAdU8uB7/ZV9vCXY8aHU5RQI5LXD2kjee5hXbjWF1ftR/aGWbmlDP53CPcyO3L21zc3AGPZUGPGZekS54hiF+5ZcfWu/p2bkxv1U3Tf4B/CDSz9nkFz3DWZCOPC7qcvsM4l75q7UjeLiyMdT18bFk/ekrsLF3b+aus9H
ciWf8nQ9+rOcX8Uvvrflf4K8PuOVaJh6pA4uEd7Twdv2rZXR/M0qVsMIqQ7QLl0gAX8i2uMOvAfC8Lz9RGs42skduCV17/6QsV9uoa875Nf7619gaOoQ9lTEwcdu8RWK7pV2HWZV6Vw6hRufugWppz/RqrCXdzzseaPHHk7rPfF7VkVTupz3PKxGRHe3NPK7eM0S/A2nKh3jYWompO+HGcrh2m9BEt7Y/Xl0Mcc88rBndB4NFz5RTAj44xO1dsVwJYFeVjY/5IY47B8ySwS2l+tZcFvZnQJALyY4sAvf1cVdQo2Xw2C8feIhBTbYXvXi0XBx2F+IoPafhpKYpZvqTDzC+11KnUpUx1ZnDOi2K+EUEYELEzkXIZFBXjWuhYfs1D7Ad1BLvpkB8+xO3cTUnwd5cwRxJIeXyUCvmiWYHXwUcUhE1KM+atEHb2cDgz38QvmVzMwYFa9kViJCVRo8SjHmbkWoUHwHLzzvWFrnvn5DUbQh4O4X8Lu4+D1TO39SaKXqVdknuspRKSS8099HGrP3j/pXyy88rumsT50MUc30ogCelzdSxTpIIffFSFNpplOOb/Q1JandplXKjn3jC9pcowIZXTdwrj9oaifsrNZLVQ13FyPI7S9W6bxX+r2qjjQiJnwOYLOp1tH5u0ygcIm3oVLBEatfxv91ixA0u9nThnFNbCHA4BNWCSFhUnEGvemj1Bc1GIR3G5/t6UmUtfIEYs4KnfPSv1GAijfHIpWkms7hNq8NTpCcEEr4I0ZdU9VkrqVfzmJydO0FSmpfTcTU4v20SvQd/TOjN8dV/Vbqr438FWlM8TZGWOfKvWfM/UhXci9tCL/qjRllNlhL+NRso+IFKaFo+k/sl5rcLmbx4pcz/pifaf8WDrAJM01siU73
mR/SSqlhy2/HOWONaBJpoJIVjauONfvgxVMEc5nvgnduqQlt5WP1dbO3a1RJQK3FXwwgxmsy7edR5+1df4Jsct5evyX6oFEvVjot3cxnUAxyUx4lFtvgPoEb9nrj3j/87hnGMv2XO8VTZHfKwMjxZri9IFQXBp8YeZdtTbmxDRzwKSNg68sDXUMWQ9568aunlnx5XiHctxr3vEjJziyfJ9fFwG9g88AKAj27yNQ0bU7YR4xc2v/RoEPM03FRvFCYfKXOAYhgzwT6NtZ1ZkIERNfFqjhnOreYnpBaurlKUSrrAP2eLqIOOq3dWN0dvK07k1DrSW2KGi2Z0iJe6MZu/yMp/seXXycNkqvftgRMm9GzeIJeCaGLvIqVJ1PXLyR2SggMjOMe7zOpqIUqJOFSFOp6CXG0YkRRqkmXYjq7W//bVjRDNBTDJ+pijrQQSy5Z6Cbu1kc8ncpogdRTJayHlsvgo9GiXDsz+vPAn9U7IWuy5HivO/yFlBHasi515g24qosgL+twS70OugixuhY1ZZI+Uh9aLfRbahJL73pTMsFlEtRJ3geGnU+ENVKzUaxCtX9QZpdpRRjgD+qVageMVM0Z7qDuIiL1ca0sxm0y19v0AVzxFWOFJUn8zi90G1g7Jdd3+Ashx/pUJDT2eUfoE01v/WF9wr8xrHQqUAnPQU2kMQRVmYcQdPvDoeo4EELgKpK3aQB6djyYKUgomGUEs8yDWUzE/u8Bs5iehceBU/2dGmyGtPMKQdkJICj7t0IQaz8RgvIagvJjIChnhoAfAkHZD4eg42YOeBUCWB8bWj91g8hEfuoRwRHCa/ntYWnPSDZob8WIZtwGHlkmO+dD4/NCk61qXfakzjvTUVvP/8fZ28DZdZV1o3vtz3POPntmTWaS
TDNpu89uaCfN5ANok5gWmjW3M5M0TRp9EVFR35/6+nGm8GOmsRc17aRNKOVDBNELCFyC8NIqVIqKqIC0pWjk660KXi6U17YXAREFpXCrlOY+//+z9j5nJqn63vIjcz722XvttZ/1rOfz/2+JVF3MWDxwIPRKl0KZ3fyzVbjIdjwAySy65zLpzj12s+6CllkNTiq6leDw+jkEzD/dOo5KPkNIalmTchTYSTG6W5otYtPtzYvs6bl4YepYT9v+VS4Is0OZ1f6lC2/uaUdpjz1hLl5ie5ut4kJLBWTmcXLUMTjeeVQ1E1H5NLhOhhwmd4lcUK49Wv0y9uaDNxj6CKOJHS+ica+KhlmsAiebwxSTuZ+bNrnfBztbgrVMhlp37x7nRtY8L2TM8757IlrCi4NTMlPRzVVwswh/tORBA1ZuwqzLQgY0j3yBp4493d33sVh7mZgV80sVK6EMVWJp+wU6/ERRjNAfpfZAhOKZiAIHuJeqhkDFJ10mslSFVC00YRgMxsnOd0zthcVl2PTHln4OIxV501EhYl2PKjhnVOZ/X0KS14+rZi7guJCdiLzwpwg58aymTFEJWq8K0J3ikSi1Ti3/xmtBNt9iBbS4AqJmBUR+BdRJgRaYN33Fc1QPwwwkIWcJdo+KFruBrj/GqMWb8hKt5IY/Vws8t3gvmykAEcJBc5ittH4WCz+ooYr9kRWrZMroYGWmSM4WIkcq0+gTfQwPt33tZUXXIPS1h75IBFq102AqAGMIWpXtc4aIA9SqjCHBAKiAaKwV3XI87RTr39uKhQKZatW2x9N2H1lhVYaIqTzqly710noKsCGLrgBKCG9ZhNurjNSBGgUqI1CVEdQqo1V3oLSGZ04R3nqaXWCL5gVohaEWaKkWCJs+ZD9x8lxv
IEWP6H6gsXpSH1odgQeEZL15KFoCioE3OD9FrPwe3dtjqD1ip64sj2UdQyIy3oI8I0OwXGZLvj5/+Ekzg48HGe0ffpQiPQeph6LSP8wEL+q5bVDeJnJED5B3Vf/C79TpojcgsIN6ly1ottHVD7zl9xGzehvlA9dtlI4xlKM+8HDNAw+HHrhP92RDSx5+er2suGVSVJ1VbOkUC900yzLplx4iz69h79o3CzpZrVxY1I0NmevKeJOm9gux8pDtTr1VVIXgVXqL7hnEDgpgPHljqtLRaM5jMKRGmdSn82K1s19Fsit99YwP3HyTLyB2j5+JkY0N3NflxYnTcBRivJVDQRHTdy9Zcp/7nc/+TnITBvDkGW+LfbJ+caLMK9SwYN9arACgVKaHi5Y7c6ZJet2nL8VaQES+dVhmtX1wuWjLksB5PB1p3OwW9S3itw+dibXIWM/AOAryJgTvOlhoxXdL5Ur8/nfKNudW5gvSXOGWOFXYr0Q1LKlRsgjlS+C0RXTiwRGXEUf1iIPBiBOkU8TGPCwzm8mIcSwuobDOXdbdyOnkpvlx2IRa4z7KDkOuFwwHYA67ZF+lWSHOXZz7J4C1gxp87ixL4su9M9LjQw+e5huK3QqQMzjrn+QPGRSAB13fst48rrYMbXqYNR9y0grwA9P9w0WS47b8reHG+Pge1Lfo28JrjZcNHkE09AjqoLD61kkflkgz+bil014y2T4cHmZS9bQXcI3BfeaMT2bKOX1wUCR6heFCeaHiiXcPe/HCk9fNH7tr6W0AX3ryID5KdPUATtWVYjPmXDKxm4aJ8lKZAAeZXORv6Hzonq+YoYMtNuwjqx+798gwnqiH0SWeYXQYG9WhZb3drmstkdNYdkZAxalDI1eKeKVAzz3s3ah5sFh5
vPXa2EUE7HzXpNEedFP900xrGR4ank4VkEQfjkc80MezUOOLBcQLZwiiy9S9nNk/y6ZwsGSxa+TbeGRmD/ptuuVjqOefzOx8k5n9+5PJYrrLygTn6LudckbtoO6L8WfcFM0x97kzMWNWMKkf8q9b+JQGHNPg54hQLSvae64ik9VK0Fc7l8lBlgmSa6EGva8dJ3DByhoytUmIJMRKA00YNgZXMHA4DNH8YG6FjbmliRi5Kx+gaeWaQdcuNEY/u7IBwNwX6yFgrbGaDaGYDeF5zQYWBgdDnkbQeBqsJ6tNkgQO0LEqbvwMkU61/ehnKJbiBTgvbYtAbQuNVtY1T35DJ1ljAA8j4Th6ulDgYcQsmOTWSQ/Du0GTDh2CUYWsRbe2NSvvY3n0EfWxqAQmZRK6OdwKo9uXd/ryeuMLoI+5hLCj/f/c+mThvFp+skvTBt460q1WW9ZiBXqsxRo5+PoUYu6h5BEfglm6BbyYXtZoxTJ+ukBGtjbogGf9zqEfnS9SkT19pMIjgMWy+hChm/f+rzIpdtleVPvFsRpL4TmBi6AJXCiIf2P2t/zZJ7V6sGQuKdZH548K9ChFbhAjPoajAasrVuseGU1aXcxGQWCqkKg7anUFDPbZvuKQWW4UvnpNLd6QaVGPDLG5aoS7MvWM+fXIUrlVsYlgKDYRM6WqXUShj03w1QT7uogLkCI2ocPWem5lkgkZgoi9ixLoFxPNFxn6f7KSxQl4ED3KftCojlrnyas+XSb5RJ9H9nRqI/tfVhu6eLoeglnVR4gLefWRifrIzqs+CLEbDqmPsFEfwbD6oDo7ViWN+jBefQSN+shEfYRefYTeNfEsKlp17dVHNs82ClEfpnY1SAIkaylpLO+kUR8ElYzq24y8VPo2s6jJWLQ0
tTC5eipyEu31vBQMR7nMeaNcCnqjkiQ3pI55dt4QV9CEuAKKkfdfh0Jcps5CWu24q0NcvteauR3/BTsYR9V0jaC8gmEXoUYyrj2IpNFDCY5lNsgLGWoMtahIhSx6OiGL/nNCFvsOaW0jDgbdxPUeFTVCFomQRU+3R8W6R8Xn3aOwSBg+GQqCZX5zijUWZjxaa/S0e5QKWR1piJo9ytR7VOiFLBv48zg7m6V1jde3GQ/gMls1UlOoUxGrkMWq/3hXxFVuaUoZIGQqZOFqIWMlJ4FkktVClquQNSIWAt2MItZuRKy9RsTarEt7GhEL/0MRC9eKWHiuiIWNiIU4NhkSscSL2OpYU1A7xSZcaSJNMsGNgMX+kQ4JWNxg9NaRcE88hKnmtkjjnc5wpDYtJxqtmlY71v9ASWSYZh6OJiro0zf/QnPIEWlUotAEMbsvGS0O6etvZ8tZeowxW2BF1e987rphkRn6Uov65PSfIGISDdUBuQwPJm/MJ/n10hS3A+WZUTach8CYpF0qGv7qwhb3EbFCETqMhsiJ5xb6GFmTP7aXiV93d0Tf3fh6UXnxcKA4IFojfYSt1kr9APmzn07rynDfvFGD7UzL+UItGlE4WRprMqyFZlRzivRS+cEG9WAVJCr//uEGLO88FEE5iCPbj8We8YoNPh62gVxPKDP5a7X07GVNLcM4RfJJY7/gW6ieNAN47dmnh9f+u44pVgbEO+4W2GXDWGCJ+4IGj9wO/imSWmQua2qmZuzJpMb7Tt2TQd/+DCyI4xAZoyfkDyBXUWAi7bvGbjxVZcoTBw0VTfV5d08Z7ZPxtFtX6CWegiyAu4Ub2C6mjbStgK6XLAQIbz1wNIxWHiY58mXo5JJzO+bRpPiFgP2JiXYMUe5r2KCQsu4a
zm5ZwroqHuZEyBNvy6+qhcLDnLTlFw8rm14V2U+053oFHF1i6bMaUU8w1YvzYW51QF6WCQx9OYOcNBHd1svc6JLrKobaYC4N7WZOqFLC5ggvrNCQ6rKZYnSp6rh80R0/WKT0pfnTatT+DHpO2Jp4HAWgsL0tTPP8hiKlaivKbmn75YgoiWwe1Mjzy/YBNIDUJ+51iDzZPVRk5OzAOUWMCJt5HAXC/X6Z11+iZLSM7b+gc10ZFBEO5K9THuBvCQWEOiqOaQDBJGeKMA8qL9HBIiZ0GfAI3V4s29SjY22WbbDj2mUxBVPGvtsoWMYl6FLfubwvuIT9WKl7MOhzVPb+jpzkOEPQNG+hpRE/k9cH+o0Ax+Rrxmf4zVOs67sE4dSagExMBrTa171okA7AxddfJySV0O9wFm0l8N9E/O21TbGQTJBfNvYbbKSRwYJkD3csf7txXmPm66Nw+QJ7maJh6ei1VFQZwdAVS4ClIYSi5D5UdxNkSUunZTV/MZhHPvmGuhvBuEu82NkznZ6o7B6huEM53fZ5PSSqT10kLuIl5cTt+sRtJs4gqoNR/MKhgh53+yCy/2V7sRfptcmWbCCNiRfsjCGX7GCsJf9K64JyFiNKYUigImXgShpJaoMxy6NHU6DwtOt6UjnjIdADybQNC1U0JBz+Imvl40AjEokKxLX66VNm6EHpE9REgTxClBjcqmBmK72sYZ8ps/zHWAXGjVwmc5bALdicQ2fq0hrZZK6fIhpaEAEFCLUIs8jUUg36IrH5+NZZ+cU9dyRDiG35K1EeOmij81g7meeUnysTtkuF5/1fDbqwbXHEGhPH7XbWStOE/zGmP04MEvdes1Ag3iD7jWMnCzRplSI/MUTkZd8vD4HGpC8yflw7zmR6fiup0gUN
+/tvSEzSxjVm5mvsz6uhRdnbxD0TRmPk7E32l/S99T8l1OXu+gT+UP/VqgN5SGvVIb/Ez7K8GeMvITi4210pA9kuNkdMNj/fwpPaxwzSNqiXx6p8mfaZ8groMsQHaX12fko3Q5M3sBE7MO7tOxPtbYtZ3FAf789YiXGSeVAj8MdzfFG94/8Vqo/fkfHDMD/PLMG8xjRN2bsTciG9YNPQ9Gj4KK5SB2Aoo63SRk1rHOoPIhuKHlO3UyOylyCxzFgkR4rbcsECoa/ZHdi1WqC9v0Ea/eJlZl1tUDTC6HsCr9Y/e88viZrpf5rv9kdPK79zNbLS9U1PL3teEXPsRdrm1yFF0CfV4KtJ3ACazH2UjCdA8a6UHE9Pt7caYZOmzs+KzE+rHJGJZ+YAk9LmfmB/nj8w9sXy6/uJ/9AG0ej9QDHmieUdfuwe8DDrD6BdUjFFPkoEb5UU1uV1tBqwo4V/HeUx6ri/ZkdlR5toOwP6zs5OM8kWMgoXLmV5iQmCkSuJgDgXaKUDhwKIHPgFMKHrzwIIDKaP3QlyhesVxcz+rDpP1yv0e/u80O8tovhP93McqRGwcy+SE7kaHDhdEkdN1DYQgXqKS/MBFPRXgsWRGzY0/5n2hBHlcZ7/Rle/7V18yUVJ8y4aCyvbWT9+YTaSmo6CQbnxxZHpiTU/M5v1z4YNk5PG5MW6dRv5H3YtdyaYZ9EawG2pzYkJjxXavSQHkHBVcZFPw1+YxNNDh8OcZlq7gCWMu88g56DRz1DXSThjZYtKMVNk/Ah2mBGFMRNp3oK3XSKtymvlYQUmLoBmPybyAvaV/wvjmNnU3ULZmSn8ydijCoRjngyjHB70xlw7wn0XoypE+21k9h7U9Cx+irKMA4zc4cwVbvOIOjCI7so4ZoJE
BvcARofzP0LTlwEGc8w9JRrmPa+M+m4FNcOXcHibAcJ1IPaLyr/mpTwOVeJWbtK54iVbIjR3iIoHDGNrAMFsAMEM/IAl/qQGXzZrwZep0S7NGWU/ES5X7N3nG0Nm0pIhGmAv44wAf3Bnn1TY5WfkCh1cT/NfktwDkO+DKb+EiNaLYmD0uO6Oory35P3QJpJ3PS0vlM1rgZXKkQKe6yptoRrXMhowwQJKOwN+DAXb88+DRw5mNnJjYqLIhJZdBdq/kU5uaxXLReRZLnpchS0szi7hNVq+GKXF0Iws0GJLt9IKRF+qrfruTtNUVys3lnvo88Qul6MHtgKwS2q4z9T9GfzR2AuXoohjd0umwL+3Ph9sdFf7rZM/ef2Imj13mqnSAPwjgbSu9/SbUKvEUq03upwbHWu3tDiD/BkE1gVs/h7xozxiWlwW9pndDSA0BP0kL/vOzH4YxtAZ8YdE9twV8CIyNC0+Tz7dvS844DcnaKYW3LkWUVOJJd85wNCSLtsRDdjsL7tzA0QrVn2+YHhfNrovo8nJ0m4ZoTki6jQtc+ha1LzvrrFo2NOFSy55IryO1kpDFH6WgffBCs71BsvU/l7Ok+3uTjAfubEOekwrt88qPYQV3MekJISFC4b0DnUSvsc1ax2Ec6Yim0ZZFuUjZq6CfcHGgdb4WYVx3qgcCua8HAqJcigw/jkOg/cr/6bytA4XeKvR1Z54VYAlT/2VYDymf2Of3StYfFATxZjCTEfDqnBsaF2O5Q3sdzA8ztT9gdEjpjznrKk7LDSeIsZVd7J+gKKSQia3rx6eeN0QWaYnsno3xPjPSUBG1VAG8jhT9zesftdPEnk0G/PQR6sY3YwUpGoTvarDmkTB2X8zriLtjsW3+4Kw1pny3WtNxSwSQ69X
oAV1N3Gb/2qryOyuvt2qLcEEVsIsYsfZ6JntPArIBg9//yp2QHCGlPPBEEp9s892KiS+COZvxjwH/R4x2jPUhPkWdw2wzaDtOIY8Me4iJsfzarqJjbU3e1fSYHHYdyV6NNd2S/VX0BvC1G4r3QS7+e3nUWCvLKYTQGGd03wdmyfCJYV9UP9mjRmIRNtIGiRxlAKdu+X56JtVGemqbJEix/6sI8c5Xa5Ysx5wo5VpJNZ41xV0DvjwW3UHA1flMIBGgqUoGl6e98W51zJmoGVaYDfP3P9poGYUKgX6Hcc2Y+EHF2FXAVWEftoCktCK/XnduDfrl+XqL/97ot9O8W4nib7u7lbTHke3fKfhZnmODwyOTYYsgk2sn+SRYr4GYrMewQ6JOPyHXsFwbOK+/PUgt68ym7oX5OxhOV0DGMke+j6S/QB0F10fHZ3Ibt3TTXZbCt/F6lZ3VZEiuPon1EQFUivHlntFDg0Oy2ROC+hWH/x7wAEc6vxmcoqxvQ7BBcqidh93iUWWk4UMR2vYNLfLOcnT2PxzHzr7ce0upHcEc/Y9sVnu5vIYgU4LlZtWTHAX2jtD3GF4hPv1ZF9GxSVklqZ6xFfLyRNIpDVPmedO/TX8pVJWZ1d22642i2XKlso/xz24rj6vBW0XnKnqD7dps5LsOvb3mflXBKUDiOQhbJprhyxlTf59Uv5tjWXMttJGL+0u36Xru5diN01MAdiy02IPkGQYxHCxBd0bt1JkFbo1V7I4dgeI4YNXx7XcADYMsa2URos6pzEmU/dZJQRCoGylTBI6ALm7VWyWnFtxB4gCyq4R2jfFZT5XFssFEsMdeUCvN7Lp1Hgcfg9T+1pt0QTQKhG6VH2/hUzzWzjNFtPc1oaB2uyGFuQeNqyjozW2iJ2h
Bf7njYpPld/q3yEDIr8VHYEvBGvOptYywh9QpjeViUZIts/fZJ+1iSA55wxAV2CSD+jryVMfuN80Q3jqCe/g3hzbGxuzW/zgdNa1MhezJ14b7xEHLXNv8RqmloqBvfX1obHu5YUT3ebj85ln9TDt2qMJsWUV1g6xkoixkgixkq4zPlrSso/5FI3ttWuntCXbGIMmtSpOvT03rekScVvlCO30GNgIYpUzdNIbI/rPe/MeyBrbeDEuEt08WhnMHvd9lO2984gF7+O/V8rgoOvCxd6E2usFi3I187l6NWaKi5Npl1eiVRvneLrJKn7A3PsR6+RnD3LGZd7t7+YE8ZcdDSRTbv+irk98PlITqDFuci3+AT0Q0hKjsgZGwCpejiFQxAMOMLCC5WdVPkbdHiZPAnaGFEeIa3SV/cEeJKi0Gu1tpFkd8YcDrrsRuuDyI6jjFTnTbo1DYINLOYV6eBuBTtpbJQ6fmJ8CSOzQZqf8ev/e7Pj8ZEr79kpNkYyj6tyPCZM2kLbVksYA1GDJcn6nqYUSrUghT2F3dViNymfVbae4bcaOlSNQE6cyk1fXU7rX7u928tU24ue8w9sS4fskdn0EDQ3xVvAqdZ8Oasf6Ul3Q7lOejRD5YChSFDaHLyJcQFpDD57N3C/BEU5YQMPjuZfGhOlUZkyu5kj1lfzk/ZFeQ1Ng/P7evKvwQGEv8uytwJJK6hG9j3nIwLNyabHigIqLSItEi1bCxZ6eC4Wl92p1Ixm3CEZ6lQkVaQ60GlfBkAqRtsp8IDvO3xuatofOCrUhe9AQHWrVQqjoTqH7JOPPodgbigUTNVzjk1XsvvG33/vIylJF1BijjlfsXnv6dnAepp6NrMyuo/+VeUuAdCrci77qObvx+6+KiMKtFmPsHXFB
UmQkoRAfU4KgoR8s4nAdQuKvVnXoOcI6AAWFmJl1LcmqMaZlh1S3EdAfg+uKuGbG8N5Ewk4kID8CsSzUgFcrf40n4NJEDu8BNc4wT+y7Qt3qEMAVeT0wRTyuiT77hkA11CcLkfaAwOBSCjzUXFcZgd80amDfwZquhIupj325pQ3Gtk92swEqapI/Fja5grbHCgXFV70LlSk7WZkWC2SF/8tbDDfBGNQrr3qbyTXU8vUrRRVvbdLSYqp80NTZ+QAsAqbvplnjN9xcTGbCjm+/9KzpdISINA5iNO08xqOg1yO6BFQDMauJ1KUARllgnwy9m5t4/MaszHYGhZinZvmqoEAZXOzV/DQXW31GPcrioJIpzNgfoTSAeBMptgh/xPJ1FC15KLCUuRpcEJ89yoKmxN6obYHtGl/uILI9wU5zBWf/7NloyTfxhMzq4JOeX2eK9u/57OaLYBgDILw/39YUCpgtgeK4s3cD4fg3hpt82kEj72MNkvrbjUKpH1+N86qwGb7KQEfDOgP/2Dx/uefRUY41H1b68k55EAcgicCVVfa0TCtBNVHCEgtfdeIrEubY7gwsBe3KIdrYowG05KSibJz+SISG9NG8BlAhligWxtdFhyzIrp3nbzdhuBLeOlRQeU8Z3nNLlfmq+XuOV/IkrgxbP6ihvbvsy+NNmrRV9tCkTHItq4ZfH9cwBOgBi/ss1xnAimZ3VZ6GvdFU0yQwnwYofhnPLa9iMdem+/x6E96qGBog8pR/rGic8J4qPv6CmsbdfqiDdmTfR19Gd/UbXBxcRn5Sxsf3RDbPXxMS8kLXzQX6SGoYVXGRxMGi92X/PvUsRJPUiDwtziN+4Z+GWhsV2G+l8f4hrNMtnvXZU2fBq26hnwHkB7PmOCE3fI2gnAkZ
PUTxtiB2+lztL7UfRZWATzj4k4Tanx4NThLqSNoYiacQsC/EcEP5w6o042n0gvoDZatmq/0Db0HU4ChoyT8WktnCvkbuzX6qk69TqjNmRSHqv5Hk86FMllKyxPuVG7OlVT2RwmxoB/zAl7xdVO0povkNaCDDIRaC7bp03hoOsRDE2oWpXF+M0yT6HHSzravRBrVUibsHOPmGRVji0rq3gsk81hK5ZE5fyZEVM1Wxdml9yTSwAgEiYmizOYayveumZGP5Emt+kd60b8mgguJwP1LBzzb2jtmHTt9/e3LyKLE+v69KZ8m9/nxW5qfPRX8pFax9jfElBd0eUYnUqPNKhfFqYtral4UkAXUMw3QXPTZoVC/tMsp/S7EuolX1Y7jnOAgiE9UX0a0RdguL/Yz7TjAv/4qH4yIywRsNWMjZOa0gWFRWhBkSkSoAg04GAXUVrlFpnzQzQeAHjQnGbnRpjtqE2MRP3BSWKy08wtNim62rc5EKtNSbLNdpSnIdcmxXDDPeuPsUIkPpr1J39sNIm94XYPsPG6K+iNGS/XKa+3z+4Q/FiFynu+Kk+xxalaMSdzRVjQH1uBJrP+mj3HIMcaeqgMtwj71BTJdJDV9PejBUH6oH4issp5ayvbS0FLJVju0LZsqWYn6uCXCJdX2VuRx1NleZaYXALPXPZszjaXmK2LFgn/HTLWXLbUfV1SWIV7XInlyJW4IwFnboCtkHloq1SInx0E17wscj8XpaAKdDHRZeu4fk8AuAa7oOEa9plMteZXYpiskMfbOr+whgesiTFoLJP4w/u8Of1j/PkzO23DcB3fNz/lonzJ7whfh4d3i0RLH0jH0zUC/GGIt5IuqLI8jVPioLc7QcIcku4Qxxjy1ZLJFMObAVZcTjCnTLLUor
xIoBj3tJo0SRFIuyg3OuJ0Zj0LMRiKM7XpNEZYGoBAIZ+XXiYFInyGvYZcVQdLrjcacHISvVbXcbBpx/GV2/oUIvToivVWDqcljfpfyZ0GhwuDWaLHP7puzUHnkROFK9yhpT1bu+tF6jIQMi/7/SXlkpmqMTaws32HWTS1P2iVDmTqbBPmQ2laAZAkfzYFgFG57luVkIwzrs+ohhfVUc/3WMYeXIeQM8EEJ/QAsYyzaNIiRq9gXbSR+JdBzmUCT5qLNKoCWbx07GJq3WHYbQm/GS4oS6r/0asM9/EpvzBfZ1WW3hiSK8ek5B07T4fLpGwxhx7SV9XTIk5urQmW1iZhcgCDEckCRcCdFpd7F0LqxjkhcoPDhEpsDz4rDk1Qj+MFMLcpNia1SCVDvKh+wy+O1+hCWplwuHSCYuWMiFW31/JRJWK2VoHzzOQWXriF9YWmQ6ogXW9pNNtIPNveER1Vv3CLIjmFw51wVotJTpoVPsPh7Yf+3wqMYUBhw1KMfr3M7VjIe5v8CRuc/yTfPRfFNWzyXlBeyfJSYVb/k6Tg1axRUpHXD9HU2oiDROK724Rx7CKoTqjA7on6OqT18gf56L2Ao/hHY8w+DKOgDqPE/+7F8Ug/nIpnLdTvM8WtkJFLf2km4PJsiJ7hG9yIyMFJpMEshxwbPQqePA5TogpNYPZK38UT5bO820Z9Sdhhr/nhHPUifXNPKjXaMNclFOHDF5kIxhUeonGTaK6rWu8lMMLIpfI5Ou1yoBWXJ9nCZkOoucR7KHYQeLhsPY8mA9ySxxe4BdoifZ7bXRFkqZpetgMQfPQme3PN/Szq5gkdvXZnPayV/K2tYSsd5IE3+PqbZY6T004KqDIec65HzNkPOdiChAlVnvlGD4eXMj4qWJtwkN
NGJ38PkN3Y+ItX1Nzk9V0/BTHTmtRjYz1dzb1A/UJnSnYt3q+NDgxRkxutcB6TZcUyK0H/vnguqTaRgMHm0rh6JpN5yuOZjToiUd/aQ8ynVIDyTYknZoYfe0imPI7asjT2PF3Q6d9JuJzh8UuCiAo6IIcKD9/cjfZ3vVc2tTINr+sbX52Mo2COxlGzwkj/B2KGT5fo/sOFOIofYKClPBdpBoqYpAzsKxIBBYyIy1OQgVOUI7YRxztDaGB5KgOrpoNjbkUyC7uHg9VL7EhlUAAOa2LbJpJvJH7l4HvQdJFwRZtsq1crnMSSxzk7v79dD7t9D9SWCKlPKnAC0A/8y4yxDXausz9cOZrsaLyD83LgAaW4UH/doezIjqWOdOvwVJcplF2VcScjIArxBKyfIxccXlHq1/PALQ/chh2sn5vkAOwUFXu69mfdg8shqYYrffMnuilnje7XJEdj9Z1I8FS8swLmX3D6FYpuSOtpaXn+pthVZGBBHit3U2KMen5LNx0FqMA7elPRv0ttUiV47AqmipYMVKObCtJ46hPN9d6EXuYFVOH4Vj0tuG6MvVrlJkbwsJ2S8DK6dP9QhzLzc/3ZdBTNtfgZ6XX0z7j+yr81z9PWg2QJIikQeXUgZ8Odyn5qevyllHW38nYvR35N+OilaOTeyHCqg5t9m94VGYB7eDYVSGKmsA9lAv1/rz2yqVhQorgZJEGUqgqSf1z4zr5eQwF9NkItfPNijWypm0TGYx4YqV9izFiH4yUR8nqlmGaSDgwW9Vpy/0VsG67cEPIyiEEvxx+D3ol5lWjK4I9RuJfWWOUAPMQ/uKnCYy3snZFV9Dvrga+0DLnUlZtQHh8gwOsMgQxCLbSN8rV99nNC379YkWt3tXEDdNRmdFRCPFuvBH
G1XFlusGGmza/apSaYRieUfsE9gLi0DjagMIW1FhO2TtN1uKfHN/cwNyay2dC40hibZ7lrtoUeYv14Kelu5hPU3Si3hsZQlUFfpI4Krd6p7etIx4utz6A7Gnpy633qUb986gEF0HYnT2GjNygR1FwROVax350oLeRmtrdECcya13iK15ACvCHO9tZWmxz9PMrvS2eiaME2eCJaACY75RLXFwmQnbSVZCeUuFBkbFxHLXngxFxltDUiGfYD1M597hSIZusdDzxvfMnjUnsU69TdAbkyFcLne7tdo2G/4wyXMTDPSWSm4ZTxnlOUdhsVjOQFsNYNdCZLuec61j38rJhXoCMuhMOa0qjzVTOugXUicxMKmb/kHdC6bLmZNUw1T8HVgueJIxHIQtbEVDYTt2qNqX1IPUNmkOmkfwGMrD603x5WTuq+18DtWOWXPnyXJHuX125WUn8UDKGXnV206jkiMJh0ay2jYKcdLaKNpW6jR+P3NFZ81Sue2uKlykL0pnd4TweZi8umXh8nL7yR78R3azxOJo6gD5rHtj5eW9rbnC42PxGj51bi+yhLETe0iWelXqL3uFD34WWJWs6Mv9dT3bJR8ZezJQ+dL2FSpg5D2BPsvNno0FBs20fH3bCRFs/ruAQ1IV72SHubSM7mdmTD7+yNmzt7CSGWeYrg34Mt4pGizyM691IhXn8LThauxfJa/CFSRxsG6KYJMuzDMpnI5p8MSVS3WOM0ETD6unSyUSMpuc7/VKvCFiUDtol5SePUQYYYlA3SESkljq/wUAGIh6i0u9L9jBo+QgXNnR29ms5cybiBX7kZUlqGtcLRffcUwOGaPhatUX3lJmcww6VONzy72N2EbLCg9AptwuMMawBVvE1bpIGI9Cauyw7MAFHuaY
MjdeSEOcfsU2uWcWg4/h/iMoTzlPF64ohJlZf9kv7O8b9wseKDakCcbSDzlNOb6sRdFdsbSW6q5MuoWysSeQkR1gmmOHuftn1JwEuf0QNDC+0kdbuWuu0/Fsdo9QD4/tlJV8n+pksV4me9Pe8J0+OvC9y2mw3E5Tirtg+HS32AcMyzJuhCK9XoS4iwRZyOzYusVy4irj++3oXU3oQyA3MRY21Icu5zHQKcQ+7JfUrMXluOem2SmmVbSEmTO53uJ+VkWoIs+42UQadoepPr/MWuMJann1NblL/12gR5cbGXrU2FjIsMYMalq2B3v9cqEsGV2EI77afVSBDdZzAY5A+K+4AQ/GoTqeGa8RmPk7wKvrbp3X1Pe0fEhXoaXBWUbe1g8KcSN4hSW3zvWizV9p8mqD/RNT4+ZOgulIrVaWlRPPVqMWGxCsgJGBp9+TdQibweMGIoG3QXtmKSqfC5bEHoO5p31X9o+j2Ds1Yu8pdvxYXo76Dm6tFwtQmjFq34n1hLhFb4TLXASqx19uqUYwjbyArXFnRrDmxOT+1QxWVsFIjgKGqkxOikyqUcJhcrw42Yz4QmSeju0fGV0dIUKQ8vxuPwHbE9oOPgpFVF7t1HU0kL1gtew5AOmjWF75XOT0d2mTtA6XFVOyWUyAPi0kzcagBRNdu5AJzbP6T1neEymfB7OvXfepAESLdWHbucfI/WmBGI4YFmyu+W+r/+8Mf85X8kjfFdJi0szvhAahiEKM7C+ozSFHzY9FVbyogkuoQwhB212Ocf5q9dZykViJGicU87GQvaLP4AqtV7WyuizEuKIxDN0p2XAuLe09vR2ww9VML3f8QOzDHnFZYf8bU2NB9uKj3rkUhdipFWIEu4l1aL4qi0HAEQS+/QyM2h/sjeBu
GFxqsS4KNzJS15QNVUbw4Y5oZUS3rhsB0eVtoWIy4jXMYriEMujLcS1NOVgfrhYjDlecYMCqihnhonEyjpdMwIwOhk8TKtPAYhv2xlF6USEdybgcP8irxk1URzGpSn+GwP6aJwAe0TWHgsw99hNGbpiNsJl4Ka/EIRqfxX8rs5pXr6J77pDjr5GdaFqe11kVmLY6f5bNNao9FPdZPiqI9RK6f/qYKS18FDbETpeXn9Q4E0eg23YV2d+LRD3mcFKIl65AB9Pe/YGrGcPy0S5S8V1PGYhRDmaKSf0zUzI0EM7Ht5aXiz2VlBkCrHg5dDenTuY9OVK2G9a0thXh9YSa6xFL8Wl3b4fjRtt7+/cXRm9v+q46+EtPZ3r2mh+RPzPDZ+/NICE2I3M2fUe1U/zOy8udJ49Oyec5NqrjslFR6V/DmPk1R6YGscVV14RQi916512EUYVZ43+tRGqFTh5ucPaal9+FUy3iuGqjTNPKTS6D69u/X05tkUj+eKbmYF56LrO2Mve9GXxyFLxeiGt7CdVe0/EbyCU/NJhZ09jGwLiSbaWcfo7hMirRanqs706/nIUK2paaDw2aaNZPJ18ISFajIl+jkK9qZyMiDEWuH77gKJhIgnK9fSysRsWmGGUJq1w2l61QJpvi0owHVEf1aLDBdatRBHaNaNlR+2JQY02hNHWVUc1JDX5YDrtG/UVKC5MDg2GQEOXc+65N0EETOISyUa+DEyAsdN5T5GssANR3kTzNPY49bCOS59SqEbYkXYe+FPwHxGT0pbXQHLK5PNEZ2gFC7AA82xVyNtklXvtp33QglkKGdMl9bLzJcHXYMb3QVyyj5p2RhJy1T1gL2BYTh9qqGe0txNdboJBiO5PTRSjKkVU9n4XWZ4/IoBHyzbHY
p0U9ttR6D+wCKgpRVMyKQefrTe1vJz1+doU8bxQ+f8CImLBMdqeZtM8i4cErDY5oyRYvc5Ng90V+QPsjfk7Uhd99LXffEbZGFnY3n/bgxoEWo6mEYRXPM4yrivdQyKEOMaOP3eWV7fc6dWemL0H5CIjUgoKj0f5DgLl1fDVIvxlopGYCLxPVA4040PONJFw1krbdrxcIz3vwhB4cajmjxnSfKSoBOV6MaAwzi9jXUYRX6Krh9aimjI9C718vyy/WnkH15ScU8SrjrrWRuw5q3J/oaIUVH7UlCxjQn3L9lAJYqAlSsNFBBHBWBHD2xD2PaQ9YtQGe+9XVJu8piq8nW+Oj8fXxreGtMnedF1Xj9/dGGE3q3LhYjd/z0Wp6NrwFOuYWBPg00jo+Ja/iQ1OzreMVzNxoUdRK4i46Av9q2ok9unjPnXnCBDr/C3I5bprj+JEpvpRhvWDqLhGQS8GHuaXM7YyIN2MHySB2ULCdvdANN2k2XALbbCg3NXttrB9ZCD1kYFe/5nmCavBBs8y9HJmk2C5UiV72A9SKVzjt0njWJpzH7vdtrGVvAwNkMaK/k1Vhl3sjOhwW0Mj1SeUhRrS9KxsOXQ2fVxainhcvXs/Ca2t3yyGXaSx33EtpplWtmcpXVdQSlg0tDBROl20MbRr4R7csafQ59nrJKkGtYcQIkQZkEnJEzhY5cHkq8xqeicsJD9ihVlzoDR8Eic4EPhNwtCKbk7iEQbnV7xS89Km6txlM0czhHiBt6eoxbxwac4wdQgS9XC8S7kN4ida8dcrU3gkCVTXsSrW2RrW4YIN8vrW8RIcM26rSfBotpfX2WwahnT3RCxjwQVsvOo9QpVwRKKmjSO8B65erHpZLp+wRSQkG3kXltjvv6tm6ZOGiGo/y
HKO/o65AVwtklf4FBNQIHHjaPfJXBcqlXpV+WkkxRRdnbxF6bAWftPG3u9cXrpcXqcFMFUn2265sAxfRHyEyulMuJGwIXdfVbkpkO117X/AcvdFrIbajrPv3sQVx4XYaEQMX9u0yEPZh/HfgyLab3JbPw40ybu1TX5oujcoCMUVmwLl85JgtbDSh/VYenFqqd56ZKvP76GDmxthipZ5KZt8JU/+9hux/Y6iDV75OTK3IYmLflGzCyKzWigQ+42G5LH+DGY9R93Hm0Eax02vkoNt0+lgESIeIczRM8ecBxixPGwuMbxU5Rt+m4nWDsHAU6dFfcit6ZrM0hQbRUX33lFnaF2wuN2hdySg0dAlhXY8K94774IqYmIhJTOlT0Id6rU+4RHVRQ7h6ej2ST+RG0c4jj+iiMrrZh7I7MlcfZ01jpvOOD8+dePlwA7mpqaA6BEhpcq9j+uhCH8MfA3wPSppHxALpDuqZ6VXJT6/XonNUg8sfOGUjCmXxcqMMSKhqjpAa6gJfmK+Ai8FRjrD3ivl3+QjH5HJ9COgI64D5sFFwsZtWxpViIG7w18/4iLtUsBkchAzGxIo2U2ZatQuqFlQeKuzZBncv3OSbKhbeeMI/luSUDB1PqvbXSqxc9HNsn6k8uVTNXHnD9WqX+oXKsuuhHjg2RSPgn/hOOTw+rc1eY+iFakrJ1Iu7LkJcKVePvN6fqzzTirmCLm9Rakm6vLyPUWx2xum+w3okebvV3kHRvUiEM2TTv9o0t4vGvZ0gmgEzn7lSZGvbUD08uH5tEjLVnyrVNb6zOSKX5cQUWYUt6mOmqgzjgl3K7kVEEiPtPIGZSMB0rZHgGox6LDIIZPE5s9z14FNMpL7M9HIvusi67Yd9hyP3LObuodcQFYr3k2uc
J9IttutK2fcnphj9upSki+1QqbbcBw0jBonHAl099dq9yZIVryBYuoj3Mvw5bZbT649EATqA3F63T66EvNj3uT2YhWjwGqk5satk8IN96NpmkYt5d9lNWN6RDGqe8Ev1OGKMowujYr3XMcphVqqebsJT6Zrw1F8HiI2meFInYj6qnWYT6w02+kdb4KPJKlr9jAcaRKz+npdleeBy7GYVtFZvivqMDzmp4+U6javkAXH1vG6Wru8n080ugyLvagtJhtuqJwVfykVmxLWqMvWaaKduVtI0Z+ZvItzeDGQtZJYFlSBFjaRKfCGNkmYam0NUlUb+UOWhbwN0ty4o5eBGZePEzubuPVHC8ijnn2bc9I0CrjZuDRk3hYF31FYbQP5M48zy/xyXuBBeCWO6rNdYGr6pYGG+QGxTXMCeLTfO9S7EcyoL2akSPkF1a/w+uOmcfXBChbUewRRGcBGeVLtet9VmhAbQvTSh28pHA5E3jdrDQw2B8o908dgi7R/XWgYbWgEAtaImWWbZggYnCxQExOVFbheSUag4RS9Q+QzYhSFbdZmcow2URFpNrzSkMK5Ijqt60VuFep5VmhM/F5feS+uF9EwZorUKmL/KHx/MxYW6YBgXvdD3GbXti3pNQP5CP30Mcl5Yro1uDs40LmfK66c8IbbQxVpbRM+hGnHhgSJQk/cAx9NSx4/BvXLzvKaiO+6OE1qVtdN0xaIO6kLGABZx6lM3sBo2sCWdMTze/AuxTQ7ZGrmus1wpc95zAvZaLrtd7pvInXFPvpF1en6RhzUOD4RA9lV40evVWtFqOgTiCZMHzxkJtBijiHyhoqyHDRqvzUR55fF+DTp1S1Y0rCs1rGF54S/fiaIY27c/yQ7SyLv8ZbnJvjxEHL+GQhOlAt9T
zn9nrtI3TZ9CTCMsZgxUJHgeObL2qmg2FeC47mw7S5GGclycHC2dofv8oqpEHU8iHtQYnwqbFLtifq0vy2G9IF+N9dmHNdSk7PvyaF5z27iQ1xgTs1GuIQsWiRV8/ig/lJHQSn6lEQka18M2yRnqjIEdyhjY1TELPenrjcalJ8opdvGprXROQDpaE5AWq2lXb8yL4QgznckgywXzLNaiy2RhCq7U0BQmdehCdtw637UwhUc5pjq6hachgr+8L9glCqvcKF+ES1Oih0bse1HL/q8hLWr5i60MhYPo0+mUmzg0CojWp4vTaj/rE3ey7s53Yxc38Yy4ZNyli4BLV2Zj99D+COVUq6bC7lSDZGMhO0S5GSZsx3c3bxAl/EwxHuJ8OB9X+miwQZrmg0b0HSZgaM99RM0GbLxdeftYY0VE3vGR31wDx4eSfi0vT1tPRlHAOhUpHemxgWPbUXUbLve5n66TFTFlZzb5GC+3sdxbMnlvE02YKp8TmaH1h/xa3rc/ihhmx8maKLMp7sLiLfRK+f/FaovCYJ9Gsq13sZb2tgeflLlvidXYBUytcTntJlRuhbCu4K0m9lRehzk0Hztu7wh1yM8uR2ResZvhYY4TGE0GdZLlgpECbdKCkN/AhMOwujRoksYqo3rayJV0cZOekjGgd1V2Q110PBEdEM3+yuD1vNprxZfn/HbE/xZLCHyMGxdFzH4Fxchim+yoLuM1MejLmMbN6h3a+B2agcdxfnoftMdmOUs0sIs3q13Mc1wMeCTo15Gp5XJiuRpzn1HZEP8GJY3pgnpMCHpq/l9O+iRzNC3RMK7dd50X2ZkeNEWbz3esN96tU9mJBjS7TS8ulIOhcjjfUhnzQQ4KoSy0rjylKY4+xOgzvToagrvad6tKMhTn
U/b1g1NyA/Xw69+VFy8i3Io9VJFsvLiEKi6JaFYvLm0Vl/ZAXMIhcUm8uBQsbrGyRk9qOTBe/gpIS0sSTYW1uJQqLu3V4nIhOziSRiDWPPqgV/qNMFHJhH75Cb0q9MJP1CY1/KVr6+J0ff5jZQayCmW87ZalLHNzbNk9vGo+qLzHny4pOL5GB+uJZYGumm9Rl+c9dbmxr1Ot2zCLUk5YgFt13fdwVKTYbviO+FZenlhbe9rX6bQbIoIurIZGp7c8BRlc5WH1LcLyK6J+HLIrwI1DTNifzzcznDJofCujKbEz9BNtIKryZ5lqNrxjNj4+++TZs2dHT9qrlKlRLO0dptLUSNzvAQ4E5izayZw5zADgICDRXqC5sNoeH7N3YBWPeVZb7r4JLQIWxfpQmMIuA2dMLrRsHzCKYYFtfGq+sSPCOi+9rOYltv52GR3is/mfmNdYY5/11e2/GqL7Yj5WBXA2y4l7WKdMQMiFMNMdD/KMKgTth5CjLrC356sfJB4PMg9aMHbAx1FKVF2wwBiKSf8gHxzJIBc0nMJgezJPAszwmA8e0FaH0oeleCJif4G40IT0vRS7F9aOu6zex3RLg+xP6YYWOosQz77guSVqGzAo7mA5u0zaU8wG0rCkbf5z9H7Z/0CFBIdWYdtS/nZr9IJqmpV0miv0AhZCwFhswjATQ5pVgRIQjbfEoi1l7MyFttg/tTS1LEbkJfhyC+trfdmy50k1Ss2quSJ7G83csJeTnVbG4/1zFx5iBwImnQlQJ3vTFPUHwhUaUYnr2r0ZbdbuYmaXnF3G35tFIVu2jpY95q3s0xhdds2CjziOQUvDLl/3s+i78giNeF2hLstPN5O7amKhPzmtciqwct+OZJ/YJ1br4WCJl+sX6gjx5+gU+Am+
oGTadLLc6k7CvH9t5mGXml4YBi8SrRao43nJAD0qadCjwO5u1Aqp4PVfQadrHdFBFUuy7ecmxuL+d+65A3jAuHZ74qasAbtINtBQ2izoQlmmbTXifUoQEZYGZyKTxZzvZCGuQRS5zeVQt7vAczTyKDOZh3yNIZ8MG/K0+WC5kyaFwBJivGdqtCcsG6qNdpLPtPUIfPQBo4hDQfORT+g1G3W02oo/n9xkqxN6mhx8vam7TdlWFNJiVtHaXNsnDNhxRiMNTOhr1r123ccDDcy3FO5Df9tVCG2EAvYFm/LBetY8NwTxCOuiB5KHBa3LWfMslLTa/SSgoT76pxP3xqzGiVBb2mI8FPfxDAjGM8ptqBHY5r33mjREFj3KNNkweSL3kAvr3GmjmAt/G5p8RfMWviEYIEhmqeq6vwxu6iGvEwP1iZhlU0gwLAFDUFQLS33ipd6osmRkHmvMVz3EZXakrv71XByjc/X6S1lRy2ydXDdjBa1C9mIfTcXoJdS0Cigacs4BS9Pv35VsGuAqxP0qtd82gCnXgsruAOcjGYTEmc5NzoX4cA8x9WDoAaPHBf2zfdlJGbFHL3i/pN1pdhoyI5cdEQMlTUHGLvW5Cetn0FfY5PcmprMCRGvtvGNtK2EERWWZTfklgds1wBxgjZWp2yeUgnQvDc+9rPow9vcNHc1ToLCaDneh2vIVRnsh4voTbbH9m/tRbbcVsSHV4IGWvNXk5wS9dTN9++5UC/6A8hTpeTSu8KWPBWxjtls9azHZp+22vBnYItJbJvc3dKAeRKCdkWdhkrMz0g9C7wHRxcB+xlSpaqjEk9U/AmQSgic+on3Niov0EuIEpQDrejv4sSog3PuijxAtSn/A0Xw97OVaVfd1uDeJjvFe9R3vDYlhfl9g
zyREX8lxGNzC3eFLFLp3JvRo6pkLfFmrFid7gHXQ44rIvS1hOsZDMqWq18tshyEsjGLNy2XenHlsmJ2muspUyhgfK8kbkRtBqc6mm91AjgQsvguUfVyuXhEGnD/dwhTB+w3xh24c3BSbmO+FWRiJEgwSmGB/GOacDVnXmEPewNUV9ckRsRuuMkeQZPshZd22DyfasQBU/kiLwtivnv9vxkBgmY9r0AeqSPGF0A5hDyNzo8XLM/3cY+wrKzwE8v8I8/9qopWa62+ijDRzGnuCFsuSrfDgTaJOWDzb5e5JzAemPd8Xa7sjUOQM5Dte0z0X528OTSqLavZs4JEjrkYYFMAZs2ebz+6SC5wNxCIjsAFquU7APpcNEagIvZj1g6QgM00ZlXkehTIiMR34BdK+DOIu/8sSPJem0cgJR/B8+Te7s2eU/zpFWJFXTf0WGmjwlRxKOF8ZatijjrfWG7sGTXArLTljS87oUPsMQ1zW1oprK8z/0Gj0h/7ymBm4aEm+G3gihu0/+vAI1XHcbitr6Cb7o0Dz4qvLFCullecdKqED9hNh/ljXjA54tRVju6uPU6xNrP0tffvsyiqQ4MgNMmcf+EJsL+di1nBe3MBNgsskDAwZwUYOcZkgoZYjDPn5qEqKBPZL7sJ5JQQgdUmBkfyYfBnh5V7E7Ber1E0eQ1/NU9GSax1bRm3/zXwnryZvXl7eHWyR+UYStFXl6qBRP3HEZT+XIac3iHc8doPPmrTcN/ywY26NRK8H96wYQYH9vzG4yLe2dYjaBstgFIrg2VWXhGtL1fiy9wV1vJkyvgU6bPxgOgh2B6WS1Ae8KBZ826+GaRfe7MLFsguiklc/rKORCRiHgRrOAxjh0BLq3tMFLUrzp9fTDV+XWLuw39deurkm
7gzlC3n9oxZeDh0arD5UHtkIvwR8/7MrUE643/VDbKktD4T1eqrUi0DJG8+O8Jj9ARzYXn0Rfd/9zz1RQJ2Fx6pUa2QxEh1RVxaTduLIRcLhG89wzmxwzqw5Z+bPWWLu107Cf/wzUskOTQ8iStr+Fqk4pUzCwYpah3daWoRCWmVJ7UINrKPPKdOpBKiJ/Ejc8Ka0iEWtBCVxgMh4NghC24vo3QHgyfwUioNEHUyJt2+UPhOnNYOfDE6/WGVA1at/mGFrOwAaoTbIBQ9W2RRyj6BrmOqlqzLoI+UoZx3LgE8+uQHfH+Kq+cZaGV2AJ3B4GTKazC83pN6yjEkg7Ank69lOAd/HR3+QgGWjCJbJLhDEu4NWzgv/xyLhUzjtUknBAkRzU98HRES59kGUqaUiGw+J/rkpp4ByYByUUZxQDGjOfxp6dKYfKOnSZkNckQmD9P3eWJnL11z1uDuP8CCmy/hAXYU1umpcp7HdiV+NPQTQlhcrsyR2o1C/zeeYyJWTjHkOFftnRhvIO55Si+m62Gsj9WMiXg5mgwwoKaIG0rXJnUerLqv96FFzUSpyCH2CyU4Gk500k534yd6s1FK7Ks9gGhLOloMJz53HZHgeXeDpl9GFIB/I7DUMa0n+Yw3kVrRFR9ftu1iBgmCdjrWDKpjz3bFsUpahhoOhhs1QQx1qGKgBTv62XzME1aKLHLgPPYi5OMi2l/v4+gZxDk7dH+P/9MwX1Wo+82DNAy2vSuUbfzDG/3mUp65+CN+5P+KHB+QDctT8Aed7zIi/4+6UM9/JM5f+zPayPJ8LlGWMIFO4za+GGMYJo+8elndmk75+hChwAYw6ooE1J8/zTxniLemp4LnsWlA0euPKZfcE3BgXqiNKIWTqNfbEXLvmyaGrLVXu
3m8rXxJLyeDX3wcjqb0EfujRpXvKZDa+4xTRJ9lbQLvFm2Aio3uiwBGNT7xyODMk/NN8uqJOyaT86fuNfTSmdopA0F4zNAULgOn/UJjnv0d8pBWYf3xU90biyIkRCLNP9KqqE4YcAUnwHKL1in0YgY8jAryPLKV9Aer9zL4gpr96NSOZ0wrJNuGR2ajguCnBAfBAZgBxje1vG23KCez1vNBOQrDFiBWO0iLzvuKo5xfMD4IbkN6yLgFv5kEn2WcqxEKsyxzRcfLQsgzoOl8hWASKyvUT+dtisWPVCUwVOksttnh7MOkbaQL7SVNoAJrOwK1cawMMrQt8FGp78D7D9lU4h5y/hKvHvexXxZC02nWU9e1dbUTnjIaodrE3DZXUp18fEi/wXfq1Fk33QENGxxFRrMLTrmZaZxzT30O7MiHRs1lxfK7ywTFUAaKY8UdRjyHqGGlsmY2dBEk9VDBfvi8Ygy5OkMyc0Oe3DX9QvZlpwR8gVNXZK9UvvVrLoDc7bVbVujDZzeyP2i+FSkrmX+B6eB78IiPXEGG+U/V5ie6PvWKm8mDUcHdTuqtw9sRYlluwH0qVW1UUW8TaKMLnhPW8I0bk/rZwj38DAF2AulYfmhTAAMKkAKa1R/29Z6LDta/AV6mmX1Plog7cO54jLt5Wv9+k6o4l+e01KOacLnKgh2HZzmARHRER/SJJxcHSJxdHwC9SdEq/GCulMiay62ARlzWKvYhK7D2J/gDqTWE6RQnAS8nz34hE4wBZcABhFinVmTJrza6o5SPqhfUMbhud4Zp1a7VuIsjZkObhfZFHkBor8BqLig3Kqu6T1sZo15rnVubvbc154iEVFkOFEclleRBAM75ag52aYaOwhs9iPFogwAOUws0wlIxNfxcraesw
nyOY1WAsuxZ5UBsuTjLbuRU95aMnjyMWMQjfJZwNhmVrUjKOKHSdQzDGjisi3Q8uF2ZWnv8t5F3cPj91F+EjFWPSkB9RHHVgZyLqZpSNiBj2XfHogpqME25bpMizBIk19rKa04HxhvwxpTnFctaNV3nMUYHyQFo/7vZczVx/LWLEi6gNCBnMFsH7zIOKC4TCRXmNow6o5cTnqayfrF6F0LGYXA85oIaCghv+vy2FGtrreTeRLPaY7OFYHOTaK36FrEpj3wpWkMuoiyeVCVopIyJPtxuqzSDaIee+u3WVoRHVyKCwN4g4+Wjbmw35TwFWU5Fn6+C3CsJTBvAosD7M0pplUoP60sFX3EwUWjVImaJV+zRNPOjnv+Zh1sAlQuev+LBRt08KSo37Qb0g1XOBp8/tq1+9shbgZw21g0fcrCJlQRwpxO2O4ihJ06zo5kQ9+B9fAA3NKVI69AGNHrrXfHn4I8Bvund8LXBJ89EI4Vy72Bg6LEsQJyyxZw1Q++sv2mJ0BGENrtHqIw8RgCvPA7SHbrv98dxFvUBz1PL/Q+KAaJRIM5YgpFflMliQ5IwdTAfUZgeGx5egs/7w/cb95UgZT4nmfCruFswdNh0po89nKCf2QJprjZsOjRugWw9x1tZ30yIDLu8j0tWt1I64CQgFmKAM+ae55nfInuACujuukiPCBvu01ffnlOnSL4HBn2pVtB6Mq8ieSiglF+gksl9BcTSZgAl1dmAXiNvjLsN0td3ptzLZrbH+Rp9wt0Aks+cZlzNZBqfYY05WyXiGiNaV3tCdXzMulK+JP+ouvl7lD4A58o+dzY4/L0YEKrPfCMXPwPXl2RGN3X6401WUrsNrhLbB+Ax9E62R63UWR+I4ikww4DMJ3HcCCEjKdj33mJmn
ZbBLObYvWygwRZfJlKWY2E/L004xUjJcwHt2IaO5Qxcm1e0/3GdUnkP1s2LeINwfdGewSukND/hz8QaovEJt7cBig5GBXaozX4GM1s+cvyvsKQfV4II+WNCXEfm87gaMRX7usNh1G/a584TKLKqDkyHk/jM9wvvMmRh6p4wXp65CuS3WmYXMs+LmmmpRK2+X/XEv7BSaZL5oae263L88cJEzlRA+QggsPUtddloGi93uhsJvSIPloBP2XZxBJVnZSOM+fGS/L4u1dYPCjF2g3LCiVt9KXlQ34/YRxnYKkj7Qm/hoDr87vLRW5TUQ1v50oUqiuQWwv3LG78lQdFBfOM+gdEAyU4efbkDya46gjA/+L175i7gyn080tLBPJQRjyjXpMKSqDPVkP6fRJ9vLQRo/W3TH6NqvhJru2KKb8YTfr9XJ0IMU0QGBW7+/A4FVLLI3ZmG72URyOA6zoqoBcFt1Z3/ns/5/K5pqRC5s9tSJ15KqktC3xm7Xzi9j55G5s/emVY3pGrMTKa5RIZXvx4P6cWI7Gs4SPTwPZF0yFdcV5+zrWNCkN2o/MwtEnVRXVoqnn9bdUdHQj+TQ+SJYJR5lrLwNCBQRbpHFyys39REMjFkPwTOwAAYg9rrf+sEw5pQrWPAkU0CTZaJmIGz2JqxDNgRUaZGaWvb2lkzVbSdOnUBh2UkPgAvzP/WoxunsXmWLMayyJc9ypC5LhLis9qxESkAiNtU9QPjQjmZU8RgKHPsYTU0hYxTQwyigh7gYz9gXPEO2118HBPGQGu0epTlk7NvpMODVfMWcUuzL+Dz9OaFSMkXxyjzldQZeae3Lz9XS6KiflkOG47LTpx6bKzMXHlpG5jtSUeN1tiv0iL/gBHIcPyS6GW44qo3sHQlLlBTo
KIIjVyE8SD5tICOcTIqUBSXDN+XBtncaKxK3TusxSq3HMOiGarOOMLoinLDfTeBWxqzTYEdLrKSBWT2HsXYP4Xt1Wvw8dNfCduc6vC1sUfEQ3Sh+K1sFRkZK8xs0GIKbiHTMZYO1zYQvPtGP7Qs9Cltewz1/3piWtzbp4NH8hv+za5HpBeaaxdunQ4Ft38wEALV3n//NCBiSIohySDQEpMkjY+93dbxPEta5H6/UO+fwVouGuu8Ans51y56UO6E00PFLVXeJ2df3iNaBBkmQ5OyZutE/05MnhSbdjtHhsF9VigWsiyPaCkBN5Xm/PBIrCCyp2O2d3goJkYZsIQ25iilFWS7ci5ewhgJ7e9L8NLBfT/P8n7umu9J4Iuo/tjzvERq4ABdOYoTuIF9FpQI2C8ZSNLFKUsQagKhFoKbSiL1NBCYA0OgVLvHF3LEC3DJ7OumeQg+6mYRI8wO4qdo45sT7GkCaU22zUtPASpwgplHZQq8C9BRwhtCzwGEZSDToCXqe7cJg0w5y+p9aOh1SiI/2NJeLEIC7I+T1cOPO2FellSF6kB/UN3Sc+NWuOYW7d3aZI4/clj6ZfQIPRY7lUZdo2L9pyYno2DC1IWv2d4x+Qg4AsLuEWkTTBXroXlEom5EYCFh1FiBgE7xwXh9EbeCVCsR/CbvJymBKrzXNvAgj65t64KV66I7QWdknQojnOhfdoMQlmHajQ5fPx8XoDQ8R9VVeLCj916RCmnZ0b0wJR20/26rSQjulUKdmv4uyHNqMmVvfd/d807iovtqYs8fw1yKgjLqnxVL8A+Ra4kPL8ve28OAyMJBwzEQ1sthLiQLt6yvl1IoAskV1/3Q9bOTa5RnAUWVhT1GO2DdHHATt+JCmSU+3W+Amk2/65KyRzdJ9
+KNIrxjdMB+JDjJz7M/urzV8EbmrK+RBEP9pjG/3L/q366AEAiYDylw1eOouWbwKzajyKjnmTkQIWbzYbVysAoTY5PCrzGZ+m8q36fC3qNs8i5gCI7l8EdwwtS9Yz+nFaCGmOim0Y4ZWBVcz17ssTSM3iZAFHyAx/WNG4RiH1Eqd58u62RdswCIcYymMVt9+1VRBDcsT+3jYNloJsf39UM6Q6FGyML7Y2qSvRRp5tQDwaBlDG8b+IQ72McgZ+XNFH0uyJCGL/X6GgnncV4xaaDMQH1jruAqXswKXyXVfy9s2BT2HEM8gVoxnjVNWgQaiAzw5/kExtX2y/pVXR6pp2HfH5qjEB10SjHBaeXGvxxcRmgX7bLFPnGiusjVVyQDJlCsG5EFd8/uCCe6+CY5HW76XGUBpuPvYUO3MdVPLtaqgLgAR0l6u6vkiKX1ax6AbEokiHCYKZhI0C00KJmhSMEGdLcJMGfeymNTfL4tdwpFN8eHTpzYKhWxfmYLwRXymBPFUHAT7CIvCPtHyqbUuW4gizVW5aRkazTrPaKilyb7Z4onI/jMn1eeXjAbrYxjltdG1+iwN10pSR6H8WfILtNrs98DTs1KapM5I5fkmJpW2B28g/4p9eybbNIJMt6f5s4JyNZPUMbm/6RtRyhbsNL9mbuSbaBb5ytj+rtmU579oNImjpCuRS24US2gCRAeVj2FdZeDEmatMyv4sWrxyBKPJYBM1yiTVxUHIfoTOKE5PvAjiC0QcJvtIn8BOZdWLvR6ED3/WNYW3UsZAVhWrl44CXeycYvgmbLdoeJjVwKQ6m0I6Ly+tlj0or05q/1SzqiiHIoMkMdkVmFeMhtzPyS6feFfEqu1BCYwlsYMq4jDt6ueawWz7CJ2Ypbv1N56wsi2f
HNFcpn4HG7+zGyBq2t6NWpkjLNnmviA+zCgr4kdh57VQmg51KicarkRXb7o3iqYu115UBqYRx8LXEQcoTjn9qKLZy33LZ+DB7M5zBlATy2Bh7rsBAnVXQkUR32kmatqgzQpw70vt+UNRxnE3TOqBhDlKzslpGypxhofR6q1TQPDxst0A0UflunmPlVmO1xcLqompJkDJLqtgYZHcnyhM6C73RtmQiTaesXJ0X9CVP2TOINsNahfErAGM1vV6c+WY7Kmiu8iBojxr/Mie7dQnYu+eOtkI9ER8OGw9SPWu2/apDntz7J8mZV4Eq4Tm3CBm4/CMoHBoNDBJO2y1wiyNwyyM2oDCfZTsz2hhr0gF30JRMRaBfKotRaHdj8KTlnu1YRMi4AfpkjS/JQJ4FdvlClAKFXi15YrJPCkzLixZBZqSQRzuJbyYZ/kLIWmoF6JIMILChCiWX1nYV7P4r4XdsuvHeCl+esIoICJHPNSJ1FrVidTybYrEF+BUgvMzlWVTMKcGNCn07kOHP5suNk/+KBzZi2/GGumju3dRDpLrhFqW6S8esAZb5+GV/gMWXPP8zY20idqBG1H095ZO5fCsK4RDBzgaayc/qfGLW6jrhgjXT0X21De9yVNZ6CNKcF4WYQPbg6VJRax/Ii49nqarucQZHtByn9EzKvFfQsQzDcBjWhLlikbYLwUiSr8ivn6kOFouXahG5oYecT06NP41d4iOIMgf+R9wcwgJEgayNQQ01Tq3Lp3dMQOUjhCV9ovoAsfa7fhqer38X/pL+WVLkqy+Mng3QZCWewoiZJsnHJMveyDwZHvE1BY12X3IiueoIbz3BfIca7EKxAooSAyMpeyGzQst3GjpvtFyzym1t94zA68SC6gFRrReXWcnS7NMPDjl
t56TzXVAACb/sHCadFOwGfoNu6jmnI4Q2xz+Y4Xk/3aYM6jnBjsfKqZZ10mPsS7viZRf+ucZtYKzO4oA3CWBZhO8aZh4cMphgqV8WsEikT8wrq41GTivWuUBQJPjsjmvZoTTKlWlx0uQbaez9+mvkYXVraiCZBKKlPb2D3NgQxyhXetzvK/4DcOi7BUltZOz3GuYOTJDfHCyP+81TaVI5D1/rVBQhzx09/6L0Txuw1dIYyo/SANFqe6UlEJ+6MnUtAwUBN2hJ+gWo3IsCDSH5n9RKrBqmG9nEal76HW+8ESewytL94avyW3EvERJ2ye0H4Yps0nJ234UBRFNzJJTkb8pNB1y/E32mPzs9NSkBDGdmLlVq1+RKLp1DJGPdFmWjOd6IJt63yeECaQw7V14EHxqWAWOmwaSyugwSVTjRWSVIK+iXN1Dfyzu1CgLqpE/IdewXilarjqsvhVLoqdn0+gMT4kMQ/8Q8pVonfy8P4uGld3/1LdKtacZk5SxXiIS4oaOIA3wNf8rFk3pTQG2GTR+n8BX+T+GZpDGAwPgtZW3X2A/wroju5h9DeI8TwSaI6dsX0sS1X3BtfrcEYiTa9znn6z8QIWChXHke4ubpDYdbLFE5r1Y0Cq8L+axPTW1Jli787hoJSTr7aejSmXdoFSAljW8oms1dnMMkyrfzGkjhbLTUAheMgcqE/e+z9TTIJ+9FOUWx3gGUCHwz3zp65f+2bBY24is8HqI5CkdomiCObWiYu2i+LA/KXLG+LrdZ6Viz3tsasH/jZi8uR+3s/kRxq8o7Jw+WJmmpg2s6WDDeEXL7KEXRO4VvFfWs/oT9o/BKhrYnXn+X1Eo7wNT62RikwWsgcNLqn0KnCfRJxD6+nixhsbwDLSAZF2u/g943uIF
bQQycNthbGEJXskTrXdxXYWvI9hW+s+/i+la73P5VpMDcf7WCEK14mtSfSAUfhCUJqr14W2w6h1ZQsVq6GsE6j/y72C2klfuPzpQzsjqeK6FMhV7mratiN01S3pRpv5x5X4VKLU1XrKcqttXwuEWKuWrwH864T+1qz7d7D+dXPXpFv9puerTGf/p9KpPr/Cf7lr16dX+0738NNKb2b84fDOrbyJqbmL1fed0UQcEofll3oXcpn0bVMxUnq7jd6O9Y6n8bJbCWodXlYkSwUKoAOO+RxaTsNHl9gPhKvZa1hse9uSqHTTLxkuqtv3Gq4U2jIsEBZ8MpEw3m3qf4ejxEpo+f25Qq97Ek1DpJhYqVQQ+1Joi9Zz1dSivGerIn4Pxxwx2wu5SolcfoFUEmZ3mjcY9KUqyRNzvjUZNBW7c+V8Zk3hu4JeQoRkT3j/AKPF/bysR4o09ZVP0VlmV0k3ydOkRKaeqjG0XZTgT+HyLvAorEipl7pHXaTmQNod6F4hB5BvLWLv/5fBI64d2EzYrgL7y+Qf27oQDZPq4T+DXBjMy0DMhwnNjXqb5x+MwZSEnbD5qYxQVIE4iHuoiywNuXfL1XHKi6zVj2+cDQ/SnPq98d50WcN/EWk+kVsXScqG25shxrCRAyTIMPu6SuhXUZRamQW2NGzyWcKh2Q79imbSp36GKNPHVG8khNYmYumecpxl1H6SzN1RthXUPqtZQmVTgcS3KDqqlWmTgOD676xbvr5ohbNEhmOMym5IfiHt/i3/1X6b2REHoy24WGJT3BWlp2SabC/LkcvspDlhV8EV8EoTXYG6Km4cSYQw/1b09cuM3Vkj2o9YD5z+sjUwaRWe54dghSglPcSOq8uSzz3yE9XmLrnNjLxhqBtSyDHj763io
27vIahiPbvP098tKWxexVL8MpsCtndIaSeqS/XV1W2T0HtZAvjfNd4B/B2do/Qj5V0UW7J+0fWVueBfQBu0/aorEfqCd/3izmyEjZ5CRo9FOnEmXQVXYLxpPaDupGxILzkqG/QP7wXa96HEGsXbCpauMVb5nk79eq5Zrh9TYa3qeG9cTtVeJVs3E8hxkxq7XNfueMnnP8dkvBcfFmzupjY4u4z2kz2WfryL4Y4OLVRWxzWqYMphAwf2K691X5XjDIn+nFolTzWixDdXRnK+3CUm+PKfaRV7pjbrJps7Giz+pCjy7+34trWwqJWu2uMD+ZYt5Y9bZ2NepqpqsAhW4iD6MD1WGsIX+lrYQ3JoXNJ5IAk/EoXWcKZrnaX08Q20iZTKp16EqWiOFgf1wKO/stfjnOSqH9u8NUZ59jfzrzOoz42Gk6vJ3S42UJeyzkQvInqSQzl0mgiIu3kApQlM2fF9faHOAvJuEV1EfrdCrIT6nPeXpdPWmY+8u1enTOzaafKjxLPDNgfX/ovNFilbOGz0y0D0Z9dzIVRes9//F8bp18fpz/ovXh/hj5P9Z2mqvazX/JdwbH0XDpRs5XITdwhuUz2A2lYYageNa3NcqxOeyXtqoP61nqwu1yBoea9cwq3HjNQeQy4fRi/N8AyQV3XPFwVdQ18g9HJCLBKogWzUBCTWP1vvKef4pWBzJw4mJiXAiNPFEhCwdcsaoypqYSPzbnYsjYRj7N4/JTxL+hHnzisRp7rJ55jIfVh4195jI+zjmQouh+HJQDBV1x5F4C/v2n9K5Qkxb5OlSbgDZvCgy8snj63+Ur209ta7dS7UdnPVbiv0T1/NOThHXkZ+HPNAAdz26T2vXlAYcG/Lm7qbB+SBwbUTu5C6mcuwE+uQaBvlA
R8Vq/5WbAJHX7tt3+0x42N2QKzrry5mX7aAiEslx99q3RvbRGCqFtpdqV/T0/rL8aLx5d1zerTtXcO5zu67zsQ9EG2WvZINF2NQbz/uH3BRPZ+cUTzszmBkDAWFsmFgOdG6TNRXOSK2keJxaSOCrI+XNLxwmAWDkdsyjuyJyfx8skBJVXJPRsuU+9f8ELrJz8lqvVleX+ELwxKXuve83MmeKkJfI/+7l+9zFMvcZGgXf33KJnZsqOafrtGJcpAl35cutWUZW32+kwjR8v9Hq+43/U/cb8/lCJEaYTTZ6v0XXRXlzthwGrZy9hZo6Fy5jEWMxakpCl1GbP4Tl0pZpYgowXCrTHhqWZVZ1S65y2dtFxNrQ4e5jXJ+p23k9/+xYYE0My5rMQXmdlGlTfYf3/tZE7paxpSGL55cz27dSv5y3DXhIUS4itoFSe8i4Y3ay8plCiL5tDhVIPSOfvBPEUBxEpIOIMIiIwx4MIlo7CGweUZ/rAxpeK3vnxVtapEWKZ97NNd6zGeWtoXsAa98rItTpwZRsJ0FtWn6XH3RUuX45mGc9yz/JX8BFPS5PHvKiZcnviIqORgf9Q2iebbok3yBNeyKhVoYRgAxv14cwFmUPfLdRe6TkM0SOO2Qcxv19dkPRViu6pT9N6/0cb4BSG3gOVfVYKmMfDCuFAS89AxQc+p6MrBermZEyc8q5Yx4Uc3NbQiy7DHtqopk+4+t4Byv5gUCrIEWrIhvKGlTUYdiPdFgF4hvSvZwjSgo22qrbnODPiP+Ty9XmFChRt4UQUSl/okLVXGd7wFquRTEL3m1q2UdEkuUvosBpJLX7Wjnm8kX3y4cLW4uIWIb7FrTKC/3BXI2RW2HFLnUd0/4yY998W71v+ZEbHbneuP9WPc99Gh4O
+3XzOJLAD0IjJP2RxARBME5TDiX9qFjHtMvJ8opHGUVmxw0YDGSsPnIsd7Iy1RDwdfwzhAWl9wwPzY/CG+Vr1Hll+s2PjP9RrAUcEAWRR1mBI+FI7sVA5xDxx5EoHDWjefMFG6VVQBbtP6SbGpFchEAa3WG6XoKhjvJVEjx4Nv6Q6N+R6Ra0mC8cDxuxDTlHfvFFGLixxo9PrW5UmdfrniaqPkxifiQMyuPRc/6M+yL3frNq/tKh+Qv7A5VpdP70R2H9fEM/g2FgknocNfn7ZgUZ9GsqOs+U+X2bPAzaqSBaIqOWSM6jJTJiIImW6DRKKmu25lvlRK3m3S3yTr7LZCEh4t5oQsbMjKd+0BaKd0Q01qiYojWXlF/mdZrWJVq/j1SPO/02zXB45yJEKaX2YmUwkMU6YjzCqiFo1C1dczs0ubEvJvXOW++0uvMGcquNrSF2jtbLDzCa9FbzOgmhP1BqqE6dgHg2Q4yTderAfiX0Z5xkmDFCtPFLATht4ZFs6qOX6Fsb4mIlPB7dam4RC/5eo14FymR3PZn74JHW9f1KPKcwEPYTHXH2qUY6oWeUjeE9XrPkHnrc++i6jbHJANnQQ/bjzD3Hdjt6vjmF2PDQRP/NoA9i9YQsP/LyeXx5N0IuRzFrYsZsn0dDwOtvF7UANmt7WhYEa19dp6/19GQ6QPWj7viDWIHs6J8J5pehtFCf/x1gEuAgLQbeF1xOds8QHOqRciHebap4EU2SaOHSOl/59JgWY8mrlzCKZL/NQrHNrCq2v6iRC5xfa3hT987C7qhnTss3E6QDytTuQjWT0TyynHFb9FLMToi9/o2vNnYHbY7f/nZgdxT0OzHzrIAAtGu8vC+Yyf1zQKTesJUQ8NEjWvk9it5w0JMDdr7BM26X
Iyq8hBonB4bd3vP9lvPExEx19rp1okqmfBvQHkYOyUXSY+7vkLRYLgz3D8536ssSY6RpuLu15mTe9s2TG3DoKfDt9oXCeHSRRFwWE7CR1D913vOX4FXuX8TzheOu7oQ/YJcccA8P2EUB8C47Oj4hLHSVMavXD4jfty+woyZVgBJ0q3XVBsuCLNdxzFMPJu7rgdab1/I4MbiwlQu/m6Jna8lTWOD6Z9ODn20Z/KwsUxHKt/GHZf1DTX6/RCY1RyceOZBid9F1FKLbQhXJaVZP9Ui+1+rxF8d6BfMDXbXcgUgcLyIEemOZlwVwwEQLLbJQBxwTOVNbuVyGQpZiPXZfTAdeLK0UbxZzXEB+lvdVxlvu2I1i1lLMKdz2F71NGlwVbIX4gXEmfs/siT9609ZbUZcNcclR5J1idst4VYQu5Ux8CTMR8+VX8RJd7oSVF4XqPvs4EtoyMaHY1wgreKOatrd6j1wyQKWnOuJlxA1Uk7cvGv87KaTW/iLYwl/aGx8eNBqNV40dNEmzJx7+5MQtvIXbqvFbynHO6BTupsshZOfRJ6vkmJIkl9yFZ7joXnqwIBqHbJ6LqtIijGZbdLch6HSsj3TbtQH/e+Qj9YtryjH/Mgh+CrVC0HPwPf46mF/0sYjYpfPxijMJb1p2onvfEqm/SdZnGJyyA7FLfKxsXR62qg2v/uBPz8mbDR/8KazUQTsXLBzZt1kbf1sokjT2ZFhRg3X7yvChyG5DYpJ5MUHEPYZwZCocSgzJ2Dr9UMrt4HwtDbqrDKk4j5XpB97eG8s5N16Q/N3v/9X9v4Whdz/4W+W600+meBJoy1nzCLG/D/HK4RnAQRymmuO5CX69hBpKPPCz3/3EydvO/H3w/AK1Cx2oSbSnyVFbWWcJIs8LDxSJ
jnOrJ/1ZE5OK3aPi+HRNERZFVBRFXCTM+n8LgZasm3TTLuyLhz8t+hq1I4eW2dIYkefbI0vKm2n82RaVFW789B98/6sPPPAzc5iFEx8p/23l8Ox/k+fV9lsSdn6/IXEKhifr2mD/T388+9evzJ5uJEmmTbskZFRkxpmBcZS5Bx/DFtLRmaEUnjupmTt1Bke166O4Xurr8klFu4JtPrT9htcnt86WL7/FL5fM3Zk3N81y1uk5/Vvfemt4UCznftU/4nKZ39YyXa36ExBJxytlmjDs/Rednp4qd18hIClOEVHjuz95FCcJVk8yhiEnxiSfb7qqwXrTiX9kZ2Z++t9msVCyp5v4euyDZ9DMt0bB3vAK2bARAeDtpCqBrSW45/YXZ4PeBBITnMdqfW9cNAsIpadR2cky4dNIZIyXE7dU43uil9bqjncvg6oVW7n+lmqCgLKpiw76nqxCywP92WTn5zC19jgqxzHCCCP80NeMa1nIe6YEFH67bMyQ6+UrKqxzZoj/bd6PGUpAYStLPP7AT2K9DO9Vfq7OIz7xe6oJf++zJ379y885TsW7MpuJ7p3NoH3l1n9wSvXxreV6qmGSjDzyD8a1rUL71TZR5m2iNF9lC6nvWq8wWdr65/I5UJlF9jWxTsrlbI6KSu2Rmlg7ej2hf9iZa8Pe/M7fBmrCsVnMakPomz9Vf8gOALuHRfPyxWtkKQCVHWV3sNuIyNqu1VUHIfx7CeDZyS9mBmN22l7FGg1TspPQQPYs8i5XBj7PIJ+BdMIoYRpxC/iBuFUtlBnT4B8hoOlI/meXhxtXYt9fOIr+Qi0QYDcIiqQqS24qpt79iQiD29ZZ+CbCS9+UDWYDQLu69vawtzm8FTjmQZW7Z80rNYR9T47uCvTXyQPW7z2z
0QaZ7lcw24hXJ8O82oQJ31RuPqVV3zyxlRNXU/KFmqVoaMHi3SlneW1rScnsJhgQkcPtbxBpckpOAQaADcoi45F2T5TEW9WzxFXkiP+sVwFqcm+KaVX5wZQMYupUtWnW3Pl8vJ01t/Qu7BIq9q0XoBIMr/FtOfU8bSpqsiMBOoIawPrB0Zi04yR4wT5Uyp1Ol/HsCrysGDnlLm8vt9/uKAha1/42Oow5AfIKcJiBO2HR5laWm08enQJEK4qIfYEp4Y2TAd0W8+SgA5dzPt7hJIwS+mFCX8Xkz5Mvv9UpiyW5Pvrbts8PzZatZ8uzII+K8YBzzWmIOtbGnDYeqyIjkx3+gHxmlSoZpB6KRQn/55nYAVhyZR8CbI2oBQoWa2rtGWTRwRQZn38Yw0Io6gffoM2s41GCj3rkfIaAUrd7QZTe9gX/SawOBWwX+2LRliSYenGVLsjC/WhwQA6Vf5fV54Yx+1io6LVIibnRef2pFbWsbQr2HWGJwuZ3hD3WKeIfUTNiBZ2wPYQxE4KLY9zdvOnCUqiE95n6dAwQ+PddmmV/HOoFrF7lj0PtjWRljzvRuomSgz027M6Wr9gD00rvdo92U8mLRRfe5Pb0Aegy9LxHGflshK7cXF54CgstRrgcQoDzQA46fRWFMlGk3tw9e8HTOYOOkQ1v9o4QHyEkQxpL924WjCHMyt7jZZbBUKK1S2a6a56mAFxVReKeuTgSm24XJknitiGQlLj3iOWlJWFuZkFsEixypFb1gVfj+KCljWsRSdc/bxS5gk2BSrWjv+ppRTXmG9x2iMXAet7O8L1I4xHFVJ9WPI3vBLguyRo5u6JZcmJBiEk9Mb9crsO/BSJEACbZiD8tWZ/Vehx8gXurDDsux7cHlTb3RRR6fxek/JyA
y51Skgnt10L7oNyVvHiXpzUgP3gXK0hewsxn2SoJg+yVKP62vx4zwd+sptj+RVivplhXE6x9BEwaexdXrC7QOqoKTHG9SWAgYQbX458R/DM2e3cku0xH5AKdgFzqZYbVxmVYdsQ1RXzcnYhgRXSwKbaV78X36E3on1jZNifLjpqCZg+JPCfdNvtm4IJ07Ouyckz3l/XYRcQZA9S1shd3e8nsSm+z/H9KpmjzUTiwrNRRAP2uCP3ZiNH0sdnTEUm04v1iPU1pdW7BVm23spv79okWZNFDbnMLKAvcRtrcBuG9QLjFuymUTb3Quyn0bgpdK8XQ3RRK4zSjN1Tghgp2eGMg8n+Ul4/V7I4tNBV2h9ru2WU4SedRHrFGD5UBNpA9gJ1n/x9rbwNmV1meC693/ey19l5771kzmSST2ROy9nIoExLIADGEJCLvlJkJJPyIINj2uvQc9fr89iCnM6Zc/Y4hM0Kk+FOMqPWnKFGpoCY9tKWt4l8QVGrrEY6iWLSkipa29BQtttSi+Z77ft61954EbHu+r5bM2nuv9a73/31+7xvbyBHN5V3B3RXI/qP726MlvbsbZB1fOTZvaI9Rw0I0WEi3GJJG9ME2owbmSTqDjlZthnDyfeXKsXfDFLxHYCVquTKZiDpH/OLJMmy9lo+dHRyUPm4jHZE9HdulkOeYDBgtyIZzA1OZyZwcXkWzHM5+XAPxmQGhR4dCLzxyMNXkCX6raHhGZRMGS/5ZcPt7A4Mf2XN5vFYU518/iJwKbtQfwEaOPv62XLTQ9czmZCqK/rWL2f/d933mvs/0e4d2SPdIwy065tnbxIJ7fGS+Rfi5F4tELF0kR43T/xkDhriMyG6Z20MYcVgQIxemCo8a16qs1LRcnNojHD65uXVpl7gi
AnW5Bh3V1LRTKydLAjED1hczp8jtmNWkzzY1xcTATlmZ5UBXMLItxwXhJo2CKzvSzpQw2uThbdh9s+0YL4dJztu54ADoYEtwJGbL3+YAFvh03sBB4RgeY1HKgihvav5+yo4lfa6X6sk7ZL2yBtk1+dBsi+HzLPuIx+Me1eqf5dJW1huM7rLrVtwsjKbLeRW6joJB3nUiempak95qjrR80L02o3gSgeSesZ3ZlQqPrqEoabd3ex3WtGeCVAzPgf/U4eKNYCd2CIQ6yKFuyAE3ZCYCPUAD/KCcnOc6KWYNClXEXCcW3CnHRkzhEzDjOXpfPiMpBUdArEeB/alidr0he6G9wTghKtYiKTsVFdVYKuRh5ZKUwuA2tliYilTXJ3D1y/Xa+ypSVSBkTuDkptVTDtynTb5Siiri7Na4AIbplMkHgUSyHHJkMDsNikudpydG/3GjyLQgiJIuBfTuugtbIiI8TjfGGh63BsOQ4MGagsUnhFqhY0UOkSLuFCPUKfLKjEsATElPcqRgcHXRlB9ktg3J8SyzjrZkWuNI4JYPM5FcZBui6e3mj35H0UpSy7yUgXxEg5xS+BZF0s0OGvuzYwGu5Sy/HPuXVslZ86xRtPMmLmcV29oTyQAq5Iha9qRmMw1MxaGSmFoaYXoFtofQtyukB+QsfD34+/SYABOvNDUu49fYDXGe7NY41bSTw3YLM+xGvlLE4eOQxiM9FBQfIuU5J7/Ky1aXU83LV2fX2C8w2ES+lI0Jot1qx+liuhCItJcDrjcoPRAK4ALxXA3mFFErGulQUWkOyqXX9xQcGdu063mQNbOHZfJkNxuZXWyxSk2RThuCVvRNG067gHMn6M6dfAiwCpg10qVQJOr5yryezcqy+4kZZXZUxG29Lzuqgpjh
So8TwvHo1cliG5FWVUZirpcpmqB2TfwzlLK+eeKUTew3FVmXTe4iJK+Qw7aIeuRWPI9UfeGScoQZTTWEqmQZ0xNExObSXrz4evuYWZhn/+mt+FGdK9s8b5n5MnNJyCkXWzYJxDMwbOSR8kSEDmSt9/QQE01FoGhJiwKXYo97Pq/4VizqInrJlox73Vx5XnByUa+o223IVwNmqOyFB3/Ltw/fJlOmJULo3YGMbldChXR6gy/7lAxG3Z7Teyjnnelz3ak0AxF2T2b7dOVa3ymHQ5oGVO5gbodNqUq0nT32hFhBWRIkV7VnItYtID4ZEBdn6avWfbiSHTBFTMJRKt3SpweM4hxVuhaLQK8apifUez0yFACb1VkaPmWHYzSchZWfA3zGVgGT2Ami/BuXfBUQlg00627PpBgIhV/rV2d0ieiPs8pBWRIRqZ6kVNWBBuxrLv6Ef37DW1ZrxkChkcluRBSIKnf9khsEdrnSyEJUKRJFYS0HxPU661FWsyy54jrbExVuRk0Zw5jrJAf3sJMCTyqmuaq3H4EKxG06bENCABH2qw1nmPIV7OmSrjDG7y7RlgABQ8su9bFE+arDdo2HSKxf9l4TKjlt4F4U0izxR8yH1LN/JzTMkNG1VC8HkE7dyYPBGKA8v2N2aitGwMQrL6jAXf7CXdjli5obp9PnRAiNdzXCUSeJKNq+NGCPvRcaYcQJIW3gIAZatxk14GgXzMAkqHBPfFoR68pGUMoq+8qUkmTY9hwod3mie2A0xqnPoIqarWAfYpQAwoRxkt3PJP7u6gjtZrh8QpHqviS/KEze6SSz4Sf7RU/d+F7arvU3jlh08PowXRnbfCk/wawH4x0o3AtcOlqkut1koeY6lRadoVaaaWn3gtu/mAWm1gQa6Lb4
42lXwGpHy+SevKVyT+DkngByD6ZJbZs3QLYWlX/C/6T8ozO7r1NzD+Y3mk9gTGd+7M2IsFZAXk3DIVSzp6ZHwwNBXQ7YNaRglHGV6wk56GSCA3M0mW/JRdDKfdaBvDS+mtOQdNSrAxMYkTZf+Nu8Zo9e5Ji+Ik13uOSjMWUcR5RRQWDXJUNc1yWjaU8HjDMSb5FLJgh+NUwvlYftW6pt4zJTCQb1bXK5/+SDafYO47B+rwRNIGPhgciPi4N+dhoBXvBlmv3Q15yAixyAbT/QQeCyhFwAdTCjoV2aheyXmasmO10Dorvxu346DZT17yEfuYuM/lYzq8BZPi4bLrnRjnU07mW4k04o5hVKTYBrSeyPktBawfOzjxjMr3RrH6A88hh9B+O+yRwwl2jsOyA+FHfEs2uyt8tyeebtPnMzQA2+taPJFm826Vd8Iouc5p2kRmXN0ZUC3pDJSGgK93I0kdcyeagkrSJq5WOa54jE8GBCIa4StQ9OjDJH8zFW6nQzrgTbWjrTVg1PCdQffJNmb/ZaaC3IljrdFOTrcbCOkcqaNLKoJo3ZFVFg/gLTVrjwAPcTRJoCF4DoHSa1GvKvXWw6D0otSIlEu2nuZZ6ql+0G2Hr24i5YfOg4gexR7Vy83mSbtW2L/PAFef8VTFxxaHJcVLR0h3MO0ViZifwX+mH2p6ag/YYyd5i9x1feKQX8UP1elv8PkNC8STM66C4Z1nJF9jnojJiYgR8L3VDLI1en85jLhJRZHBBVQScaFqJM0sWLWzqemSKAlLMbqb6LLiclezUDQJEDIsvn8Uc4x7GQRBxI2eJsru31UwX9T8Plo0nDKy6WN9/6dZdo63JrNan2X41jQPKZ3y3zdWa72akJxWAhJV6ix6gkzwUNMreXmbkl
hdMJ+cAlyA1oQEcUjod5K7iDab/SK5fZj3+dYFZpX9Kyr4nDAaLfdTUzH9iknwQUdZcPrQtmLLv6JkTkTHRIFhTqqfSWkVn5N9asWZf+ihjbEVaXX8qqHU57qfePNmXE32Yc8upp3qZCNMMQxl3p4Zl5ndwItaHpe0xV9xFNUBnukaIdut8oKdrbTEmalX6OZFTy4quY+0mfS9QN4ZQ9oU1Y2mCPfUS6XM5B+4DISa2OJsK/soiZxlmEhMN0lMDZN4PyRxDsIHOU9hbiXTDnHETjmksSulfSzQOitE0O+nI4rxwCACXzG4mzn6v0wByfEUU/Uusl3gXeJa1LR+2cNNK7PyP6J9M/NC/p3LHf0JirENABm9FvVDjdyseelJA2Y7w/TzlQLFPY9cP05Zwdg/aA4hxmf6Vyr59929eEivUB66H5vywC3yUoxeBB3WfKxLPb/HmelFmavlD3BheFXKJNmBLvYOvVnezLyQmJsy9zebNnulKxigDpaly6u0s63wSyjgnNmJvB2gI5MOADuBAW5mW12JyZ1ZcOArT1IhBdaJKYOlIxFO7MbKgKTwkuH9T0EKSII3i0mxeudalv81bIcTeu8GddcAdaVW3Ul0MsuxikEj04mHXKUc5+wGn3ODwjf5Wks4QgCDTRTY+GECgB8y7ffpw8nA2FIKy7GFifSnjoyCtBzp7+D5dMdp50gy7fTWYINPeQYG03vV6k2rUIp576eXB2MKmAVQjoVbYa63cOwRHF8cHWmTPQqyFX772FQBQBIopx8Kgrfq06wRzGq0OKIhwWQKEa5N7oPdomovJ5c8AHS68POB6oKVrKjbWbBGg/tO4Sl+MIeAmf8FvmGuRLXD3nsmyJPkvgNGrrJjsaFJo65/ItmLF1LUVDMsMC
Rnt+j0ykOlcepReS/yCGLWCI+a8XZUY3UKOIGBPOOJyywOUhAAvfPutd1Oq7t6GHKEbu3AtckqF+fNa7hEmbuVIhhiymXOEpCp56OpDz3/EsB/bpAKmTHDF4c56mG0TlISmsI5W8RilWw+yvfU2xRmy8ojh3a1Tyn/y1FLlA7oIe5KefnULEljg9lXPbZrbuDthEtMOWingWLN/6IfuUnz5xWjCyGO4ze11scaDQ+cBB8OeLQb6emzsMzQNMv04ZjrC1014pfx6UqpuF9pqgNAMslomC6ik9WXkyGFoMTBa4GdwxLRWvcU3zNpiV8bvLpzCgB53LbA7Fo+bQ2P3nzVPELYa9U2O5ItwicAm2JIBzroZhSf5bYTXeBzxi9byqySl5eEQzlJ4/+VHx6GVi5HPNURM0/Sb/r2qieq0ZdrMaiRfzpDfbaGh9fPkw0wBnV8p6QX8dou44XKfFfUU9wZ8mDHOmvVp+txvbDZnl4IpGGT6zXHzpc+kqqabcEbg2Yt5PAgaptpGv6iaATxPEvnY1Yut91/cIdiEDxry0m5pLgVQrEKe14VJ+kqkbuJdgmoNSxED2cHiHqggVBYKqQIWogDTCnyMaE02Gsy1uKd7OwrTaWI5DuVwk2gNGXsI+mQHipznC5nDgk/aQwyx2Y2dPnS2HD3zoNTcweT8DCJ5mw9DyGhFRkIrSO2j+3bovsvZl3WfKurfaMftZelW609dHa2WXxdhVZFzdVA5T3ddqHE2OE6ohLSobFzqGlbRrUlk90xhAtOjVPRhgLOujT8nWs2ojwkW95wVty1ed5gVF1hw0QRCEcRxVkqSaeonxR3WCm5IxvIGczVVQzHDm+/vYGRVAZUmHMPaYoPzSG3HH/iYmdNIBNLJIAuwrdFI1r2yW
LaxoTb34t4qxvPWmfOy69pg9LR/OW0AFoG/F9XF7DKUTDkVe9h8r/IWASxmDTQOMkqtJk17PmxxibxbqhcljDAiizE7eyVMu1Z1GlumXWFZsa53D7ZbsEy04+a45vFcuGiiiVbSy2yvYdkV7l+dad6Ts6hA7PIzmsp1kdoC7kg1E58rH8rGp2pI0t7bvumLtHTI/5PL6KXNZSy7XTgVXtUQIAbC0COrOrmusTqGflN+k6PTQPvUjrstVZ8h8OCkfoytdNTtpU0v+d9JSsTY/ad91d5QlyVe/kq9tt5TkNJpzTNfK8qyP2skek5DjoWio6UH1FnSYDV4nCyi4es6FIOThHMHAfM49GoiYb0R/WflumIyUGSUqOYzyRs8KbQPM7X6K7KaDzHZNaqLh8KhM52OXwgUkfRA51Cj7jh8bxz3EbCX6OFxP9DVH2RDQ7rg+xmnVjW9sr2MUjVR5gNLlynyACx1n7UA/3la2q72uvjI9YdptEMEEP3D6DHIa1YG1gRlbb+nGQO0R+O5UnU/e5l3qJhp5Fvkk7l7T21c+VCn8Hu6JtOVSq1vQEXNBg+3dyG3v84sXNoIe/5OUSQCF0qcAjl4seSQ5MoIC9oBLS1oVLBVZGxXKIPaYpzk6Pu9QguBjA+47pPSQtvYl/FS5ViqygBt9d+Ox4Pg7L+On+rX2KO8sn+sWZAPNhe898dLj7+kWsfztQ9eKJGaf0gqEsvDalXLlIiWlyQ6lxX8gH2Lea51eysKfK+ol/K9HHkubZ++HvZMJsK7/RBoID7fXThkuLB/liCjzQpkLLa6Ew9iu8rGXtuTv2n1FC79le69kma3sa+Eohf9hPKRJcLQdtO4oqnMdUQ2tbATmxjaOhLE7uszB3WE39pGnDI42nE5pPe3t
aKRb4K+R+xUe/cxWZhEwjpc0lENqOq+DANW7GLHYqApOamBDFNjB2dRI7SBU0qPsFl9lwsjZb+J5VdMUv0q6eSVEisw2Z2g+LOtKX6SefEn35CvsKag94pS++kFjD33VyIO1mSJq5QmIGuJD0rUaRzNGCW0tHMxV6Z+OW8LUHmcOt08iiij3a5n4nze7WtMasrm33VKilCo/FfIoLFrn7STk0Vh+0l45MNZqaKeylejUQI/JwO2dCvYWY1Nf9l7OIRvDRp7KfpoC4kCqheqNgXBOzol5UkIZe4qsKJkQsnlIxfHfFa32SVID2WZfQlVLxlIGN1+rrUiwAMdYU2Txzob78hY3Z7nJ19/8vanWcq+rpQyr3MaC+Do+L+dGegcwVUiL0Eh1SLAra3iLVHtFCXOiOHzzDWcFTrLPm9I89RiXqXHkXKED+S9NZlbNuFXnZjrf7nPOmpt8p1hM+M+YLrcXsO5pc4OS/2KRki7hAMoncIuV85VKTFnZpvvSIUAWJFms6Oi2lGLMg8nQP69kLlcal4aa3MFbrpGb8jybZZ+8D0DhVhUGB1z1eUUypwHbPUyqSTzOF/Ctdkk9fs4cAfLAD98PbSnvZFsVuH1JKTXxYK6Go0/eZkgzpneUz8Iy9S48K18zxfK+x1krDhRrSqdKWp4JQJjQhZgq/nW1zeQJOgOaetpClMYGH+M89XX/r+Jr7GDtuNzrqzwJPLK0Vd1X3UUAZF/n4uiuaD0AAGVI8qtmvUR6ghwACd0oFV54XlcIkPOajEZO4m2W4kAoL6vTpMz9ked+nSBo2GPdWuy0644THSIW1CsccTFPutRKH3/hW5voI8fFxS2lN1aASKUgB35w4PkG0i0EjZiZpozRMqI9x6X1DJRKGJKVW/zNLn9H
q9oeUQ0rX9fLr2IM/2mI91/3fjm2iZ6xgR+79/xXhkJ88z7D8srY/o08ElHYZ0WGc+hOzxzzbui7fgmTAbyzfaZfWD/vv/ElLRhP1+crdddkDsKdsDysOyc4iL3JZ00VQeqxX3417Qfrzt9737tOPnzBh696NWt+0HTOn4xufvz0Yxs2nH//zNrffO2pd9+RfRtd/7hHEWCDFMaGpYErbt0rDv54uvf4pz/7rW8/tvfRF52/8bcfe83ltYV79PHa8zytlWHaKR9///vwf596sbt4+Wf0cdP/uKf4euvOf1vn3LWff80PT39V9+3XsTl/ePn5T5+x/Q2PPL35obLyc8/x+ne/+v/568Wfvdv2HpfhyV9x0J/qDpar/HM9zfq972O//Cql+3GPy/+Nn3fc42buuMrn656N2y1RNQJmwyyfPy2ZOs/G12EQ5ba8Jft4y47aLB/Bqbya3vfWpQqvvrIDebwr999hJxdKkbgM5LGr82QOvM4bldq2A8KhSS6BWONyZH3OFXFZYAHJz75wJ0E3ILMTGa7LP1CWBMR/irGTvbfpnsKE1Xg3zpuLGT0PqzGUoV0tfRhvoZyeq6dI3qX4Wn7pPyoc1ipgb9CeyhG7bSdhAqhERCSKnJDlk3TsGYrZ9x+pHu6hd0kbalyAwuZAvQb0YRmHdTKpwV9aISlTO/M0b33bL2FKZAtoBsaDlXo1UZvPYVW4opd+hmVqn4hVKn74+x61lcvl+qHveyC690sZnVwXE4iIquRr8mHdBONRefmwyJ9E45HGpG3SIEy0KyJRZ1Y9n6UR4LqdUA0vXCiyFtH3RJdBezNRZNtZ3kwJjYx5mGcteBggelzYOpyHh/L64b17pwZEjvDPo2qXWL+jmii1s2KUMZ27F0QhFYnm
pVwpqll4bSU4z1sq4EQQcJB2LJo8tOwK8l2VyagYVu2s6+JrMDBZKrGQNxeQuCaNSohti2NMpkKj8BlL2vBH7WSbAaEb89ilq2xWJkgNouPu7FOL032ikbPOwa+jLReQcR68bjDQAzpLsbw5JbgUGzqnGA5RoWIF6Hfpbla8odRVpzMODbEMQHf43K0mX90iZZVmWg2Qbg8LUxk6uV0x0kOZmaUDEcB0sasLX6i5db1QKafiwkc4qRnZJzY46TZYH4Psd4JWrZC/eQMY20GJ6gH9msx+QNYJPFpc1QbgPOQjvZp1S+u7RyaTElzaDUr2gXS+otJir/asBqqSAylgjralvNISFfFx7wKyRPqdiOBcj3vXyPOTnW2eT0Stx72r2RgbdNLCd6SZNd7D7Uzvql09x89uGAnQxeqtnlYtbIE485HsZbsXGFAVY9+t03KF5dH1NgMY3Z/ri40rg9XAh6C3u1u1Q0pDl3pXRWypi7BQodiCMBYnCaW6JkTJmWzHukegCoVz+bGKKjtTKVSe01iEOdO97PsxLUF9U/jraj3T4K0KldgDHzeMvrT+Hpt0DqvTkKl4SzBVBIRKJO+uI/394VnAGGcmI4FtRYz8oFGoQARnbeC4a6FBd0N1Dg2F4yO86B51O2oUyGQJTp6eawBZOiXfngWcyP4wX6gRUy++4Y4SVeRvA/XIvXg+LdE80l/1utyfcmQjj1xksn95Cgvst38k//qL9okPQjzfH840vFH72S+TaohRY2MAj/D22P1L+xMwdoFSQDrlyEcCmFfS9GSpGtAc5woPiaJmyv8VDasgg6M3oN69MRQ4xLBsuDQe/p4HThapLjhZvmMcIjeaXQSvt8G8Alp75XoJ5h1oMv0G3PAIFOOCbZyLJkB6f2qX
rt+fqMKDXXzBLr3x+v2/Oa9/Zin8Orz4gEhmVK2IYxSq2ZzP+3PLH5xRyHvdbF1wj1dWyaBKpr82KEiRfNMnjaks2kccYzOW+6D6PJ+g337ElkRzf2CmifA6zQ1TRfyS760vkIHJXwr9mrSJvyNz7QsVy+BVOZpa7WA5yF727qr9jr6e0RV8fahY39k9YHD4ELQgSLZLof69iVYGsGSJHHnsFTcw2xN1eMqoqq+If6d5V7j4nidlboMyOp3u8j6XCP4uyoZbFIL3ssuLQBMSQvjxDMAyTfaitA+MP93CsJ+NNCw4R5xBGr8M8gjJCeTjwc8HBHwdULjk7Gcm/XrVNN3bG0TtfFZ6AYmcDBR41qDfujiX8mXEBWof+WilDKQi67wj16Or2IZKpx5a9abnytWWfaxaEB6ypvRsofIPkNAeek8rr2V/hsC2MNsAwc3LPtKlSdLTy6Nyjhhl0vAM6zbyl+vyRrYTu8MzBgKZjTWQkIkQ3ISy9qDIAjVpxlFfO5lV+w51OxRSmcqz7T13lQOi2AGPaCV7e5QT1Zo5JN+Rfan7dEXmI3cItGkw+x0fQRGyMez/AuNZNwC7mpvDJ++jkQGJrswBGrWPbJet66g37zYH0DIf3p4irJE0QXw74exEEV+f0t8VMlAtZPzxBo0uPI/VYHWInJ+AI2cMuChMCsI7d2QXudw7BlLIG6qnmwLwFxS6Wz1s5FmNdAWuV/1qJuv963eZFJqTglSOBfVF8O34zQWh2L/8W3hg8k62DdWh76SCuqAN2Seq8DVnXf+1NNZVrIizi4oB1AOHSwz0pjNHFTPbgXMwnCwumUuMEs6IQn3gJyb7tE+U6IHsUaM0nyLW5wOw9TFhkhkn8HHHeUaLn8bDki+++0B5J57L9c4x
ee5nZpu3Uj6ioyi5j7sP4JNnWuh7pdNLdfm1HCZp6cfBly0Fo/uxayd5tN0kiCRlcNB3fK6A1A7OitI+uWuBpE2y2Jr6+F2BHZSei9LlzyvTjL+M/Vst8BUN0q/nCeztASEYweeDZajUItnt/ihhcbCgQp2+hU74PHXLzhM5HcsOcA4byprgd1l98vGoj71F1zyZxn2I+sxfRXDaqHJtZQygJG4/1iFPGqyM6NDU8N5sSuGQEW4b685QdzlLMhofqbYVmh5J4Fu8LI9kM/US/ePl5YsVdeUUBeP1iaYMs85bfeJ6GdnBKUA7wOBLHCZ90OW8p30wvHi58z/7eO14dz92C/zpiwCS/v6R8f192F7XB0nhT5kbc3MYgRB7p2p7UZuXtWDTKOM5R7jbeqBm9kel1H+LXBgav7Mw5q9x1JpEmP41HDhf9BUvmpto6GKAwpIumFwRI4qIFrpdN4QAgQiV6l5AThMwC1MxIcgZAinODkRxQVCeYZN+ISrastrZOP1j4xhaPAcaKXuhD65DYtbKWzQiBIexP68gyxPY7Cf8CTDZQsptUUI4dizu5GaeYcJzdunZQHMCPbuU0JCWX9gimtdSCOQxKSH7QMXFK3p2XAQ9UFI6C/64QxCcI82kWkm9LskkQrQ2d9HBlRB5s/+buXkpo7WeUMEIISSNLiUu+Suu0YigpzxGazBqliBGgEgbU6CIEQXPRy7ulxRSP/cUQypg7E+dOGRFSEvx96X12eeoTY9Z7pqkswuAlzWOxJygFwgK31pAucW4mK9AZZYCbSZS2dPKy9xz8KXvjEQ+0hgmDUE0GqG1LCzK8RNz8GY1BHjCTxAi3AsnCewfMfRYhmFe6ncnSWqVDU0fM33Q5xmibvOi4sKQCx9RzCqrfzSl
sZi3aufXFRPOdzH/LkaJTABdGHV5zYwmdSogk92MEJ7QfuBYsN1s1DjHCY1sHJGv/8iABy60su1iBOK20hgxg4kmiTIGua7o5AzUWVpiAH6qNfkE0xT87I8D0hbcqq5TvCfpPpHx/jKuE8QQ3RhrmBK08aCOIJCar1E5P/Zm5Lc7zcyCk+5YrMhsyO6IkGKUZncTutC95tgb5rHqGE0EntLQTQEsgGd8pbN+2FCzlzqc4TIjxk4YzbE0d16QOidKvfyY8WNGShJaXE03BYiTKfvTyAWrZ//kM/cldqBC1LjITiaLmaVM6IdE7tSruj6jUL6MU/Opr0ilH/RFlZJGfM3vA0dMz8VUv9fbKT9cI2LRvZqba+/z8P/3Yql/wdslGwH/DGibeFsL6bTpqYp//w3PIiEPUeL2TGXFuhpWIpNJDWVhZleMpm/UVAYXHW9UAlVwfQxsGXIPcAZmpmhyQViqJqFbhaFSntEvLl30TJerkPJu2KUtqpc/U85UEhDb5e95ktScDJRXUqvCW57SRxHHkPAMkf2yXW+Rh9J7fN8n5YYaTaYVGycouT5YErflvAiwSM2hUgQfVgokgihE2dcDoLXkOtD44l7DL4iLj1L0yMsVaUV+SSw9S4G6Oro/YeoHUP/dMjAM12VJ/jQNggr7+Eo9OUf0T+IoENzj8L0CksF371a1yOun4s6XMSKA4CEA2bpGn9PlOy4qE39BvDljaLcb537O8UYvXYeZcz+m4sZRLZ2VyfUQXaFkCroeBgikRbenB+OCKcGvyD7JdRBOl/xwYbbJ3UccdzJa6kKXHegbdBqCtUB3i6ksuwT9s9H1jAu/V7UsN5vgslvY7jXoHfHCnnotMlDdyiQadkQZojBYZVf8cJj+N10G78Z56dGQ
+t/BbEiZ2fTJzMbJzCBmpYMiLM/Dix3sPMTmfsIPx6u73xTcPloQFlamU33MUS9w2Xly17vc7LnfENadLV7qTZn3BsqtwtyZ15GB1upJV4TZWxCAx8ygqOyXKPtjWnoc4JN0zkrmnIoQ3iW5coGzGDTEUbocBHKKojXvSFvk/vnfgZ9g3bjT1bNbHR6UnbzaJguc161DMjQKjuN+VIk44H6ssS4V/KlxQ4iJhz4AuIgY8CMAaSbqPhL36rLhKjVyw7FfycDfZlxqfYQJlKyXV6RnYwLlcp2cjaRYMBXeIRNCpg2k9zxR2Q0rDCAfUtq/AaDAQ6il0jDAYRDiRc5ljLt/tc3jIVRHA4FcvexXOY/0U4hPoUK4ZtTCWHjhUDTcXTnuylVjT/q/lwrucb+wiFxZoXE5DvV9HIduU8uieuFxlDx3T6Lx/GH5qxtDNmYCAhbMCSggmXeT8mBa7lR+dnaqXOLR+mAEUf1qb1acE5fg7KX/2jVBTmqkLdHQbazidUQNiesDldPZmeG4pYS9njQiXHnovwqR0pA5ucceeruvKvOEKCk3v0hd5tvaTihHpobGDUWgBsYOYh96NMlO1Z6iCCan3ScQ3II5HdlHvuSc6tsoNmuogWPLYAVCHUcYNI98EUC324hnTxUAb3sExYMcnVwEkCL/NvTrXetrMu51mVwUwMtwkF3q1/ogL7KXKCeQyrOaaplnTPN2ow4IFKYC47dsyuzNzWUNz90vm/vfBwAn8RBYHFKCftRngcwnNC9Rdp0/8OWmjEgbRCM3r2/XA5eCE4moXjTgAajm9d9oM0nkPMBNbTKjivl6PkOaYvSrD55jVaqQdi7Lr3Ji7kKezmto+oCe38qCkYfESbjYsZhA6Cq4GneQNulPvolkH8JX
AJgj6WTvDEadLTWBhpddoQCymG+VvLqzYeyi4uRnL29AVY4BX1IhZyoyUaoigfwGIXcZDAGiwMgRAVYYVqDdVGY7ZZhoy9I13JBU6LwJ9WENAUFZOjP6doKtbaCZxnnjYmUMd6yCmjKEbQr9FLp+Cst+SrOzmBAQK5Ghn33Tx+nGSrNqGiNQTgL4pqhOh+n1yALsU5AAbZAv0A9xu8zeFrOJjph5+W8WEeAO1h1JePe/oz8bQmbg277IfaI1o8H/0gO70KWqEu5/pyPxxDnao/QcVeLRUJUuz47Zu29EKMr1xn7lUT0Hu+8BGoYHzHCN63OMm8iuWNLsCi6QYH0wodmrgBYCEJMjR0JYcnnfaFdlk3MMdHg469CyqSVz+bTmYpCabiq+yfG2mvSLVb8hy9LmBArX82WTSWxjVxmRBNxwuhlhOCHehEKGVO0x3VNIUCcf5Bu4cpDWDouBAQbFCDQQSixI8IUKb9uaC1Cx5ziEuGE2JKR6kOhVHVkmBeKr6Uhb3ePydBsGlmeg004nK9L1ALkcqZFQBucBDyej8ntWKFPQZChLbg83TYLN0D1VBZ8r4Zil+bLmLyGsdeoykGQpBtDZzdysnmOwD2fvTwAsdaHm96+mQUFnPfNAUR2HTWg9d/+yu91y+ieXQ4jmYAE0fPvTbzkCTjbcbVEyIRAIFOiRsId7LRuWuoYOMCeqXdd0QuAUghc2cHM7UB4DZHcg0guyd0Doq/Nx3yhNs+DemFcMfSzDiqZaKcYykH6xYzhqGhEopLKphpVixGrIAQpUoU82ko2OgVOBjffYpWPefJ6ADlze1dylcQ2iBfU/B7AGggbN5XXUBold8ALC3ZTdIcX5FzPIwnNQCxPX0Jd6EQS3hx7B9kjUt2xqaC/J3gZu
yF7LwAwb6y9ua8JoABn6L5EIHCOBrgk81CxvqhWv6ax4Ojr/pqMDzu04O0WNxHKiZw+BF0a+cUiDyrxWKQkJYegx3d1WJC+lIqo6GK+Sy1r9gawV5gQYeH7kWqLYAwmFDN6gBsQuLgF2VAgjGOM8Uka3sG9TDfpGNTpxc9WtNXiedFYspFDzXg98W6fiABdNB/ZdoMyEx2W2hssyW532BJeHy2nFrG04BoIRMpiHvYRWIp1kl9nf/Tbbnh5Pw0uK7GUZrVptx+vmtv90wOvS52V3V9L0c2mQLvr7/L1qdQJhgk8em77UHipFyC5GwHagMRQ+U5uOmXl1SpqOQsrfT25NRK5VKZuS7rUMpJiQc5ceD9H9zCXwe9n6nDXXArxt6WaG7qV5s6N8WmYjzVh8mVn2MnnTDrxJX7EjLZopOB4vorlrdQdiSS83CQCBmYzTuO6tVcdeVLuEwS04QcDjVbFenRJYPAOZANIjIBpFbCBuOleXdNLyXBMg/zQrnkiqYQS89UlPcdcxZhRUkj0LhyBehCCLDpUsWn/J9izIT3BwTpCaYAQ7bZfMNuyS2YYksz3EyXyGF+GfYCq7EX/9qZEb9+MinEpu3L9/+WsPT+U37ieU73opf2Bq6435wJSUeMPUhDwkl0vPxjdIAbxcembgBi1jYCq5yX0h1yM36X34fuImPi5XW2/av3+/ShTJ3OG0GLhCOmoAAmdUr2ooSvLv9nUj1U62MalRpxt19jVdBzKLbqN2kOXxhsDLHgykoyyRX5TiWm74cdRIgfOcFYO8qRh6VQM4ZkOvZuajQxPELII+F2xkJ1NuDMtppNSCMo1GSROYyg31C5S5ExAkMh34TkXHqJEJjpMV+JNjdKwlea2DHE1N+SsqIg1coNxHX/tc
lJ2KaOdaSo8MF+Vw0VCemtO8cJtXEMGViFhk0Imwc43Tg51QIQ7b2hkQB/N69gFixLMHABwDaRCqfUMuGjtb2UuKSiPlM/J5jgIYWk4kUTRC44WPuB14edOBt6KjYWArrl+w0NBUAm2viNJsZoxEZyeiJMgx+FGEsAPFzplTMbqsXai1q8HrqbXjKg4QVSxfzaEtdfsPZTdV0dcVLql4rgnXeaVsbDncOgUg2vd/PYpjC55GYLtjPshsmUvJyoI43aBBugy5h2BhiIyQwdpkhgl0+ws2oYSssTiCm3lwOHtTgM6sYoep24Ofd7UmZjr2NJeRLNvwKJJaVonGwHz7n3+Wd64moWud+GwItZsGI4Dj985TLhJ163HScrNLlCkBe5cMCn2E80psm1fmUEikxtkKjGLGBRZQ5NnsjKLZAdgf0nTGeXvCQgE9IG1DyTCa2aVnEOtydccFMNaZXM74m/FOdhaDEc5iMdhKfd1KPZJQXKZZxLDjGTj2d/VCkNP0D4Mg4NGCTPWs0FicIlwgXK8ikc9zfc0NpF0srI2OCXi+/0WgqsOf+KVwk+fxFXytWhew+hPmMBXVV8nPSV59NXA89OnA3YX5YXQ3GVCerEBuoGdtefl+WX5Itr/yPkwy3ML3YZJReo2cJq4aOe7F3yAvcxNoQfxAMsDzTLlIPV317JFQeyRacNH60KuQgBx16dYNlxYiHrEzMSVC9DssPH/U2R7nNKacZtSAP5lRtVV4c6VPRh8MmEMeXIj1SOvEXO61UrouEF2IfknXUqbLzlG0AwZPHXlcjqWQcAY/9P1wMdjXw8iABTDPPhRoAM02b8jG5TvVbq2W3rAcA6oSHmihkjxB1mT8pjy+TqSCYfrKEBWRB9jyYgQcV/sDjuWbyx1+
/Rywx92yS6ZcxCi5BFFAB8HxoimuyoM57DvcurXcCi3QdiXYrQMXybLdjBNRAogb6hyme2oYkQ/ch2X+Bg6tSFrwKbZPJkF6TqBhHPbA92Hi2poziCcvAs10cXb3uvpnh8revF7mf2C/DsUUGrbauE32RTNqvS6ex3jpoi1t/rJ+qS57CsTBMLK9DryoTkg1Go5vOlAq5Yytoscw9xG6ZPaqEUz044wfMplHXwpdjHPpBhuRUg5oGYmnTpYRVHvM1ubl7OYoB9l3gzR9qQm60C88V1XLUr5z/2IHJlG642/2uyq1PNIjWtuDXxBcJwJsmj5uaFIW+VzXyVb1REsFYfAbsXWuNdgYZeoWjtQXeUU5EAJSTV1l9kSs9naCImjsNp4SqWob0Gz4YZtXUWOofI3kf1ntLVAj+nNUAR1oavbtBMBFckIP0TjaJowN+WLUECK1rXUQPsLpX1eZe0THXLcA3LtDKRzntpvR9O+CknTdo3h0pJRMgsPAYuP00jR1tXORlDwP5Y93w1R84365qUxYFCnbx82wzEF3DGxzz4I9Bj2Sh74WC9AHVS4X8IbAvSFwD/l9D/nlQz41Ut4fOoCQEDA1uBd2rCPw6lKcYukLh0Epfi2lTnkkcq+ICqW05Svgl9VSCfrKp7EyWTet3bJCKq6QiiskZCF++aiPKi8tzgOEZ1kJabeE2JUQuxIiV3u/29pKVybUsrptCbuFJM58Lu/4+Rt/LqVIV8gebAdEgj+MjOpr7cA8XYoL5SNVyiiIL5l0S/Rxc+IKDUL3E5EL316hm+MUB4+2Qc5/L+rHVan04aqk6YSDZBkuveKizMHua4fcoe7ZoewPRb37B98kfM9mJW3E0Y4VpuZWmd5yrvz+Paq9Bm6Cu5lczlj3mAw/
JnsR6nRnFoPObC7CpH9JUMHGmpEfN3ngDIVdV9bfAugiscskc7ZyjQv6gNT9mXtK5ChdOA4fXdoPuHo4ChHTwYYAMSm0e+0bOBStTjvS+lUI+FLQuMvYEbMHNL9AXQZ31KLi79Bq5ds33xMSaQg6f+B0fiDpw/qSXIA94sIFHKTltgU3AlX53YPYT0T83Q1r5M33hKlo4zhCOX4hVOwZrxsEIh1WZimOZQ9HLl8x2+D29PKinp1R+vb/mm66bFOa/qpv9il4EPJ2zSEIUL0s3SD7WsgI+Qbj+o1z0rk4IzpkMsdg6fI1CcSgAd7pfTjIfedjqIw7lPmgZzsccOSyhOec1omKo8O7bIF2KQ/UgpCiCeuc6EODzo14HiEri0ihz+FyI2rUoKfflZ4IBNZkjwYaWirfiZweKUZ+2HHmpeyvfLdIguynSRGpWe+oyd7ha7zSUZNX1gcJKHRlAy1iJqSBFyDZO2Wuy+PFcxFa4cB98uAadszttCLIaX6nOddBjoleRPn2d5AxmG6Xv7D+KcvjO/y+u2GPpfU8Sq/oktcTCsaWIp8yPjRK67ZnY4TkSQt20uk8Wt6GLQ3eXmuyd1ZT2rLl7H9PtUtAz4BWFEHHImQJLFoHBQMdAsTLaS+wlSHE0HW9cnNWGIB63cXiZAdNm+AZi2XQZo5T/T/1NBTfGU0snsbzsw76KiH8J4b0oBElPMEJrwNbUXrTwEXVMPEBWPeYjrRmK6y8wx2uKgamdNcHAtm4DQg2ImYJtBHZWqaMIiA6V0jntksZdbmaWlOoVOBYFSXvgga9lHUXERsSypnx1GVDK2xoudWzoZprjEhUwr5Stkv6qoUYeCVxDWbKpF+CKHbfT27JitNty3KRB5s4cFLFWGCMlMFPkf0rcCbL
7SKPoA4IzrXfJQ15Fey1wFlQo5E0hsRsbEu0rC3Rc7ZFmgEE4BRDZuS498pgPeTBOBxmTespPwEvnDU30xzdhQbjpOtA0w9p5yLEtYd8Fui7cGmYoGcdM30BntyBEWGuLJYeqXhDoKIp2tE0S8YEaOInbDFNpQPFAFRnWpqPpFMQgBNG6cDwu/s6r16CcMPqrhYVAyClgNoyYryCbnpyFqccIEqIXtlQ+kD6UK5fsZB78yV/gKeh2xHERakw5Ef2fqwTV2aiLNWce2jJBtrRVRRp2oZpaO5N9tWqeq4qojA9EWqUXsRIVphjRIwYm4fRIaGzPY/2LDD1BQs9Kk+hSLMoCn1WHaO9hxlxca0y4TzXc/JiBtFiM5vrEHl4msHVTIL0jp/bBshKlTILIa+k/9RExJMhvjDSr/3nA+H5z/1PxeDIHv0QbS/NdSOrx1asWrXSGxxumFparce0rybNgWxorDW6psWwl0Kxy7B3d05gtZR2f5Kgi776mBRg6lyNhwRxq7TMV4JqpYadBvnuzMJ0X+I4fH72U2Upcv0jeihFw1c413NnGM1mn6SDdx0uV+HqJFytxtVa2sVxhVA++/e8sYXLf+ClYmwYe+psYyXLRKDRShvgGA5c8qc9FR7dkrN804wjaXdZ9l0I0xLNtFfngJX7R75oBJdbyFeq4cvGvgi17x8BY3eANZykmsZudfUz9oW4WoOrv+2VdQ6uVqX9T7/IZVLJr9u69/0dH1mNy7NxtdK1+EWEh7L3GPele03587MKH2Wf4OPD+P2p3uUaXA3h6m/45SAu/4mXWeoc1K7DNFbdz5Wmmn2kRNl5RCzevv6L7CkKdPTPXq/7dvQu7+n2Kqu4bc7+Bv2+9mY2opnaW3XB3apon2r5nsThxQfy
BdGP3Se/O1thYarJiC+bjP2/crt6jDBpxv6poe7fDwjEiEi7g8fETIOyurY9UptI6Uq7x6S9tnwA5cDZqYso6C4iMNFegrVf694Guawkc1dz/rTjPQ669fwS6Uu6QWfyy8QsE02xoPRRzfPTEmg1juz6WeIj9dPs6kCsn1VLGhrJ/NdtOAAdmbzynPMbDbrtX673aAeFkCHciPnliLntxQaXNEK3/P3CRZV4ivQklezedQHzv/ub2AjLGaEwwLdWy6JPQW2M/V2jlMDBc3TtslEFftmidNApPOxpP3URhlrpvt6Wk1HKf46dyZuVtnfKGnzaoM84tT7PS7cB2r7J6xLHdNFF6XO0f1lrve4CAIE7d4X/7Wk+igI9OFjxwOGzY0VcVE5X/j19thHZ9xsSH9+KWqnw4uax/Av5xivxtOio4FwVOYJdqCZthYHloR9oCnP/IzJkbimmKDAkKDU2+DKUDKa7Be6kP/A0KsGnk9e4Jy9S2i5l0vY9X511+hNhBqTqujG8v1x9fue49bqs6ez8E1dq74H+XibkTTlT+5Z1aY/103eEfrjPLD7nwWmadfU9xnGSeKaaqrccqIVvTGBYVOe5mujlM2bLpKde9ZC/54HLSoW4QOOcR4hn9ytsAfBhdm/y23p+QMM+4d4YOrRzbbonJpbf48HP6fX8nF7Xz+mpn/PE2siLzvAiLKQzvBDn/RkeIvzlj0+iurIdeQS3aEV9ourM1BqpVcYVfIan5eFeFMjb5cK4Lzx8Uehb+A6WhAJ4WwUfRf4JtVE2EVUvyYMpxRg5FgM3vyWvX1o6gg/8cxli3yszrWX93es1+FDdd5p3gu/oj9qiKLKyOVizRxRYH7E3MMLXPUbokS8inXQJAyMXOvx2L/upX8Zm5wqJ
RbvzaQintl5a1WD+O2rpK2Cc8suUUj2xQg3Kc7nF4SwoDxolKo7OVrWHYIgCl7qGmHMlIMoDWEH48Fx6mZRvnzmiubYAxybmnKweT6HHUY+LiIflvRjT5iKGHjbh5XrbF0M7iU0CUOZSRK554On3qn2hkZGK3MF56n4NoYgEsvn7vQVCWRoORQo2vjOlS79mvxd04aOy7keUQwzSwD0KxhCl4FCdlWmfhAIKA6cxw/UxgMuMSUn53vaAnEwafM3v+eWUuXGqhoS5qu7kMTfk7BSGhSkrmk96CCAS+sz/hIgd6BZLOwqr4a485SIBDQXJLekQDTtlNbIfVUuxhg18zuIdRpOvUfryEj1k5DXHl+oXrumI2ZbipMLpsrdUAafbiDRip+y5SHvOOSLYc0RkNayNw3bOCn99MMJA05fojcPZncEypGdT3nBZA9QYd0Kn6x/H/kFc4Byoh+nygQ6At/H6doM3arGl7Cq94gx1BWZ3712eVrQCG5jvWnaal+Ok793E1g7LQrPehRpypA+xDRUNs0EJbapfj3iddtMuMrAsUMGqTEvGXTKhsIiRNTrCNN2ixsOJOdUxHPCbfU+mUNww9G1Lp6fyX4W+K9rU5Nsa3bchRy9bbNf16Rp0w/pckRBCtIYb6p080XyMgIb4WCcHY+X5ydMZIFNhzlIjxVSIsjuCUb6auOoxUDEbsEgAFa8dpH2pB9rAvKoBbhVEzMdl+EGCrA0G5o+xJ9vgQaGzqZIPnB1kuizQc0Wd4D7VXUWtpVUDTRGuE8LbJZ1D2Y/KWPtpem+ROwXMDJ/NkurLZI7n5BnXDDetpSUajIbXRo4rd8zB+DDg/hT4B5iI5Wos7eawjuUpMICl92mGOHEgfA4PAg/C1MU76nMasn12MKIT
1TCoIWU0wzjMqo3Xp9u7oAH+eAl7Ddu5DCevOwqJQWe0LJ4EPONEGR/30h/EfmUxcv5ZmHUrzue/UZPcvaKKyHfGZ3sIZBnXJuaupbQLVimOkx4Jg0kSKjikEh09NSRkv6FwjrkDUGQHIXQB19U87eA9mrdcK8tjZEOtLJNYzHGvzLFumWNqwalgFo71yhsH1zOsRYeIri0dWHPYM3GezOhK2wgUR02EVcO0/vHymOhJ9C1UlDZKxIND2XwOY9lGvH+iQ0t19lEkScOmXDSm/OuKJgtBvmql+5NXZPipjoLlppfm8vGlC8Q0beYDe9sNLul63riMGT71vHklgGMaVyy0lPd+Y4dWZLlbtqjWlL83++eqFo2CpfakLsKDVxCCoO/ZCX8c/elfgLl+XLXKSnHflDsn3J3eczWvbJx60ctluZEhJuC6uNXn1TiuWBjNTlxiyBKJ3QcKBFL5MjxQo8HzqpslOpCGk0MOCk6LWGUIPBL3TSzjJkF3Po3hEabpq0EvuZCpWa52y+tkXFD/cdWIn7MaMapR12iaXgPHXWHmFxU21l/YWFnYeOrmbW9JdAs/aso6H0XqHmqt+BgV8kZ51m2Oml42o04nz3mPNe2GXmFL1wPDA9b1YjjhVzolzctEOPJkkCep65igA3gE7reu3O135W6fcvcWuvsCW+/Y0KW5yakxWPVKn8T19MwbJdolzOKMw19WoGijEt2FyuCTRxcz64nu/4LkN14JS4Nv1BUzCNPxTse9CnsqxQRqQjx+qAkNAGtRlaKba/5KjT0pza0adV/XDGn7pGf/gYaXfzStdlMdWuA2qwMkd3dL9gxyDpHpOLDFfHuQ4TrtIcYhtUELH863V6DJ8+1hhnwQtj+Zn26vCs5z8ORG6UNxUiOE
W0N8mQtwmgchMcgeVce1XH2kVvg8HHvpeAk4HUWRzj4e0J/JtEM1+qJbJjj70CM7ALewWa/PK2KAzDUU4DQfXlAg6gaDunaCyCyPds4DNV5OO3nvS2g6L4XHnHFeAxrvkijIksMvnXBC7w7Yw+A08xkILQV4fcYjjXSdzQcXVOTc2rP8andDcIO4hx93b/F3aJAuPgCTYgf4hNwXO7f4W7u/7sy9Q9nBGjEcFIt0K2+1jzN7n7ZTx7YaagbvjPM0dXs9u602urx7gxw0jx8PppTJQD0+iWvvpQpzAs2qoh0vB+hV7RH6sCsA5OEW+S/hqDXdd5LqLiQMR2+0URhh2+T5fOQyTnefBLjy8HEMiczehOAx3DmcfZBzQiXWqFN4zs+pCBmextYbxB/tQFiApnm4zmG/aBBooD1D3FyZBgl3mLL6H6hpuP2Q7ixJUUVupOIOHvL36ZhNd1nL89X5yJUizcif6zRLxbsQH14+L60ayVdflxZrsi8bCgMgxmt1Du0F+MfylsgCXskzpEJ5U0Ww0lLkmAuoi/miimEzj/M1GbRB6yv+Y2kt0X1zDJuynBd5TQ4XFY/HilpevYRnIIWIosYzVKSiWocv1FcQVz9VOJC4g5eQ3EGRdvCVCgGoQInkjmOXt5XVObEqnF2pK1R3Z3cPugiZUqsJfKkuY7aNnwhpV3W6DlnIoJVUVfBmrqnmzPaXCZre9mqdzCEns+aev9XH65wXx0+V0NAe8ZQdxdAKAgG5gqMy+1gtvdWYyEUZGVvMqCURTArezALsio969N3a71KelI+Ay4K7zFI19NVkVUTqIiHdnlsQEWLNg1nd5TvKtwTDmO588k1YtiZt+/1ILPhRo+PS39DUsxwMZeYcUal8htWdg8i03N+APxuC
kYPnBAmlW9LTjAA8A7+9jz++79VF1AJ4PQMfNpATSvZCfIX+kC8+dJAFePxwTuCl7zQlIVNugF7IkwkEWUZTZmRhHwin1SXughq6rFDvK2GxRqbJEgALS/YKlxjv0i0y/J2AOw1+almjavrT09o9smHZPTK0H9PANwW0kT97lXouN9kr3NMHTC8SkJSIiinB5ZcMRp7eXIbVnd/3fE7q0PLzu0ucirt8hJOc5o0U4dwW+aT0aTq+iwiR/hMGtGw3d/ta7QdkN77JT29O/eaicckizXEeCEDhQpyJHJ7M/hcFIkOCFTZKGBPkbMUOjFwrpcapaFJPNTeQoIEUNcBktGFaNAhyWcuHlSU+AZbBRyttZC3C/Yo4bmS9Sm1v0DTWdJORQxUpcgSYTZFJ/eeeEqH8zOwidBIWPanT66S2J/WImmhssIc2nMFuGCGjQK/SP1vzcGoNaKLCqd//3Aff9XcPP/gn3/DADxWqwMXA0WE9moM8E1EDLJgZDBs1ZW9tpwoVu5Wi3FZkBYHLmAIWbbF8liLAVjJgbqXFR47cFfSDB4ozk2S7SUqC/mX+aVMO+h/6qEOD0SVNyLnrcU8TsvNk9+vJjkIxita/WUN0SGzdUNiAogYFg72PrHjpG3R7Q953R8nfyn6S239tusvMK7eB97aBJLHs1u6NPPBSgk+AliYnjTX08IDeqBWMEMluiazLZRsA6Vyg6GSbu/1fVaL4quN8w4wI7GIZ5+JmBiD8pd6BiJND6EDF8naImAMXar5kUqbXyTSSOVQkDh1+M3kTwKMgj6+E0c8jH3GDvZfRYsZI4Ib91EPoQ2C14eSt5lWo3YlMQJiU85WE6MJZK9Ifg1PzGjzwUrMBDbCQJzaZkyCG7lnYbk6SKYjp+RX6IqpQ
tceYKSxqrqh7O8nHLi2+Sh6o7eHI5Be05rUcURe0HKcQJaT0cvHnDrMN4pndN4+JRssGKLGl5KFW2725XBg/x9bDiVDR7IFyVIGJG+wpqXsHCReHfExmn90SQXkrM+zIBFKHl6tvQVWZZrHdbLSLOTnsd7YoSbqZE4iqznf43XdgQDochGW975W9L9NXZ416gOQNISECR8oORFRmiAszj67U3hjT+0bQL7zKZV8LHRQLaNvkia2II8euPQS5GWb2cF6L/DdXVJVhXeGGYKJY5VIbnnrxaxDDpR9f89Xv2tfI8Kx6Ns6O8HhY9dmpzTfdYWtX2ye/5s2l9243w3j/+mBSbthuVulITthjr5jX0arvARDKgmLxVLN3Ioenqq1x0zXPTulrKidLU9M/AiJcsY4+UgomdwO5LaYwquZ2SKyHs0uIwzLKW8o1xwNkcx6oLIJrcMvZHZ1ZF1+4iXL6djOpCB6bEd/4OxXTRMz/GAaumzl8mrdGD66whGWMOZ00hAEJik5ubmP0GHR5usGa3Tfbbqh0N0IMjo6TOyglEZkYFuE8nVV+hRHE9Mi24wzVBOnhP2n2zqihhIVrrH+J+1mpjZVGXU40qH1LDurkNG9Uuqa2yxn9EXh5i9GAxahH/A2+blEDuVAMNdtwltm1ZXtgRxujpUxbhezoaJPJZxrL+eac5sDb9eRzeaJyL1JFy9TQUdazB8wzrxEMACxztM2Jq/4IDCisOZOUqcMSz1OOZSWm851OWS+aCucFD4BsyoHdgvDewDq0s5oN9xAFNG/KOztMLh9RvKRhmCxr+tWYrvUwVRbcI9lNMWECD/6WT2TP7/lE/SEhpZeSuk9pDhvEuvL1hHTPBeSY5yMif0oRGhplHBGGZrNkp0PB0v5gC693
TE46YEUZYVuOFlG0IGjwg/Qstl5vRrkHK4qEF7vAWELMqLkmLCrqO19T0K81eknpEVObhV+C+jGFCwDWcJkraAlPPPzvzOMtLgoh52eTzAAhUkEikm/2g7i0qTThxrvFMIgunE7fFnbDPquagzuhDOgKFIWjOlGrLLHaQqWgrNH2RTARh+2Z14DsySjBktwT3yZuH0DmkCa40D89DpTKLlp7O1WYnLAvjI9W4wpnfWWTOROhDpXTvC0YQxiw5I/UwThI9ThPqX5Jz4Q0iYWKWYHVzhozoX1PMUA7WcdlOLnKF2H2SV82BcyoektaoZhdDJOkuw1HB+4N9pR4BM0O7DlhXpe7PSZJycQa6FC4YQv7hglj+3umt3VA4K3S30Vs0ZKl96M/kK9x5DgEow0Idaxs8s4Gk6iP7Qdd2K0SHQGRW95NVq7jjq9+KwAs1A0G/w2XtooAc5J+00j9ABGYB11oMbMBH4Kj9nYznd6ZmAbmxoOGYL0ybteb2fZK7EihQ/xLkNg4qyGHtel85YIcvUsE/SMD8Wle1S0RWfLZUlwGp5d4xKXW+L2amzH7je4zH3FkRgCHMkVTZsesg81SoV+Z/B73OrAy2L+gMlqDciMNs1v5SQS1JsDwPGAOLQEy2OCwE/Fwi7xG/kYQVyI9HmoI/D9Pf5zEgSiP/S++fmLa8RJ/OUambw3o49m5LLpYgVmrcNqcLgMwPgRwzK4A6ts0e2lY5E3ALzZKoiDn6ygyezdxDDN7MzjaceQCvgPfwiVt7zldKrEeI1UlYVN0uikuhptZale/usgIyCTlgnBc92kIc3YHp2H2+uxKaVddMV1TJQfPU7ndhsBwwLN51ukCPDXyxibEwBElCtIO7etuBqNcdsnZ/YXSEAik1v7iq1p8
pqVCDHWlovyqTOYFFj+A4gecmQ+9DBhni6QqO47Rk+59paobKaf1K9UjtZGEPfArNYFM/GsYuCWeEjVM67r8YaYpZiYkBIzxTdDSq9u8Dxu+QQ7tf8YkG+z1jCqNk/ASQfj/pNG/R/DA16S88ou73Kx5AD/cKz/cjYu7ZLNuSKn/ZTSvbTL3G1Jknq5P2Qf1Lv0dPamv6lifBB5N9nMxsMV/NYYZ8NH4T7ZEES4wuRoc+brKRg25W6GXixXy7UCnGM5+N8xXZNfYLyKCOx+y3/Ly4WzjaHf8sOKH7F+LpguDNB6pZhOjQOxnH/+avr8OBMQhWbjuO9nYJkYx21OZ6bQz3OTycz6sx2XuBAxpIEgi0v9FSnZ1rEOPj8rEUyTPm7PM5imzFzipPAM1Phu7yCazOfd2acK8AkW7TdsloQVEWcQmLVoSdqv7sQktzrjzHhiNDj3zmtShwOVexyFA+kfIQX+vt7vFi/u8i1ua40PcY/r43QNKBSEfuAtluyFypgcDU10sMfFFYi5h96gojCFlwCDbfJLOQd3kNVM6ZCostQGNfgva8XGoWhBJZCT+LKY04aBBkXFEzq4q04p0A6xA4TXsLg8AcXlBkOW8MktGSvKZy1T5+G3G/sFtiJh5I7CLawwiB9bfDC2c2LfrWoye68xhKipuU83y2G3OTLaqLqg9sWLfYzSEVYSRhFG8QCG3ZrZotETkFvV8Qbl1aoo1+OaNspev13RzqeI2r4od3pXm8YSoL4AkDCcEVWXu992XpopA6bk4cAplDvmOx6oDkIJnK2ql6emAUPrHWxm0hTRQx5bgX0SEQH+Pvel+EiREuClNv48BVfNQnP2yqgwMqocvfRYMJPJvFSZaZdgp6lii/LgD2kStTDtLsluIpSuH
wi2h3WrPsdsQajyDkKtt+BfGIGSsI0KxxaAtQtpV7GZ5diP8tF0uiLPnmqHxSVtSsSB5i2Qt1mlw3Yw9H584FGe5T+V9NaxZEWeubjcdHGhlORJoBcCNDSKB5k3IhVpGDXuYvBgV9VBpV+Y/e7r3gCXRLgIFsiLNqtPUMkFr6jY6u7GZIgSCO0QF7q+/J9Y+gIbwpdYpYJ3Mc9bJ1zrRy9BfHGUBmnE+4tt92RKfvhrz/UL1QL9WKuyw25cUvL0i3bCFEgSEwGp2XrpC1RXZt9U0jWqu5pRhpJo9U3Og8HX6276JFru5aLrMExVXdhQlGrSbCyHmAsNCRQGV2UPlZ4IenXpHvnmTz7DiL3vqiYhFNZHxiR13a3YVxzRW6VkkaZHkD4tiXvi76XnztxvnjgLCMAGGnTcPrwiz/0uKbsjfjaNyMUg4Q4xawA23KylNarizUdkfocyAopzM1UyrZRgt4yABaXPjRpGawaMGydVwOpcY/r18LVrD8kjZ54k1QPRsw4Bou1dE1AVpIPY6+ZDitWFfnD5Upblm5Pk+OOlyX9PpxnIVdIh+dQzWo1BX/X8QQvdI8AshdI8EJYQuvv8LY+LFvl3YIbmpi8TDhuUTqTM4T0PV+ELuFRqUBgmupnj/Z7cJhXWlinecJzHU+JB2Xou5oMaxnzoSHk8z6ULCNP/jsWN75x2guhwg2ZUK2o6NsoO3wJ2UbPOyVOmkIh5Uos9kZ/T2v/RlTPDlJuar60mxVmGCiR3WqgzrlxwWBOFeN48+/3oiclSa3m80tfCoxzBHPV3GCZ0voxWp0Zl/RIAUabuUtY1SDkO81t6UT5SnI6g3QCioYB76JPXOFrjA+s5SObB8EnRopBVuChcg1EV8C2y5i2UkWJD9rlGaAM1p
1PhDEelS8l9gHv/M6LJWMPO8a6tQ+hEFaoVgUQEdAxTA2NbnkK+LUQAFTEgY0btEDZ+14YK8Ic2+HCnFUtIlG/rMapANKTWcP4c5fpT5CJ59z7cwS9bXnwOI/I+JOK5phl+J2r6mWY4oJDmgH5aO0DxCe6dMtICbB7J1K/DLZX8W8Rw9atTaBEXtS6TSMNkZDjg7/WVCJNBbjOTAyyFr4OIPZIZm7/IJ3R3CnqEqaV0TxQLuEY9GCmD/X5gPPjWZbS8qTleDJAjgcNroziW66hlMMLsrJJptBXtjXaPrsK8Tg7Si6m0F5zf4QwLrzSJ7vJJ+c8TUONVgEC9HqaH8KXca/Xu76VcOqGZq482MYoP+hXHAtZ8I1QivkGHOLVmXXaeTfcJnHE0DQYEN9AIfEWU0aDcJVZE34ZADnQ2kX2pPblI6IwaYtjA3DyGowydsPbcDjRv5hvtWhIW/MHrjXah/SsG/buvUBOq2scX/jGvXEf7dLroCuD+lNdu8B/HVYbn3EUaOIMu5WLHF/47GkRwypDZ8QE+0r0cE5NA85rcwfSskORrNUa76jK+YIZ2HX/ruPPutJ/CeAwZ+hSBVrtcxUMhQZPWz1zk1/FmiTwMjzifjC1j2UlG5UbjvAp9T+7ObjY0zxvDixa5z63mqK+Qnz8gHroPSmkThca7pG4/8I/c8owsFdkf7dfeBIRjSve2me4rBBqLkXFsMgK0GTrvD2qjsUNiIyimxqxH0jXBDFJ4mbtk3zSoN0ATg2T/bKu1fYvtly+/e9VYGmTNImvf+utx651q59SnP3crgdQSKfzxUkCU5LAYQWQh1H90xUAYuimIGawuVW6jNottpn7xSpLH/eT0GQPapbBuaE2jt8fKBfICI+Z1tXpz2GkVGsSH7
lQc8+90HaBqcKargvW9yDLJXwYgIEPu82pIyfOVVe5Van0NndpLtpdzrQtmsCnqHPJsswAhcJ8IYT7ot/q2YcCHMhwfhZ9shlb0VrvPsDcragcX2nhKOOlS1v+MseYuz0K9c5AwHVUo+XM++H+si9lO16mHepVRyB5kqzMBkde8NzqjzKin13GFsrD+mcjsMyXAyz0Cw2c7Sfi/hQDbZHgQpoYzokOzeQ5vMmRGC5NLOvXmWD+IRacntMu5fidspxZqGo3cgecztpiAncR13Q4YaJH3m7YaE3Zl07KD6K1Kk5G4B9Bo2O/kMC93TwO5MqJTktYWF7d7ZOT2XbqPg3jCSa+sB6Bg7ygSYc73svmBUfosZzddkOvLu/j0+xb46QQBdG+ySZqrJM92EgnapE9PL/lydL3nJSXQfAIjV2DAhHZLg/OONH/OL5jIKjWcRVcd5rw327OdPwkK0gEeDOD4xvbwW+M7ZV+3PQazhlf3wL49JPyzl6AC7r50p3GgTZuNMIxllFub8XjGCmnkGQ9ZwB/6OAYB5NaNuWTREnc0b0xy31GxOO7y7YWkS7+mvTZ5BiHEN1VbqzGnCJZtllOOb1FezvKnjmeTNDgmdc1fFhIDRDC5OygMCtexkn/QRG5vQTpy0MNe410CATbIvAkOzmaIH69pFOU3OHXpq8XkMYUGiPmOeDNIQAasr9E2N+my6uezGAc5dGkrU9ocZfQltf6kO/ZBoO7eHofu8mZApm52rvuyPIWZUOAcRx6lXrSFcVruwnb0qDuFvtWSQLEk5+82BfeN/zI1/t1z0DlX1NHtXotOL0yd7MMZ3D8WlxIxKc1fa2R3SIrE6d+AhwU+w7cLsKDtFlVb+6gz9Uvw1n+GD8b3ZvxpiNOcYnMd02qiy
1bXB9/wZWiWck9zB6TxgIESZXppI58rETOlz8Lr+heaM0ojvkb0TsSV0ubEjiE0MPQbt7w0nb1NXQ5X9Q1Pr6dP0aCc4IGJn/UxO87aI4J7iD6FNYpsiaCqdWZAVEUcqM1wqC/N9Szg8HsSRxKdS+jlTtCbh87I1wSbH9SzaOJYJTK9gM5KlYr1yX7mgUcGeA5YFyJ2ODK88ctxR3tNuuJkdMjC7ptm71RVoP/djntdyddt34uxU2Q5lx0g4O0bsSIeGVbn9Y9ANGtluJIk0UM6IhXo7oji8zj1IEjuT9qnbDCURBaeg147SGQI+MKqfNtkVqEps3wmZLbE+bQcayfQNU9Cu84gpAKI+p7glddrji+YWf6d04IdvMzByyG69hXskQuCbc6J42e0zcwAZatg3bZL7zpvLtsFr346WbeZQb2g1phdHi49QXa7cjUgTgSLEk39c/lSUKuRNEB8RLPPfpB8ikelVUJXJkN1PgJ7s45AzUxcCAmLphl36SzwEmH/p659jBn7UELgF2n8MQ4uhoYWonP2GlhjaXQriaNpaENKauoAYDi6NlqlzQw3LukhdaGd3htB9Kd8u8TyPFdEihkspFVmR0mMKRmEZ4886vX3AyUWa5GwcFo+GoLYJK7/FIuI3LXPnGPXu8WuaOTXfLnJcjMNqvx+GllpSxMr7RBPOYQs5V/4NsusgxElvilBFS/TDv+qvU4ShpwLNRaEIj30H00ld7ehFU/L++GoiMYzFfTLoaQzkEMzapHRTzq2/rDUYZinq45OBCKQjyrgV7kG8aI32vBX5CJKsaSkTTegueB6//y7kGNwlRW/TME15FtDBOFxk2tZoovRSUc9exZwJkEEGmovwCP6OiJYR6PcPBspD+ADgpSv2wQDSE5lb
S78rUEmldx72IWftZH53TMBPx1uaFikVZ2xexYCbb8RNfSBop5RlEfpNmbYhtRuwTVkhsgAmBgOpZp0zABWQgiwdE4x6FXErOwR93SUWPBjYxez3fM03eDDIPlFenELjJi5p+KiUDlBEjVVkP3F3udlX1z1hgl4f5E7kI9kdVTYBO14Ef5BGSf4FjmJ8hVwgOdjm4SyZh2DacoHrafa5FBic4ECp/v8DIvIc2dEpwz/mmhuGxuKBVdVa/kutVad4J7WLk4eT9RProsqqMEjHV5sX+CMrm9mp9caKNaOrVIV/1CjJttsG1UUU2aq960CQfdovPHvXr2/x93YBEpW8byO2kJ8aRMLAhIFtMrKPY17SrnYsLqnUQVb8mzMtmmG8na3Cw75ZYzALzhem53nZd4L6BubzIds40Z7zwn00AW72x6MpL80OG9wT870wN75aU4Blj3rKt/Fs41RZpLvrp5bF4JDDgCX2oRVyBBLFu0EJS554LFBIISwGHrg+4vt20vTnY1oOX6yOlh71rpwnHxcduD9zHTsovj2Muq1PNf3qgaCrtnUPFqx2edsIpMPH5PR8kBJiZP+QZli1tsM91a2zrLIHZOW+EyRTlfVSZjE+5b204U39HDD2+Xg+rle/0rqjTYfMH7Gk3KNpNbLfUHI0KXgCH/f/0LM3fdcrMc7LjpGvs9MhqONHRFJYLyKykfaLX0JHuA7xl3eI0tHgCImXdQtYK7QAAxjll1MsAn7fy3Vo+p5LwXkpq7TuQPMdcUMgYzxJ71Ng6YrSTA77oPLZSCunlyF+4NdZfRv4nRoEpkCXLiL9n0OMCiLNmN4dNEedW2qVZLMQsF841144rcTis06TbailEGslsvQY0sbvwFS+4bl9vf5L/S1sAy9uHydE
AlDt3qDKATC1WI5rjpFtFeP09MqEeYJoXqB7G0dy6PgJyyL7B51wJ0tDGA2X2B8+qVLeqIVo8sSj5SfEHv7gO+6TLhwNU0N/BBe0UgT8/ApNbE9GjXGX+g5xbBy++quJyh3Zo24ngP75a7oDXJ4ri7Y7xno7g9tTUO+KOzPOO35av9d35tAHAB3iXQgPJjeNNi003f3ky+Uslutz4URoe6671Z/wTXT8ov5OIj1eUkBhiEWfaBJ1Dc8ql9RfkJYdis1os38puvQFblfznnOHKrqPxCBMyudlg6ppsMefhIfKPapINRoVw95trza2Da+GK+9PwlEogkAUw27EJA1g177ihql8CoS2+xEXHGcfi+EqlMJRdt6rwRney/QbFeaRBEtPpCzai7i4l/7R023PEEfFepwNf1rNTm8pgaNC7p7mvWymsU4q9NlU/hg4XV8GhCd9jz36BZJ3yhJdV75pWmUU4Bwg5YxNpHt+sOK5rM0HAjUhPZzQuibFSY+9zJqLeGh+Nh1Ny4JPYZFlQmaGr/VQhvy5U9Gm+KXn8KbKQTvDS6bMdeiCk1j6FQ7h7etq0CMylSg2a5k3YrI3g6C3Bh8Fs3Lpj7cxsDjieRvPiGqcaGev7b4CJzf+rA8SDg0AL7jw5BZ8yaV77Ni+G/j6Vnsc/cOzRR4fnzI3XDrN54qTwTKwZPD8PDHIxvOTMboqluEWuX3xTeBal4ulJaIDxMrGjntYFsf0b9Yg9ksqCt52CJTZFaNa7TESJ7dol/6zgETRiVz+jg+XYkt2q9e1m2isrtcge7NPpuOwjS2x1g35DKgAX9wYo1U73GRqsiV+z5tXeDs5IqnsS+MvZcAJA6G5ZnMFc28QrpeWQWTrzNvKtUWjlYIEi7DusrWVlm85crua
NoMj4EAAfxEt4ojAgK7vz51uAOfH+I4+VKA26dnC7C1Sjv39xzz71cc8rRiiWLj9gn5cNK7soZD2qyrcZ7D4IJl6CEbmHgiEZnIPMJIcq34z8rDRVZV8SPPJBzWVPGMWOThq5qBgRUy5ZNbt953jpR2WsbDqGFwv23p7vL4m/XfPdkyMO3QfnN/iPxWQrHyzXGDO/aLn3dPqvHBP3W7w1MhzPjW1mP1+pT3uXn7ylHdlPi5zVWbllfOwqZ8sP0OK4H0oZvUveHl2d9Xde3cV967Se/VUfTrgaJWbqlMiiMLHPMALC68F4ehpfBeTx3uLfz+0jVPdhyPsBv8Qil6pNlQUDhtgr2hsevPTjVWahYcMKsWYcp+lIk8BMt1+beACnIoPDtBuC8Sh9lAZ4jXgQrwMmMxd9YeRA9xM1TeIPFkGV6yy/kIbSesNLpnmbg1LJJJgKfpBPStWUrCAJRY2N2Sc1IhEAOGi5nKHNmjkjVe6NRgFv8n8kmJmyOooNVu61pTfDi6Ns2G9aBHdiGpuX15olbYNUUU0d7aKOOo8uNd6FzNAsgGBtOH8t+6shd4zAEBJKxLhZxiFfa8DrbZt+QVnKmzgi44zSjq8DeE+v0gEe9vuZGeOajbleO9mWgsAvYGa1VXGWtlRz1aFbZbpGqjP7iCG/F0/wGFyEAqr3LKKL2d8iJfNAum85AmldKsEulD9RM0dYkKT/uyAUfvi0bv7JFjtReJ8/YLo7T/wdi40huW5x72r8/o1ons/7u2SrQR2Da8UHngOiODQZoGi3fgt+KRgVYBPO6A7DIZCpb4OZoBtqJEmyq30Lqrwimq7DCGLLPRx9oRRU+Bw3i+HqghauDCBkLoxQbXtrQqoHZJLvQwoq6+QNpZ8Pd2l9zbfDjl2
urhcJEzbxZrb4h+AWWfILbK3UTnb3eCCkmcPMPnSPyQfnVBDCEL1f0kXqNT5PPLmx4bdB8+KBGR//DfyI4gX4DBS1TLoRsOUwnMA4XmQjZJb0MNMtz8V9k8fkv/RLzCmqiD8QURR761mtF/2XqaYIZ4Ho0RRtNy7oKYTkA5MFvaZd/Rk2rHjRFhuV5QRkMPCL3OUP9vISh1juoGR+jRQyeuMmgjs0i29EvPlJQLclVOGgYC7W8w69RzUIPzKFE1LhClMOYf991FYjaHf8E1pvemkE1oemmq0kpl6uQ322LvewT6CrNakSDSCE7jRwA/wv5e7CB1/iXTN6URnSkqcvZg+XMIuhwhok6lReNu8i7BdZx+uoFAKaQcgXjx7rqzVAwH8lI2Uiq3aJU+S3xB2gfztNXLL47rji5ien9Rqt6j9eohF0zEJCEXjhGQGqz3eVQw4J1vFGhRADzFZ2lrYlxZ1qbScbRR2LBF12g0nZq9J7UPeTHtUVYg12Po5RWK7P+i0C6j6s+0BF5U47LRbLz9JXjCct2ZbVP6GZR9noihDUFfnw9jSa/1bepEu35qRIegrZEKDhQTML0Ajx4C1GzNbDvtS4FINAgU2HT5OaiAas6E1dqCD6R92kM7ApDtYxygNy45PO3GQP181jKuGKd3t3IsUGJTuGEOLp+cSIUzgmB6Npk0sv3EjkXh6NlHs7YEGYCYdxfOYvLAkK5/EivhzoH0njPbKl3FXy2+/a8iQhVShBe7pfdzP0TLu52GG3EX2LOuL/kfaUgx9TT1IS4E7JCyJkey9T+EMWcIZUh4WTwEJNrABt5vsX3ynIfrPqSEqh7lmtGCXOPp3hhsNbCIDPMJdDzHxo3eku27nqV533V7H6c7jQv6Df2+VzLZRBAZ0
wx887SZMt3r2uqK5yZyZLRSr8lU5LuFKoD0HIZI/JHY6k/TvB7mLPSKN/ONI57j8FGOC1zEWQd9IuvBA60CVuttkOZJ6Po5j3dwfFHIeqDL9TcC4y5JprxMtoN6bPjz76tARjNXwxpYoEIt8oa/5Yiav98VP032KfPN+PE/cA1caGXuk3epJTEtUbyCDy5Fu3JDJnztjCJWjqjkANJVwD9pJ2ZkYSntWvgo2gQreLvPiKX/5vFg6S3rsKb83LXoTAUFt5VQ4zz57vyNGljnhsLFc7Cgy94miIT2nNoTynGI9LuGm0ZSKI4d8VSe7I152JNUplUGMzPU5AtNDnkV/5j7z/7RfGtp9xWp2ZYc1zDXbJSyqdt2ugt5sfGQUQwbgnsje612YFmMiww3MLyBmxWj3S6OC9ko5Kuqom/TmHxgbiQC8SHSNTSZRXkrptM9ACgca+1toSrscJUTy02dkpj0eMJDvMwHJdqEZinqVicz64nn74NPE+Kwz+qPezVaTItqaIhITqnFPm8VeqcbmIZciTvF7ByT4OYSC7Ci5y2GKQssoMFIaINknHJvOSqV7P1zo2X93eAtVxorYLHsaoY1ZtkU3nq3deXH0uHlxp2h69ugJ80KatoVGy+zcVBetTPKQXS2dcET60/nIg+6Bqu1gzRTPpDnrYsKG1DuBbkQuZPaxiCix30TVk05p31qbQzwuqjnD82RJuIkd2G/9vXHCzlNYluVWZkP73v5fwr5flHjjraY9ePxv0r72iufc+lyANNYEpnnfqgd5OHSDQGu6hX2nldQtylX0k89b0cPlL4hzmcuuGv0P1CB1wIG+5mycmfu7VCDOKRIyV/vgb/lKqVj6LzgAciztSHUbqXLGsxYvtAHjDcMO99S+DYmYgLaa
XUGRMZBZ84u7/Wd/93/QGiymLSdU8/j2OZwnNX4gJ2W17oncU1frngobhqL1nsXm5AFVrb4GRfaUvCqnpTbnKrfRrf5F1VytJ9565Ibr2MrOyt3XfrHXXJaFHkp/0SG6ou8Q9XTXyD4qiwlWloxxVHr8BCVo0CmyM637d2y36ygQDM/p1itHQQNR/O4MeKcB63iUtgf7zit0W/a63EesBk8aXN5oUtkMh1Ki6XPnWcHYNKzZFdhy2ppiiE7W83kIKRf5Smn8me21WsMVRLRm5M5aeQpkNKN9TUeqwAAiVNbitSv6pJruzw0n1fwVFtJKN7VQQ7n8DH7YLLO1mv1S2n4Bdy5ZsxUHh/INqM8rtvgPHreVfeQMuGZ7W9mYZta0u+O/4oSDbsVxB52cHmtRQ/yQ5GP5C3QgVzg/fu91UlLGRdPXOU6IC/uaG5ZCHDs0vNYeO0C1ho3nd/61dse8fdu7w47mqLKtoW7XMuFVyLvT1zjf23113B6E7vqvkzAW+M67nUPMBQeXsV9wvrUTq/Zc8qUdY2Xq+vrl773bve8uvO9P0b13le8z9j4mVfyHX9Pia8KSCax3FmsEOSym0rVLt7ssGClXNCbZcv8/VP9+V/0jqP7bUf0jqH6qZhJOjS3dA6+KNd0nryBaImXcJEQJyLZpT6VgOu0Gjfw1iPH0wDZdYIJO4uB5s0Z6wLYEOzPhFnyXzZ50r7zelQ136tUrdc39vhF1K8hHsSyYoDJCaWEEGr39dSTpQCEIqBB0RbnnE+bdDuwiOaznoHq1JRog3D3paqVPURXjIK9pfrge9IxLCsr0aKVVxT7Wb32r4SMo6muq/PnLLXh0XKrRXL4Y19N1i0uYF+Fgol3jAe7rAd492/3jFJgTGls77rhxdkHn
JNXEfdDH2QPO8EHz30d/BvZsx0r4GkRHf5fykn6xnp7ONXMsECXLVtmzjvW/PiVjE0wEw3jhsHa2iJaprdvQuUUK2I7s0VsCe+gnIjC12l7pYLbhTKMus/SxH9HjJ6/dQK4o/i/7ejja+410UwVRhkL7b8jgyZm5tEzYVs+7yIiRKOlMArGi+A8qnv2Q3upMkmWwLIJumsA0lTrL9pY466g6USCIEG0IdqWAUdBpu6lxaoEacQMmZWr0DoJtGMFedKO3wl5QgMGPw1aNH9ldiC+D2wUKRk+J9qlE0z4rY0irLLeNwM0La4huMSkSY292DYQKEDtAVuJsny4w54bVaCN9s+/ejBytAbW/wIkZNJrO+NJQiapGSx3frvbdH+K7xgTs5FTr80b2SSZWh5hsfcg4NVrVtS01Iq0aOfZF1ZT3bNQE41JxJkYz61uiZd0fdCtNajapY835Gan9Sk1H0z5Jiqd3DdlbBtngJ/ZjDdgPw6WwpcoWCB49p/gaFSlzWPgD2DtaxCFGYUb2aIpaQEro6c94WwmuXRqs1GFKanrGQ/nZpwLeqDs6JPxqnuo3ajAf0O3upDxzywuJ4hO6H1816owov2XUggSDv5Q7hFqgx7jhZ4TRepfb6g/4FEpvuwUa3QEfXik1l8sipHyFfV5Dye4Psg1MTRddS4WyUnS0Hn0E/4481ujzpZeLHWmsOvECfODKqHJlQEeqdpcFjcGJSxKURRGQQfD/Ze/N4+yoyvTxOrXcre7trg5NaNJBqsvM0JGERA0EkwipNt0JOy6I66ijMzK3o9JNRGYmkAYCRtawKSBiCEIQEwmIAypIgKBsahwQoyAECQiIEkcURCC/93nec+reDnFmft/P98+vkb73Vp06ddb3vOvzwuVtSpPJ
wnwLna4zxYBsT6dG0dkV/UN2AAGzFBiujyzFpOR72JkGKD1YTU981VC/XUo75Q5Q3eB3uZ+/3PIUY/iUBfoKBlPuv2TUIvGCURMgPDaF6JzZB/2B4YC2Mdo29AIsu1WLYWGDBWnAvxOB8/nKC309j7doVU/Sur1F6xoHeEDlt1C6s4JxJ0aDgU0KVS9sX3stm1iLRd0AZJBVvjIzFk0V6uWymyYi85fkW+8IdzAo0aoq2/m7FiLF5qttxauLlLxDg8oarcjgNXnONd/X5t+M0tai7J4oFV3A9jaWMdGubJgK1kTHY5zplPaCQsmiWtqozQcp85yZxLPuNtKcFVWGPtGMe6OdzPX6ogsxieuN2mrbj4sK3H3d0jX6w7RWatRaqaqdGNc7j/FBwhT0Mb59P40MVS4W4aq5t5BxLVxu8MlkPNp+/sVsHDmJJfkLKwNdJJfZsVmpTf72Y5jmlTo4nh7p7WNEFHht+ZkKMNRu+mdXCu0vvief4sVYO9jDDpr8LfkstZ1nQS8cy3FaCUcqLe1lADLC1Wt2BIr5CAEGU9pBXA1UO08fl8BuU2ipieVA39Tldk7GtIOXkFSNaQfZBpssYXJq0+SMF/mBvq3wX285aD//BN2kS7TqYymdX84aEUL1hHHeWTwQdjQS6V6xHhNEM293c6MznkYcARRPj/HkE8rX4ncWN222gTp3WQ1GXkMzC90ihQVu5/qYHVC5vkoWzDCZpqnjgY4orXJ+z1Y0XKO0DM9FkyfWOLI5nKSnTHKR8IRl5kylMk2NfSv8/IwqHeP1R1mYMe5hsGvqiNvkJFr8jGS8tt8oAfXJ9VSUO0BP8w0dfd6OYXSeLzd+/ogmO8w3NPJfbmNE3x55MtLb58Wt93n0TlYwLGffVpBHILZs
vdv6J11+jsO6y3+Kaw0vP/McZgpAOIZOOLAv/DwBWYPvGTZOWX8cqUvgUN3xi3QlLFCiTgfh/GfcQ/OHC0rZgUXQ4Vw4pyTr6IfTk8ygpXRv+G9tC+DWfaQLanUGXqwPG4DdokIh/QVtWDftOnCljO1+aVfMxMcqctZMDXRm+l+E3Yb0JdEMERE2R4/GMHfrByyNX3vOMHFC8hlmsdGH2nJYWH/mB34HgegzWPcETz+EAANsGNOzG9XKhAq9raF1/LOvHyY30fhpOi0clI+AW6KXJwfI2Rpv901pWZGNRgRgl0JXs+jIheG+UlAkOWS8GU8R8KRF2k1kRx6Vufz1o9dfUNIkhf91xxVfLiFlwh2Mwu9jwk0/f2HbRVeWF6Ys+uXSwpGGYYF6RJarI/CMx1EONdi/fwi2iNs9TYni58/dcdEFfPzxR6//ljyOip699Up8Q1uBFpXf5dlEJnJC0SQfKWB2IG86RM6asMH8Rxp7Scec/IVHrgoWcu8aqWCjVgB7nk3CB7MlU8vZ/KR1WDbJSQkP9impK4ha4qJzBWA9YBtfoyJZPg7vZVBmqZUuY0M8VOCuaa5czKjiFssU/Rc8vWQMy+oWQ7kh+X3EhGeEN7SpLf34K6ZI5cusQiSOqTmIc0H4mPu+FyZv0j1pwQgMe6KoCI+YrpKnqIrqlcdAnohQ88zbIyPBtMmw0q8oTULwZqCyc5ic47eesslCNJmS62a8P6LAC/zfyRnT5CDoG5iIGg+OmMzF45JJI4X0RwKzzJxklmq2TugN/jE1Fsdyy50fH6US329desc/q7/OK6UseLf1SJMGHIVyaPt3svDj2NCfUH/JuOFSHkuvgvhrvqm2RhFn+hxvonWpA9VDVtSY6h4mxmVvuRo2Is1sRASY
GOBxlEjKB4H9PGJUiYvwpM2shhoqrgZCldU0081GyH5ISYPQQK7+cI43gRgU8H0jQjM8bzS43ybaKjfJFXwVZ3atyRy9/dBPVOTwPYI+4EzEhTQzY+fw6EW2hz5h2WcA1BO24Cp9fw5pKOeL74NoOluN6oaTj8IprwoUUJ3OuJch/XRyv9xkgYvqFxobxC8bvyQT5lITXaxZqRjIhv3E9DYIFgsOpxU1dMWEPFtg+kgBghtUSahBHdKBv4iaT2455nRuSyIXeAQDkXJHEuegjEg0vfA+XfHy7T0WhNHWLGLIoQrLAm/OKjOgnURvTeZIBrJxaO+mVevrCf9OWdTJDQTVkT6VnN8PwArjDyskk+NdMzM1WBEizc1YuHTAO6ph6FU5NZg/4B2trrT+HO9CsIAXlOCC6OWPvArVyOcRUnRBCenjkMT78F5APcYP+sRUgb9LMqLs1JEu/8KRqdE7zwNdNbLHM5M5/MbtzeIAmMHZeihoS58KDMqOwHi+5n+aojSPncATd5N9mJbslerzfOeUTlfW5vVSRURfoEm9Qo0G8u0RW8mowaXnfo8mdw5sEGVP5qCheKuHcftEbpLtlZwXSCfOILdQlwYANCHZC/M43UvycMT6m1RIhy71bQLBimub0S5ApqBM3UoOMrnLeJPiuN+BqTuIHkYM8OA1imhVF4L3kTgeswQ2JaG2ykNNx8jQcxQ9sgun7gzTk2lGtCManoLUzsvMEUTXT81hoxrmcN23Q4Q6epYez0I1M8ykZh4OJ2/NKW7IYZDcSA/UVI99B5KfXItwgtDJKv3+IiTwUlNq8i5H8C+4Rd7QGat/hsKH6Z3Ui68HQE9x7FjUsEyDB3+AwMeQ+DPYKHoyeJo5o86DHyztsuOaebTYJZbxkqtM
/vz1oaKgKpJuCgAhG/zLtUghJ3mrrkU8gEPyRTzErPB5SYGdX1asAiOnlVeccF78BzTZQl2t34jldbAQ9bs3Op8bfrect5ffvzHEf9yGnHkv3wQvgPxmXjwUFzbeTjbJk0MS3xkyGOfLbw/xH1dCM7MQLWt54TChWWttQc7b2uSYTPPK3HgunfgMHEN2Xu8KqXeF3vG13nx9W8H1rmBKDyDgH8WzSWghD/s2C1ZooT+3msz5omHteMl9YT6mfoSRFz9mLI9b10PTAjHrITvkYPynUQOML8rzMTouU6AH5UCRKRe7kVzJtDRgzgCc7pR5QL2mth38AQP7Y76QKZtopp+WWrsAMH0KvhU37Ephp6Z7/fagkDrtZW2ugnhOVh8/zTAZx8O6F2cOO1ieijQdvIrncsgjWyjavRYUXV6wlkjsXE2KbArM7Dyix3JDfl58PgcvEDZBWM4I626mApl2eDZo+AtV5KztkTkZGAuTtSYruoJJUwg5w0RCXn7RuYYOk/L1W6uKr9/hV+IDx2d3m070YZtHuFyHDqgeIUA1N/mqb5vkbIr/lUE5amTMK5oXp4QBey/Do/CzE+Cto6rLHTMjwl+Uj5eLlbx0fBqOxn0ThH8s+/MHZqLRNkrM4MCpQHDwNC1BBWHeIrKMi0Fc5jvYwhJ8gPPt/zqSj4WjBFvtHJVl1UtgpTF/JK8c35vV4Zs4OAJX3LGxyoi64hNDTXYS9DiMm4vw+KLedckx5FQYvREOMnIPimHG+ZI5Ba6CQh+5ZFIpU9gLYQdJKqMp8t8Qaf9e9XqcP7gxBD5TMF/Tw0UuFD/U3yJs34wh1TglqXGhGqi6IeJAO31ow1dYnhKzQjmn3bK1AYTMMgQs971SZAjYpa+sfqJAEY8sTnakspu8
cAEZlQVantD8zAiQDDziYSYi5ezLyFVdzcfS/fzFio7WoJd4pLR6Qu6PZACuMRr2I3IufXwQs4OrSGRfJ6a1ST4IN/SKFurrTmvJTBa1D/JcbT1GZsTODbC8QctqUAPWdLgxhzKJyF8LhlmV/xh4aZvUDM1sMhPJUOT5RAfQBv0kBwKADFPuvpFXjvNzgAFY7uU+lHnrzcpugRCi9HBtGBTgwrU2Yf1f82SQPGQQLF6TGa4wBUB1sBGxxzG0/3Ef8y13YSSllmCxrEHAA8jHob2AkH+JIl7WII5FV1N5AULLN/M7/OY6TEWJuhx5x95EfZbpv0ZodHk/LnzqiPfzt9JNsf1xFFjEiw1+X2C/paX9mKSvDMe9MjSXCOZleLPaYMpAB1bUEGmzS9QG47uFfOhiocRBxciFpoUHa8ao8RYLIb9DRVl5YN2Dt35jzY8fXv8cszKhDVW24bmdP5Gv+/1pT6C5tvfGBvg957zHmCiubhWbCkOqeSzo5daBrWejx6oof4z6htxsNB1oPd/+2hUVxE8/7XHke7rKXl8ZftIaLnCMLD3qfLIYWpNyg0EPIyLx4HnaBahzYFT5TDleAWs2MthHcJY69nHyZWZsugygeVLh4sPYFCmlq2yDd0SvbKxY8zrdbPInfwUW+yYRrhqO79Mbpz2vNxCsWieZrZPLl4LycXJlrteFpBvSNqy3Gi0Bz3nNfFny5SAra8THYgVkx+nsAO08BazD713SXaQt03Kfqlienh78U44fnOP1p97AyZAyYhxY3sBW+ZrgzEJEwcuVTBNHclA85wSq0OPgY/Wo9Vhgi0nOEylLtguWcn6S1VPXABfHj130A/use47Xifmd43UgKkpjueZ4WPNvTP6C1JPLGMGKzK9zDfTcMtwc
NtkvsNHE6S6j2jIkTIoID07ksVJeyjkW03qJPUbcPky6PzWYOTtYASuJl28F2rba2my/QmVUqnJrQFMGd1VB6s8gmS8jGV2kgHBROoGKNhL2fFdaHogOt9G010eFVacaI1AfsAfU2A6kRkeuAURYAQHroBouEh4+N6NzTQ9zXCGFUrIEnwkVXQplCLsK5VeRmkUQl2UpX08eC4WLPXXpEdaz1oI2ylQNyolJ5xJPVhI1o9O97j7Pvc3H2/Ay+FUYpDs0rXSHpkh3aJjukNh3XVp6/v+u9IRYD09drYGCLC7Qg0pEz2FmOyVxpXVxo8pvi/BNIXNzoJUQxd/FefWqIYrAwqoTxsHpAl0sQHtVoTcN8xBnBscnbF6ZIicexKSmTHZSwQrpsXkz6yKrL8ORAgmux9Jn6LKlDXIc5D0W+kE6dBCr1IcNi5RzBE42lbnRHKxAd7GiZZvgDqRZMkDaoIplscFSk+vK1x+bPBJonoXIoll4Vr2OLfwGxYw0dlXhUCrjrIqsCYnDlLwIPwvlGDRnhachbnvh2N8GnMm0DKTJ0rIcQF6Q1yvAVshxQoYiD+ZLD5Puv/rVODnPTOrUJOAhvW8v9C0MifC+gyqu3kzKIJztVakUuMeoAJh8lzkT4J31ohkhVjNQRMDVGgKmlfJAY/JLdIsuS0kWH7IRTFlVv1TSKiOVGPVXHz+a2iqDVoHn6IxVUZC4HJGFupoONEhPE7Jt55q4x1M2xWat0DxeyVWl+IzvGn8PRWEZq7XwHbNd+v2lfb0A47mZHPIuRHsk0oyhwddTpS8wD2c1s8mKquMpnE4931xlXCDxkGbJlcnY0bvAzNL3hnQXlFvh58v6umRkujQNpYw64Jjr+dZqM7k8yHYbznqt7JtP2Am6iHpN
b61mXflVhhmc+qV9LF59XXFpd1d+sxnSzO+OS8s1A2RXGnT4oV9gH3blN5nhjiDyjde6dBUueQYIZwCCLEm1L1XzeX04s14SFkDYqDCft7Ah68Lk81L+7BFJpwtqcDwRtp4I8t0WNkIg21xtiNsnFUj5LMgnyroM8nl8btyb8AyU/WuMeyNeMHFI6DWqhDp+l+neFMYu8YW77ee/UkUFfLquz2g0yapnLbwRgSWlQpTvEgasitndjccLZ5l4md5U70GTpbODp6sY8CmwdFbwrR/EWZNnanhjkP8gPETzgi4RGWnsWp9m0QgzbK0dLCeHSBNFgnzlt1hEkdNLyK605UpeyYIGOZCSuno85Y1/QC4s5Is2bdZ3EA+pkq/8q/sJcbl1N3ZNjPJnqkdQWxzlL15GhS1CS0Ch5c80CNV1OXZkNr9cpeYrubSKsZXxmyoDwKzc9K+G4QOhDJ3YN6XhrDxFq2klPv1///7fv/8RgQjrcTjbo2OzL6QlCKMoKpXKlWotrjc66p1J14Rdunc93z/PX+mf65/jn+2f5Z/pn+F/QYjn5/3T/dP85f6p/in+yf6Yv928ZuqvmlfMX83L5i/mJfOi+bP5k3nB/NH8l/mD2Wbqz5vfm/P935mzRPj4rXnWPGPqT5vfmKfl3lPmSbPVPG/qT5hfm8fNFvOYedT8yjxiHpb/fml+YTabn5uH5N/PzIOm/oD5T/NTs8n8RKr7sfmRud/82Nxn7jX3mLvND80P5PpdZqO509xhbjcbzG3m++ZWc4v5nvmu+Y7cvdncZB4w/2G+bW403zI3mOvNenOd/MW1b5p18t9a8w1zrfm6/bXOXGPWmKvNVeZr5kqz2lxhVpmvmsvNV8xl5svmUnOJtP9Jc7H5kvmiuUhY6AvM
+eY8s1L+nWvOMWebs8yZ5gzzBbPCfN6cbk4zy82p5pRx/042Y2bZSScu/fd/+9cTTvjc8Z993iyR/44bHTn2M5/+1GK04ZvSuuHmA+ZfjvnkP8vff/qEDObH//FjuPXRj/zDhz/0E+nzBz/w/vcd/d73HvWed7/rnUcecfhhhx5y8EGLFn5yaHDBO97z7oF8/oEHvH3e3Dlv23/2fvvuu++sWW99y5tnzthn+rS93zS1f6+//7spb4wu8jP5f1+W7vmGN+wxufcif9LuPbtNvEihWF8wjQspus3xHjP1C4uLF+Ciz4sX4OJ0b0LjfJswW054nwnt+kOq848elDrycgvkF9x/VlJvzOsNRMPkHfwdgndFlpySHrShy/ITMsdPxbocl/IHPMSIl/Ip4O0+lEzrI5biJzSpRcC0yh9NI2KYw2sfhcARp7WmhoUUqOkl+NvVmDVBvu+lJavWoY5pCqKdJiioWgdeqlqBos72/M3yWrLI+hyyecdb9a2cS8AqKuVMV8amMvaUXguR9XhF55WhhYt5YDGMidZeYYJJbVfFuZobG7NAvRxcIYRVie3ohJBk3fBca9RxV83FF8LuaTNYf8vkn1VnSDdcTBlCuWer0W6cYE3FtG8SiT9CuoJK/nU6Vyy1sPiMHKZnoLS8wpQFznUedbMm6/is9Y6Ztoqruq4QwAnNNR/vQzSqTaVJVKDWUPWLdKM+uEAJNsMZzYSh89Gu5vV87Ey6VSv0IGSFRcCOUTj6CjhHflT0Y6l+wGEpmWsO0F+b7IMr+Yk8CoSiYy0X6jWwgO9D06epyRXomGyKN66ri9TIYYcWwcuMRK4wzUBQ5DWo2KFk1FwVRrNPuplxdY3fLfLoR1WKKOV/4kh9qMgOYuCwmnOK+hEOIxJk
cm01zp+E81e9fj7NAJVhRbLk4GO4J+ZjX1EMt483ztNdK00/D6aIUl4eApIXIYaqwkeW7FqLsGaJzxZgfcNZu22uQogfOfsTIgQeGJ9oYIztF+i+aOskgSSOmlQ/j+0T+S+pr9S0wTMMdAf1c0GLpJ1/utzkv74A5v/aMPi2+lAW9NqWn2PpzSC+lXLGNgPR4Bw+C1tF2Ex+GdXP5m9T/D6Lv/3i95k0oGCYeEn+TBsmsjLr6Mb35BdR/QwUS14t17/gjJhJfQW/dg8zYWn98+xCSKpxvRlEP063dXcP2xcocNXmqH6atlLfAmqwOVKnIP5YXF/eesup9i2ZwqpxLY3ihaeoZ1sI9lhd3EoE3ZThffjPImImarKpDOdjUVEeP6nwKKsNqayKnzD/9oy0LCz9yUWlqU8doq24pBWf3puXUC+iai3CJTweWEtia2EyW/ofhvUx4tD5U70w23N2cHfEpOiV4akesm6xy6/Q5rFdnbiQOm1M6M4+JjuU2lCV+WdKzU+9FQk8IXWM6UkFCNvDqJPdEDWTV0Su33MgXbFGGr7nGk1sKBegshvz30PXmFoTJswtk9kDZokb7oNjaGlYeHKDdG7wZKqCOI1BwC0RDWL9n+hDpeCTQLSx8Hfs+f1waK8e5KqvDud3vywCJOuXG8P0Yfv/VR82R3BEw2NT0Kr6dmqW72YfCd4ZKQjs/ZE22+3QnO5ceAwj5JOI50+fzeAvTF6NR0K+UuO+ZLNgGiNm2whGgAkIyDOm6mz2wZi0Xh9ltHPAQW/fwtiqfQHn1g9nB+sjmnEAKbNeWvqUYf474uBkJSKlMaXQdM8QjWKzNwSxqppfZmDLKOmB6jPvOxwXH/MWKq4q71KH4W7tMyQj9CQTzAf5Xd7CkQYwrS5F
PWpiUyjgwMGyBPQMO6jBjB/G/aD7STEXlRGbl9W0XVIA2Cpxc1eBqD//DKCfV0VId83WqAsVT74ApnEVOitMD3CZaxASAMqvhbQvQUGjc6lwfFWdUJxRzNob5mPJKFPG+HCwDOuv0Zdx2rCj49jHr2qkFAgC9szAVg/JO6hMG2y8Ylp0JPX39SvJTTBIKuYHnn6FT6fjavyrsYeYrUyzaa+hp6RSHQvJ2iJRb46tFbr+snGgnvpcq+K2R/QSn3KEEC/+i9nhwks0OvvTPWFKw/qLxW05ANRVof7n4hpdsLz6n3hB7iX1F/g1HLbDY/HOA3uuePU/2vtKAYua5WjB3f/i3f05rjpgGCf9nDzc1g3WwU9pQvJzEtc/mIJKFw+PKwx8h3FPbFNnPDkCHsY58JDGXeFeIvJBa4rtqQEuKbkP6B/139tF0Xa3eJsr8zs3zTuWkHdoiefau6vLRY+719X1W7cId16uqPFZ165SawI0J7Y16Pp5//C+sgzGL0l+U4d1r/4M04kWr2EdyV/LraMPmsCgWC9Pv37YsTr/UsbN37gRbl0M60/RYi1Lu7f+pB0BJtBLLYK4Y5gqjhOwfGtWGuhJ5pKulNQHvJRWkwOgEJfzmv4VVTplKMsZanLX49FRmHO6XTpWdR/26lttyyF+efUnjDub8evX6sGMLfB4MR7JS+VJ9S2mOJ6tdHaWr4l76ARyFu3jqr/it2ZaGo4Ro1R/DBUlL5bTEMaUs/z6o1qzkgJpB7FOXKeF5bGHs5xev2IusDne3qTwOhjKPx2fbFXUGs9+sc71yQf1t84j2yGP3Q9Hn01Gg5Mi1hvme+i0Rc4tul/TBzESxEUAfHxS/Ve2tfLSP5frj6jbAb4+bGlMX0WxsbnS92eWk06bNici
Yw4Fe3JdKJypfpfH/1TW/I2TlJutoBWIIIxdUpIq20V+UwMTudaS5PisoXl0EMvVwXytWQ02WodMxuOXrtZMv1pyuZMbcFOX8y5wQrQsjiG1JsvQwCR65rM4ZTaFTZtXSvPdD0n1SNfnJfcGvFZLXiij38vpDZaWNBUYslxI40pMT6kesB1kSD1ppRpJkP7kMvBhtf38iyPl3Fbis6M4++Ck0iHyT6RMyVmRNm8FPmWNL7efYzgUr7kXzR2L4CRPqx2r2s/fZlnL50Kt5Gl8Cm3bGurDW9DXRx7Aw1tCPByim8k3Q+1d/t3fAUH0XjlhG/VgB3dO4C9V0s7kRGbK2htWkWTv+i+Ncui6P6pFZmnN/hoS9lLXQ2Ww4SIsKkWEhSFH/t2/FrmJwvz8jiK7l2zy60KVyZYbJTZ2xEtYO4haAhT1Bp6eFN7Q6Ve4cTTbOXjaLJprMm4SsCl55VP5Fm8xok/WJXOVGVd+dwN3Uv5bMNMbQsSmRJZOhlltMI0IyRNoop8MOalrVCmoS45jCHFftQOU2CMmBYJdvMYNmjVQZU1W5FqhQOV2bUqgnZqlCZVnpUzEXeDK1xH4GaDANErCIIMn1n9hzxssgYlu7DtaYz/Rjn1NB6dmhxNcOLYhUHywmbKSLF+dH3QqeSiSXUwzDlfTWGuHjLkdwrinTvQOyKnCdY+o5LCffyOSl3zjPJNf+VXNZti7n78eNXyfnNz6ogaMpDnUPbYSRZ7tkhIri10oJKIDY9CB14FEBI5E6HhKUz/O/kCgkN0ate9WaIZktzLmFtnFMNGd+/nX2K3xNbtVVuG9j/2QTKbdEiJs65bAirn3Id0SKu57bR1X0CH6Wb2jL9Z8TdPgUkMrWoj0CTLQf6AyJc6nyJxP69tVi83M
SvQQopAlJ0qtLTA/RhhsI01Uq+Zr+qYSscLxJMetqdsjkRn9FEKsZhGduijNhYhEK9KBQ1jlo3D/gRKvuqMSD3XGaMwEDUHEszW3iKnT6RyiPUcWfQ9738x2d123+eBE5gH0SB+O205+m5R2swWLICek3Yg3nnQwUbBk4Tbjvm6fb0nTiInliaCWdttkrLsj8cAkm3N59/xOj04UCApAH7oRpsxZ6Gmmk6x/BejUuIyOMZIyV5m2pBTZQefMzHRvQ4wzclhNkAGxqTvi/AwM/QRAwygsDEGAkbgZVxPC6cQWEBN7PIbaMHBqQ59qwzjfS0rvatWgsWKLx+PVmnxu11aeViRDEnrbQcLakU6Urb3Zcs1ZB9q+mQLGg0ZZPCSPGFaXTSzKn1sx3h6nykGUdMfUXFh+pM4+bWkZG3l9GKjCATdaBIKOYzcBNFOUnJQl7hD+OVKl+MPZBBj5YpWhw/w+m4Zxs7rgVHjxt62LcO9CzkaKg+EyxqAHzL/l5S97C3sV0k9Pgz76SKoedqZLeAdvlmq+9ikvWRcCzqLCLJCdI3Jf4zB4/96vGLlPyZJIgoymj4ijb5CmWgW/rUHjF0bFPo3N0If/uBvrDpJzjM60bYbePX2zvrrCrB1phzLRGZ3WeMI3HdNBkKM0PkzV8kKC87ngQjra9A50CAqU06TynC7GeixvC5QmPRdo8o+n7e+tgR7fWzBFf7mUx3YAGlVJYwY6qRLx56CzT+BYCZOFmU3YI7QHCsAA6FuV/CTqBPO3pNQfI/xeL2xl5kdF3AiZ5heHQyDkTx2QEuAwFiOPFOg2Eyd6k0z33sCebabQHjGNCju0CQ1e/xh5KjS4/vO2g8pJvVmtdVDF9qCi/oIK6dCqarGIG24RV9KaZYHJXlp2
osYExyeptkW+nenzK1bxH9VFjI3bgEY9sQFLYkPQYvTcmRgxvDNC0kOFV5PZYTpuX1nFgPgywj79lTX4bYdUhby4HkXV5At4vSbyHiKXUE2+ZTK7/Ctktg/tBbnC9HUM7pS/IWREkFxe7Uv01TdiZBs45Do16w16tNauk2sCPUO/Zj9Xoacv/YpnGtcLS10YKEe50j59lv1cYT+X26fH8PQN1/G459O1fMsfcdaexHFQPOOXfH3oBV8f2oahuY1LFOCDnwHiA4uD+7RltvjakEfss5vt7wft/U2o47EHuWq0jpLLg0gfaYLqdlC1DVtER3491rdCzn2WSD/A77HsrGxasrMe2dkI5LUmu+ZE+StEtv6QGaeATv6rXP+Zsdph/Hhwh/t/KNcfKO7Lj//kj93zzRcEVgtjlQXbyvWf8l5PvvX8wC36LGipaFSulHKbTJsquZ1tdtIwNjRzsNKoQfNHpa+Bj1l0ZFCv7hLitiIF+ohy/6DjyIZXVFaWabs+dG6SCXEaiOna3xR+5AsmqzaC9nMTu0nnLSYaVJj/6Evk2orlLhXeE1hhvsttoefLDPCWY+sn3OhUUf1Y5Wl8/ZGV+eWxu9s1GPtmCqw62LjfpMVgzfFM/f5CkyJP5OPL3odpD1HqPqeIqNiEYYXdheNac+MaMdVuoOHEJac5KEFlEORn7gYEM4TIQcD7vWaKrKi+4F7TMuYELWPOycaJ8PsPq1GJc/pglJXINFlF+SGEQIqoyjWxnknJ7D5yLLG0X10zu3kneTPYFbzznrZ3Qvbd6CnZdBqgvmKgFBbEU7ELXIpVWm7yhqHTb7Uqen2rSq5VVbbqQUMGitEOsPVqgHZJ7Xhsa0VDECoEXg4n6aO15HFaCpP1IWtKFoNHQy/uZi82
tdpezIxte1D0p2JNlNKHU4x2WP4+smMnqm2dYOpOjlc3XivCHj0xKzrYLsNkFZtdOrcEwmCVyDoy/nimBhNjcnKAuahq/6pMohyTPhyAsjIjEIaQAa2KHv2Q2/q5N5LB+QF/XKw/7rLLUNXyNOzcPoV3NrbmEiQAAT53FsozHgXTivsl+OE5/dy0+h07amlvN4V1aoNTY51iVKeatIrd5opV2mx73+fFPjx7q1N63UH96y2m3Qb4Pd6UCehLdPb6OnUqMEG7FjMWU6noZlEVdrs7DVBfh85npJuw0soOmb8gczqBeWcZUz0fhzr5xhd/p3xjGKuUtiFC7l+kwgNnFw/KwusUcUetTt/wkbly0ShzFYFiwp5e1awEkWbfgwexMNmzhJ2O6c4IOhUjKXVN7R30ALAtEJKnGaqrlDOhUbEZqqvuBdojRDWEZC/LbeQUrDaAeO1VkdSfjrTg/cgzLoR0Ez7l+oP4bMjBF3G1kld9BNe8uWYL9TtMVv0cLn35Xrn5Ai4K17ohyibKmctf4Gcz2Z9bIx5oD0SMGSapYw+hJGOKSct/hPmWva1GRdPy7kFQd7A622kOCfObXQEZtYnQZOlWL6ERwMBiJmi/jYKod+3446REMDwv3VXPj4lELwzzbXuAC+HxEephsYZQ/ag2m1gkg2BDNzxfrIIOQAuxF9muub9w1B5Kcg4S0aicP/JVk6+7xEjBvqFeohuF+TU8q8bcWSUPDrGi8Y+vRNHHWXRlcay1LJvoWAZGsqHM566O+eyRx5AjqgzhbijbtTft7hUKPjHtVhyYJEp7kBoa5Ae0rJVVelegWfXILTjqD0yRo6iGUOKaKuJrulYryQdBAhBTNG5sQa7QlD6m85F/vvZZh6iXaX7S3RGrVgOd6hlP
I6HEYOVfMfATd5SRLhZyFJVI72BFZmPqYP8xwE7lgJmSHbCeyc/hYiM/bpAfo3PkQ1NRl/CnFvNg3ZvJhE4kcurjdOQQIgru1iJ51JJLAHai2w6XJqSdU31PSCYpj4jY9td3287AqDgyEnvcaZWa8aziDvuKOtcs9/XQ77dSZCUV2lgCFl6gtIkwXd1UHQYg+ZPliJjcZKxWpGBpDH6Ar2xkbcQdIEhpRzKzL2qjAIiqiJQhtmo6hOkrJSDqwfhtHFm6ELf2uN32BRkgaWgjFZZ0OFKi5K+dDpAKlPP7oyZib9QirYkl59Mnhgh2lWSYi62Bbh/uvvYkH2PKXamF6VdBSJAaMFXvmYrLuV6j8CuFQ/0aShX2a4VXO2G6ruiVenI4omPDGPJ6f7vjU42yvzzr7bg+A7veAmu3BWUGPVfqpPytR5KkImk9q2gO8+Q/GT5YwotKqkJVbsKR4ReMlU1g8dj8G8omTE3vq+ylHA2kTyRhq8r5MmGdWsmqbZpXbGaCXTSsbh21ykw9bXRlbDWq1t+Cul58iEK6gdhU5YYAUb7W16KbEEsAA/w3KJsB00wTz9qOW+N9S+kLugql0NcNGEsZk0NhxbDYDT0ZLTbdCiFQQrg92gmuXvq/Pxg5QgTtHyvuCNizSwKKxT+L6t+xAg4ZRmuYFpJwd1C/ebyJivKP3rlpZ894uPMfO3uGd749XpAiKy+Xb2y7jEb/rlz/lolbZkP5fYMTjyLHxlfGi0clJx7RhMQ/swAOFii2SMkKoCT6qzA7XyTRX2UKWYZP3IOoimvDdpkmmE7kU/q5eAyiCvNLX6Hc7x6mH51QorxakHnqVnrkyCjRdASiX2kL//GyWHUEeT2vpbVe5fWqmsf546pHVgUIPKdKWJPjHocD
ijXG3mjX3Ho0bOMvKKEZVV6X8lstduZzZfzE4qORdpp8/y1YjIsZxmhROWU2ZjE9XyTC2/Vtdl06NY6TWJ+leXd9uxncmty7h3dW8roWv/pNfiWHuc5O/CYy+WD11XiIGqUx3zNthu4XPPtlzAy3DOrKjUrZHwaOkhzUWEsWbQxmWX5X03eQPGkm1dcW7HnL+eIbxvmNaZO/RDn12p0bto/GE1+3Eql1ACnc1L5k1A1EbQ6t8tfsdKDwxNE7f2BNy5Af5pcbd+pR9KUlKiLT3JIBVWyowNgP01BydB9tRp4cP7F6iOkwJF8PWfm4Zh+wg49I/eqWxN3dLnCHrXWQPOjXr7K7NMzbZl6mTRUgBZLt1caey7SUhYpA2iur7Jlya1jyt7g1aHsYkot40Hd9H2x8DXqBMN+lKIiR+prZeR3qVJeW2trbqunKndV0pVsaYX6m+W96vdq5hpQUWIN90iagxNNla6IHbvg5T3n5lc8Wfiy9yXGF5mI13CWvEeF5tfpza1uALq2OXHTITb5rbHJJeyiWWoIWFR1QwV5vFJTZK9weSnZW83WMp0z2pb02zPfjWS7v3ddiVBTvpDuV9JsB/zsZzmIggAyEsWT0fXf76+puJip8tLKDWiecv2NhkM0ssj2wvcyY+63B11C6tDK8c08jiYSCiygPDef/SgWyq6dmny1BERVrLrIaIYCLf2OhW5c17UcJQJFMTMRzEgkyVtCBzLdJuC821lIPAvvkXR7T2gtxP7iXfsph/sznKUUYOqcFavSdxeOYoM1jFXUrU112chEpcbImtGoU+S5LK2q7z+jkloObi8dUAbPbaV++HsatZX2Fac3d+LV9hbFGyXZaZekN9TD2qTeP34S+44OhXCl8yUpAxiteumpne2mV
o/dh/avtdNS2IRjXAMc7bKUX7+UsT28zEWqEnSt82yzutCermr6waWmOZ53IgtaTlWGefNvh+O+a85XWHetu5jyBefuydhqyTxuxL9a9Oj/ls5Krw/qX29y28un/Tem3ovSlbUfF/1z3Je2n7v9Y98XtpWeNm4AvjfNfm2H8cXe/yLuThxVRHOHhLgFna/e3ZqttxXDijm7NW6rzphS7pH4CuhqiYhHFQCy5yGgktWwEHxuhfpGzae60CeOXiz2Vi7e75fI/v/bCHV97YaFJm+rDI9q6B6rnsqZtp2v3Be2r1q2ZtulAmfN3ziHcx2V8XsEFtx+tRzvaDc+d690po66j6m+LvR1wY51nbOy+2mrVYBTmK5aP+SPsy3luQwZCT1e2XO2U395KLuZc3fjtbNVWOCyxpT+NrE9c/Rwt5tR2VuVaKjTOeCgoHtIDURfFb8raaq9+dlGH49m4R+wQ7PS1Z7VvDk+92Dh6ZxZ1TbN1QY8duPbZyuyg/qbs6jtjnF+mc6Is2qp1f6EwQGBHTHHSzr/bHeYecQzXU+X6ip24llIOepLM7eftAa5UCgTqjUMasUVv588SrYvqiUrhrr2CSFH5V3BmrDD014a7fhoPNlZYDWOHP1/TTzRmeibb80i1f80wjxhCx8yVLzYUDLoxLz9QXuqfhBiaISvy7zkw88S6TX5qxfuKpgW8xUcywAhpmO+O4mxPZMONRtM9Ycq+TKZ67VGjDXl+ze1gQPeRNx2qWkC8FK3bZuRE0iC2bbIN5SCuJNdVuYmDEebRe31Dl7nS1ievr4aE9RDqiUrv25icIXpvV5pQN1W58Jsy7jWEXcHzrGG73EG9VfipXG53rpVj6iRWmtXSzqb1GswCeBRFwjiB01k7YE6PBmrxUumt
f3oBzKi3kSTG+mlp6DHkE2TKFXk/3fMAauY6m9ABw48HTZUz8XYy4lBRh873FAKmDGuFh6YMigLJyIUmrf0WKQyOxzEGM9XxlqoO57Tnd04nnnGoguBjPpde2RErhG8gQlBZTvVmuKTqDtoVlgKsb2NeCVEmjMmea7AEoNwCLitWrJpbx/DSJ0+hqhScS9ubT7fUJb/MuOX+786/3OIXvgR30imFH/pp5nVRCSekvg1KeMnDIkex5dolSjdQ8QXHShvmQSHDIvq07DbeO8bee1rvRUXNH5Ub54C66/0tvC+MbjROo0Qz7FcUfgXFYS8m7T7VNgKbmi96n61os76oVLzoSJ4s5xBaiyU22VcxoqeYntnBIo4+Stxd9PXknYibY+ModbIJACv1ZTujMLzn1U96fR0nFuL00sI7+aqw/u/WzqYT1xZA1WZn/QGJ9b85h3Jb0IpqevNfYz0A3PHvzoS0FZeFF2rhE2IrlIfFwaFfNrov433a2x79XHs4VKsXxxed+2zcOgPy9miAjU7u/0lUX7KTg3bcIVS8VQof5/rdXh3ubSUpH4134DkyPT2gxkke8N1RN2ItYzsJVGjVdezrZH5yTe0yJSLXpNr6Z2J79ma2smnDyY8je5ZSzswv2CV5okzDmYr60aDSK4+KVfWSJsAleha1BJ1EBR3ZOPA6vzsqgt70PAC/9JKB6bNoZpT8umw5KMrgrWCW1rD/KKp/um3htbR9dn1+avxNO8f1xS4aLysCNLSfrfG5P6oPF8qHi8y4eAfdc81xt908F1zZvzhW3z3tmN5jdrChfrJYZv9s1yHZg39qW5T1T+DHMpT5eOHA8I+FaPOx1qZtk2qswDt+wT9ern/0b+uA/sYTH3Eb37b4H7RpjKlLYBr58Hhb
c/1D8hvTnNQ/GFvufD8bPdNOPT7w+iAc+4b3t/gxu0B1ku4jIXpfO5FybLjeOrpN3KD2x15/bzFsR43XJ1K/VwRNvcdRD/hztYWm1OvvaRPNHC/X/uS7/+aT736dAlOKfI9z/K4deOXvsYXvjAtNlg2vyCJqswYL3aJ1NgyoYoZCMXYk4chW0GvmOve65+AbqYrI2LGsRxRTdjijuBwRyCqNInJJQRjDRgH4WfCnqME+J7MWWeuIKllyKyUzEZUNP3KHzktulVoiks9cLHxW3o+ORxZSuqIKAGFjd83DEUonpRleIw9H5wLxjfoNop4qRlCAHGG75n8VBnAuvPL7/WnUT0UM7jPu6bExg+fV/Xd8FbG+q6Lvknv9sFvwXr+r/kVXvdZWQV2x1X1ZaQjtT06UYUlLyZay0sP2U86RxFJB8orhSUtueDCwh+0QjdYq1jptisKHxoWQUmxvdV7Zf3inQx+2ZjF5plw/5PWhby3TSvffeJrks37w6wlLy/bS/mK086A2J5TBxiInfHuH4rvI0jMXN0ktZL1B/bWojWjaJSODWl9Y0M6hNnkaJGiQLp35jQUTarU2YR6M6MrdgXlsY/bmK6OlTNT8YeGhoKp0InOppcmnjnyBcx7ly6BZ/Z9eZXf2+Gre8bfJcuQwdq2TsGWDH/DtwUsVw4CurnBJGmHn64YdgJtem3lgvBbg3khFBlnR1fyV7Qj+lXVcrQ8Uo5oXNpL5BQE9sGUGr2qTG9RyOjCQ6V6v+o961qUFDhaPlTWUQ3qcKiVh7ycLZcMtoxKLRZywGAmIrGCeNSTRSyuadTz5tFQUF/4RdCMMiVFo/4kIZV+ipC55FCEiyJYyRrDKWfI8oT1CuTAS6x4MrCd6vv1zIyqtYO9biQ0EUuiK
VcRauQ/vIIFU/K8KIy5qjqsZb3UI7Gj0wMsFrUruJ+W12BdpRow/T7Wqs7KKDbWxkNyVNuVtqMrbUn6mhksryYswRf3ysUyTl0SgUBu8URAolQUz4MV5ySuEi4eFUTE2FkMw7kCHWx6tzNhH2AsZ8RwO6F7awQANaA5qyr9ttnzcJhs/Rq+ixhyPTggMJqmJQKwuA5xnmhrpSgBDfdzMfQ0PsRNBpTTNJCpNrmDG23K/VIAjlLMQFDBsFlAjtuFzLgwGgUhqDIn0jdTSL9RNk/yq7KLoYInn1Kygta2Sc11UkmmTCrX3ATFCZbAtDyg4yEfL9be3QmmdHLOjKh/PzEOxp71hZ1TcQQ5xYsy04Z1syjbJBS+9uv2AbHG2i/COcUrRZ6P63EJc+t+8bQdpqGinvhXdmGM50BX89bZ2n7z945ZIYEHJ1bBmQQ5nOTP1/REHf03oDHSv4/l32CzEcLFMnPWgjdQSEqXVFkJ90NqssVOt2r1Lg88KM0RHCtkmE+st/eTinOSypP6gs+NCo7+fNYPU9xsXLV2QykcoSu3rLHM7uzkL6Aw3L1drOH1o1i9XmZ4ONNfYH3S8W2V/3O38CEAcNngFdWi0gp+LDRGPwwV5qyuQm6IdD5frb4kLl8eg5etaKWy0VXVfsI5+t0TWLRKtgHpNQ4jC/DeTWwGPJPE15ewAgGeozGgPC/bcDgxsrkSQqcm60+VFt9A/cpKi3yBAsnCubTkuMb6iQoelWst1sfa/dF3cidtipeXStKGj5bV4S7RzXyU5J4YJ3aT0CNyhJsVoc1Au0cG9pL5qJXVQrlhs0mmMzjHJkj54VPsIkeb1RJ01ZYSm+g+abM819Lqnlr+pRqS5hBDVPZ9VhnHSAQuE4EjIFVOx2CCISWoH
DWkQ3NNYh68K3cFC7q0Nkbq0bI7UA27xeOemavLLMtFykwPqb45fBwuAVTQTq4j6oBkU0fBtnx2EwOn4HYNJmBaPpzgtEbyo8xdlR0U3l+t7x+O08+N5kp+X629qQ8RpE6sLMmGSHwb1qeO0LW3CuXT8oXK9P1bXu/fV92qXo/++XcL+ux0EccuZack3tj+WWXiisE434xq+pbYA/bD3tD8gq9TfENP7Gci++xW+KOhAZQlu72Fvbzfj7uLWZG3BAP0Ne62UzR+TCrm2wD/QJJDLjhuhoWj3gmfrKTi13cYPtPDePyvXJ8btxxeu7Bq3tnJ3y5+2m4HDCuYlK9MFOYlc1+0rZ3UX936FMcxZFdGY6paG3fRgWU/pqB3jn3R6HyMn7JAq31MNSa41k5t9tZUhy6I1MiOae0a9O25bOrvE4508CoL4i3J9QlvHxutjZE11xS3WbCerKXH1Vl63nrCaOttGqIPDoqJKhzafQf1ypQJ7Gh0JtpkRfUsn0HNbhDEhYSzl/rBDm+nYYZhkeDtJhDBMjOw2w0NO6J1NQXM20buLYXJ63/2lC3/G/t+fZhzNKnRNyBAkFxDkwCCSjUG9oRa5b7a0UzvhCihGsHg9/lvoIO2l4p1MAlT+nAe5X4t3ODxtFFKrhipLUIp7DxIJ+Gl9qt8DxUSZP5h7KNEkdSG3DpMeEbCLNSKHjOaMmzXcjjthz0XeDmOrjGq/nRa3g0IZ4ltHxQYOj41R1rEuDdYxh+i6pUsHzNLkq0Y1HTv4N2tUABUsHZw9esynHUVcPhLhqjFGVvmXgAO/1u/rUHCARJZiQgCJbobz901Ik7V9e9pcf1HavZDOhBNsKH8y3SunHQt5fCWaANFTJ5EUXlsMOLUove3hyAgf3nOgftJA
fSmsUHRcbXDLmbb0GBUXmkvo9dDhw0tX5nhlpumijSkGGH2UdgKpBCqVZKZLKEGGrQRnWzVCAf6qvd/CHd4fkMuLZpgatDqGnttV5MeqpJUZ2AJNwCXwxxT+mGKpO1bEHvmWq/3mNI+JiRF5Di9MZBGsNxUiZg8AAm9YHhAQOJprGK6nMMErLwqQORWowA7lN6vMNciGPlZqTvFsVuYnq/DCrxOZV6oFSz6FkB0A+z3Mgf2Wki8rtHEf6SKbAIFfOnppVWWYdDYF7q65cISQg/6yoEn6+YPwkN65xuJW/YbU0b0NNeB6XR4OtlX186WqIicjSi9do+k8AovnfElVTYd3dIGHw4MB0bSliWkXDaPyfZsUvEb2kEl3a/Yx1VadmWnZfIjhdQhx0kQCvwvXnwX5jw1WN+tB20OtAanr6MCP/k1eSKqzF1GkjyaINrOhatKiUJMkgh/1mLBw0CJ4NQAQHSRP+Uy3me6Sb70LY5oA8AImPaBLV5BeaHeRoF22rzo+XmLWTHbRy3/0G6knOcW0gYsDAZNpyDzSb7oze9iqAPpOTfJtY9u23G+7qeEkuI/YAI/mYgzxLkwxJh9vYC7rej5WAyo8s5hxIEmRvfiMUJN1rveHM18KGJmoZVQr+Qtd5sYkUIkuAUp5GjQ1dCDJovykEUKMM6fW97Zp4s5Ic0ib/IIfeoSLz01bLktf3mn7cWHAVAohJ5S56775o2pynknONfl6frPiEIH9EFlfkk6dGynM0LeNfm4zKbU3fWXSKmYmu5735pr1dHqXsXkyKLKxhk7PdZaPRAAh0fmBtz8rOQD5xGYo5Al2o0U+wXnIFJP5WAQOZjJfRAB6QuZLKQVYt+mTHSaQ/p3FpAXJp2aYt+RmIUQ6Q4C5QfXHIoi9
+iFSLV6PLRStprJicgSbs9VgrSEpj3DhMqyaBKs72TunMYpwYtt4QvZoGqnka/6kWEud5SccL5nB9QHyf3CMYLhSF871PrLBnWmYUlPzXQHUKEMuQAsCazA0h+NUN4drnt1xV7jSe/LPiFzbY+d3f0KLMn8wfhKJk1BJRZ3+dO9wVV77yQqkFWplrI5vbmUfxbrkQqzbnLE5cwh4mk2dKwc6Jn9+vuK80OZS8PJLZTK7DFIm5DVbTF/vTQ32JweFlKuVzObkS5CKkKtdNQR1lw9lP3Vw8Lh00KE6gYq47Jitj2hY5JSxw0z8exNEy8xSc5K2PrDpxGQwA5vUr54xG+eELEr+w4A/I+LN3kEFObUIaWqdWsv+SQoHif8tS8sLtvN/j9358YY3aWC7+5/XuvOOT0BnWH6lFGeVZF2VXajMDmwaVQWUusXndpthEjnDXBrY8tsCpivE1cpo5iPZmZKZZG2Vl/uYCsHPX4VBwSQg3Mzd+T5mhpthZvYxz8USBAH6mvmNKIHRsIbvg01QNK5FvSkJtI/RrUuVK8eQXE1TNeSaBvSySnxewJqxw96Skt6Z/C/IRmnsOmjYFg9l9JuRNg+xBThae5iJNxg5TGdRbtnQhEq4LJfz2kteiuLOWHORuVzEvsKPBkcw/+DTQQaIaEJR+UCoZSY2n9hLvudWgc0kRsb0YM3njCYx5N41qM/oW9wCxXvkRE19XaDYcxZ6EXkagIQ19ssweRNTDkuLNeUe+hQUffIHXbqe/ZkTpQkMiLcmD/Fw8DXXsLR8gaZ6x/6QDoAX9ZJXIrZQhwrVHgEKLpUwD7yX/FYzIyNAFKPE5HJc9HG8mDOC5DUrCWTiJY+GsTZDqIWeiWZq4M3mYpJvsvYqXDXbPzKShTLJHMEJ
IzaVS5diAEHfRjOXLDovuc0HHxswj7HLIohMkrIs1jKJxzdtorx8AlRnXvKhTrBh0Ewld0Edm3yrpCdK8rQfx5eAktjETHl/cqzNIyMCVT+yKRlL6phVBMSBTeY3dsOouzPI5/bHgpHMa3WCyfrk8lf9kaL5RprPrNnJOcYuaD0UUPJ399mtYzRV8ECrZfiQTSZb5ZRwRP5bqCf8hJQ2SRCQToIQ63CZ5NaqVvE5Ey4jiQ2H9IzDWPYvJvB1mvnC3SLFcDPf7TMygn5yXjXznUdSnZuPp47yYZrTWjFXt94RNpGHleCFLMRT3iakjuMN3X68jDQOJrySS6IStDFTU0g1N3OymK+Hkh3z9fjJ/RWbYmqLTayymRN2Hxmu9/HASK6Dr5uHfKFstGe1D49gKDd7MBXIhXnobV9ojxpNCHmwJmws8v/avKayMh4KimNGc+uhBnmRTYJJvMdmLhQiuS1sXaOkwd4851LxSqOfM65k7EjIxcbxAF5yL3RwdoJtAlzPRnJvNyNCshqHaDZppIJcko/9iOg5zLJhsBYuNllITas0uLpwVPYmcP9S/m4slD/lhSNITu5D2VdnTiFynheaPFB/RhtjKi9Q7NjlYfIscr2+HCg44lGph+yB/blMEdtICGzmt4a+JZikjYn7CjL5unQOARIv2wNMczMrlT3KZtHdYOywoCN6qHEwjKYM1dYixzoYZ6wEI+8N57ceanTmF5TkkIL6EmmV6zwQ01OPHFRBgqfgR5BlOY9tMbSDUAa+rumLA10cGHpuxECzRWOsfYJ0uZVi0w47Dm6eDShLq8zCiq2VAJu7bQExCJYviNwKbDDOrJur0L4hKNgeOGyG9h1C2ZFwk29DPtawLR8rH6uiBPjrnOlsoyX5LKYsne7V
KTfLl2Sw2VfG2GFzP1vpG9c6n6kvOQ9PW4kiIAC/Y4wuCDlk2krbTqg/VlSFNZk5aBeRPenKucH5xi6WdBSFpyu1dY7dCJdp6vOIEFV+O1OnRuBQjYGHym6c2WeTAu6vho5Z+mumzNvXzsKtmZCrqi5ffRnRnyHSIUI1wN2l6XgsRX/SO0I1GELL80Z+3YFSg7C8p9ABd3LG4w1mCinL5FpKC1QdIc+k8swf74CtMsVDcY6WbvSayWaj6vYFmZ9XjrdJ57CJ4fKKiJpfnY+Qw2sAzMnqS3BoxEtTZBXlUa3DgFoWMTG6jzxGGFYi6eX3C4n+4his8vcIp9gIBjxNWHiohalxw22KeWob8kFdFHY1+U70uMUodCHih2tMlCripyYdq3dVsaCRdLMmTYFQW5P765YiQ2Hb8o6Sc4Ni8MJxg+esWZ7LoliBG3OU+/Zid5cyVP74SnacAeb27VqoS/Nmo0nZlSxxM8uICM2yF8pAs2iUVcYWMiLfHeUVOuILX2aq3nhKx5j9agwqKY+TGtp1w34XO3Vnyzgtv24Z7zAojB4sg4BLd2zJIK0mMzC/eFG+WTNG4/zyu2QPBPP/m3eSu0zOgia09b78kY1OqoFIE1PphzbE+iol8kp6/NZC+Rv78qxwZ/tSKG1yVyUNMMxjoX6uoMOF0NwBS2BVFu4RqV/z3uUR0mwTv1+++m00u0ws3+RCZP/2qdpqn0bLarwCqSCWUy22+dNfoZsB1tMgUTkMk9Z6tPYD8NgjXYS7/kIanSD+puHBoc0TGBa5dckHKRITlmNyaimrEsgMyPHyC17pCFk3vX2mnalRgfuVgNm9XwmUL5mp+dM0ex/RzHxW+iClA1ow+AtVVTSBMk62qcEiDiW/HonRRNpc7Z/wAhRA
kZp8l4W9g07QhNJBbi9N9tZXLx2/lOPxp7a8LrZjTkgSkAzV2gR4Z39Wx+wdu3R2cCymow7X8GIC7G5DR2923AbnDqnHI72/Qe9vsPeB5DjiTNq36L1bKH0HczzEGiHfjlBqZsCGQjAa6nXyObhBzCjsAZs8lZPviQKzLBQ52TITS7GRb81KjCvS0CZp0subzj4lpDx2a5vAe6oTi1/a7r23EaWlAe/d4fwFHv+37Taw3Quef9vLrw3sc/r8T3DU7b0ty1YzieCdj2x+LTgI+yW//q47tgfQokkl72eYpFlw/Lx/3ff5tz37dqxqeXKLVPTUbauw5pe17t7afvfAVezpgtdO2fufFu764oGr3QsPTL2rV70iYtlNWVDUu5rcRFBUvXpVnDGb+hWZd4X8ValcmMmxDVulmUbHzmt148DVWbiaFgn7b8H0O6ufvunVM76/esHb3vXU6ff+ZNMBq1YvuOnhay/f/cfdt8nX0456bfdV5gMHytcXki753xW4akfswFVZZL9XwBCFq6/IwivslR4KFauvuHK1bEejqxUX0uCKKzo1R6N/xWr5Ty64bHAkLx2B5xvVGlzRarj7dtsqTpP+2nTbx5UjLMqtco94G1Z3xnZsUm9Vq8mcyO3l5rqBWaff1ie0MX/bESomXNHWr7ZnZPIx6qsxsJWh3mK5SE3FA1JhaoZZpYwAK1uFv2m4qq1WqWGXw3qlqj4kqYSIGSzFqNgpWS1js2Dpz37ygTm/ePLtqxf89rK9z3jqyQ98f9VqztSJr11/9BN7/PCA1Qt+9rHbZU7ehIm4+iVMyskHrloFSoeaQ5XxGUK8esFBR+F/d0lR6Q/HQzrcGlQodlbLJJgr0tCVPXD1qivi89G0ouHaRr9tFQUy0a3bIeYw
9fXfgpW73ifNe1ka+rl33j5x8e3vRUMPZeVXyTpCGXaY3xY8uP+K7z/z8jW3rl6w8fobb738931YgOveddnYESedL11Hw1Oz+opVq+KJnqb7FfE4P+uuUJNAL4vPNtTnuH8Lqi++2nj87b6smBU3mM9uef4grN255x7z7f5TvoaWHLVgRcdRt9+Dqyd+5rfBhIce5FXbeb5PKzrl/H2uv+vmb0lF7zdn9y4uPYVyd5/x/suefJM3X74eMv2MyXvNCTa074cr42uMx3U8VqE+tLWG+sBrbu88iFzd9vIw5azxBfJXd5MTxsjHEb35a53DSgdNfvIJBzdau/ijgdZ187GHsK57yk1LMNsL5NuOYV3bjjmsNz+/s6mUoLXyV8dVD9Rx1oo18QVB4J8ULKW4tkzpqXFks3x0Wzc872Nt9JLL4krsJyGBoJapV+w+T6/bSl4EvfWlH8iaK5Q684USb9gevAu7dw0IJH+mZo3IkkUVMs/3fU6ecG8/8h2r0TAh9HH+6+//nXD0effxaal5E9ei0tPV9qWdp8q5vX37gSP55bdfuj2QPqenL7+ttXczr40uynRemQXjCeXqjOeZrlRb+qs/OGFT9dI7ZUVcd8I5e9w1cj8WUfjyly655JJfHMhtquUWvOuAxyb84Q4p92hw3xc/MfRDlHv/BdmFUw76T3y9gIvtSfm6Sp4KW/R9VRrJSlfqMMuYZarIeC5oZdnuIWItVDlWuQAd4If1hH4piCdCF+8hRxd46dRLfhQmj1eoE1O9spkCB1I5/7vzOtXh+TWmqZpmrI56M/nn1GMm4XrTKrArWILU2Q54Wj65HLJ+fzO5ixrbKfiTOvYjZWNgH0GberSF3TYNLtILl5e1pC9ffWUNDBbWoK+OkMzL8ojX
pEtSGNhggPmHq7YKyAc9i5vW7cLTHNJTCPAWqVmEMYplugvBzlxm+GN5SF00IGpZJU8VjTwy5cf7xiURHsfgKc7oX6rUZwVW2sQzSeETT5tOir2g2dIxhMLNvhZQzalMefwh4f0L84TTUQbTROYJXXQ1LQyfVSS/OhugphrCZRKA2lBZCmPb8NqlUDaqESE+hIYYUPg0WNSbwY/NjEvTEC4UPk0epMXN10+6EcpSjzuLLqP798gBsMxpoVQYHTjLJAP8lpc7wcFuVcBDG95CHVgWWsMHk2mpUiIL8rh5uPLbYZ/exauWZMHagf6lyalGZV28KNmLsla57ttox0p7xarjCGLNyoyk0fRC8XjXerWEanzPmQaaPjdb0JXCqqKMBmRj5aqXS/0HK3PSD/Q8P1+W3Feyg/ekt7CX0oqMi6/7bbr3O8eQzxRWfKF+naWyh+/UoV4+kQZ6EWDeQ1sRMTiEuxnwk4MnOWYnWSBjaFMy5LToJd+RwcD7hAn2bQ9mytpK3k59uqqn/xAqYxc429G+nmWeIBrUhjtCzxiPHHQJ2dkpJUzDr1y4lF6oQqWu+Dslke6cvank6EIXEflyVSMD5QfKPS95rKJLYUEWtu26zadRtAmTpyuTbH75Imtmy0ISZZCNOgJfGyWCzZEQ6AcU0LCrjizGNG1VBgnkF+B7zeY2xysDlU+teqCPhoYgDw9pUE1IqN0cXujKZU736gi6ppKAL6NCKtDQaAo5601WPnLUQjW2mqHQ0utP9/PJehH6jhgpll2jynadLsj45lqejGJ3Fw2DiFQe8I4eVeU7ihEjTMv0QLfhaitNDSpp+ehWwbIthZagJpLPIyG1o0cKnBV2GW+SpiXgYDd83Z6wM0M96Ktd4ha2rpqGXYFHH/+8
rUbS9HnJTb4VVPVjXqrGbp2xTmXX/eSmmppEoP9LHi3plz5n2txqslBNtWwEDRtmhpmc/5HGvsmyIvud+oMO+KFGD+HZycmjFWvyfdoaZpLz6HvqA2zejbmajHHIHGFNGL+wTvG2GO7Nz4zTlph8ojrA9UvfZd3VF2qGGHlkmS7qEKZOfavPhQ79xq+ASzeJZpfkET92FrpuNYJ1KU3tjakZFEo7iYYZzZ5u1EhAB7BravEDgalY+xPTx0Pp5PdV1QItK26ZHF7VZGsp4ucTpTgr07grO2Qki5Jv1Zx7A0AWCzSfPpu+1Kp7UqM7Tbc2Dh81KinyjRqsozxYQlsMzd58JLS6Ci9TORwkjtlANM4y1sl3KTnr1uQFb5cQdm51cdFHYScxB2P9JS+HaanTRtxX+DVwNgu1WqsxsZLcUFNiKaeaWsbTcBHZRhwGctf6czDk048HupM/GCxq4xfsQtG61F+LuxFTmKpT+V40P2qCVBkKOGOpf7dR/4jUGhppc0WYRViY9nX40/IIhkyqur5mexNrd+J3WbYqUSOOEbJtmSYfnlVbZfp74faQ+ofIubsO7mZ+YUJ9Y2463UzZM0lOp9N99VTYEJIpkzqBXZBfHFrr4lQ/mR3cHOrXyuxgvf06c3Zwjf3aPztYpWyW368f2Mw9zeQSHzvymrDPh76Lu6JCF8UKwAjVUMBNaZh/5RJVsaF1dArEwzfv7OFvm/EPr7cPwyPzEktPFkHtczjGZcSdqna41Q/gzyQNh8vTG0JspYuNskTzm+RN5w9I195qktMHTh5bPiZSgXfqkbSLXYEhlc+hTF5z6KjqrpEgQTin+iENZV5lAGfa8aOLDHcEtJlNHufzhLtVvTfZs3nC8vpNGkoHwU0dMtpH3f78YZmP
ADMU2Jb5jm9wJzf8HUS22PSC9VYf7oikdOihk/lPHvbyMFluuCBl/xzytsDDGvHyFU+AqL4WkqrLneny31CynZKg/MIRlgz1heoY1GWzNcrXXfJ7mdmSYaa2vH5fzqh0k3wh5DZOiiHAi68wykBJpeoxgSUmY/gVn1Di8DdTAirS4lThe46UJoZzvN2lyF3UUWIk4gWF8ECXGtKe/EygVSSLSJfUGUElFNYiJIP1Jx9yDi7xdeQnSV8qdgpo0uLbydpRS+pQJ32EOpH6kWAt5gpaDKqPcVGDBU9+fka5xVMjlqQm2MX1bqHmy8Pk1JDzCi6M3gk0E5OKdWsEjXwkp9fQ4FNqelQG8YkF0yi9VisjUzUfQzqANDIKQXM7gVQCwHEYdWCBAUc939fumq/7uZdfW8ceGunFQkRmJul0/oNZGD5Zyxx1sr2mzRvoIp+8GYZrKs5lsmb9JCkDm85FVHpQQaPypK4sFfD2x16579ST737G+wApj10HdDSaRo+CZflxqZR65P7upQNjN18ydWwNvLFupsw785DH5qvCa8XPHp9/JTSPwrbkM5v50k8181/GTRS9acE/43+n/8MGqxt78HgWhc+McJ7rviITtdX7tPDZNy342HvetdeqSw7QqvIOOO+QTa+rDqpVYPUr/jAsbxd+ML/og9iGB/fKrpSuQU/dTJ0b2xxvKhxJ/GWq0DeW/NILjC5rRl0ghUip1Dzmt8z/3QSrxoq9VSU6y/qDHPJrKNIrv1zmJ2fCzWd9EP+LfRncyt0qJRsPLzVuUgjayYczjfakNVhmsGcJcDpeC0byypJR7Lnj+Qt3jh8d3c+bQhu8+hPO8SZA1L+MLnQgDedGPPMpYAX5l54nULf8vvHScvKmTmuxTcNwWW4ibuyf
+fEcbz1N4HPNKmPPF531LbI5heMnJGeA/XB0b4uZxVjpLhzz9XO5fOa34UUUscD/SMVBfIzduRwJPdAt1UjeQXsqpZtDFUmRWYdslkum6knVLH44Q2AfJWlOgybayaxYcJ7v89R57+zIlOybutWT9knbVBlzylwQseGR1KnGH4bnKVy1l6r9pVtDV+dp2JZBSOVY6MhoAj2Ahtonqc6B7K/c1/uUDkzyuxp5qWAf040jHR+wx4SLeueabvyeCJ88fIRgGniHNFiG+Xc1OvG8/uGDd/ZwU+/Ec81EGrn3x+yow0gd7ricKDlqprHvKvSjStaTPF+jo1BJTjVp9XO1zClHW85P1tsrGrjbS47IuDB8kVNVet9fp0cx0Hx2XSohNCNj1e1Vj7DGMAd7yZ9rNiVyHsw1M7FE5pppyjzurx/9FNfnNYkyAOeC39eoREAvcNrOMDMPo20ZjOMNgTrOKaXKy6oZEKID3g1lp8mWol+ybOFZ9LZNPXWyx8RmtB6r0AE32tfg5Dc59+h5kCJxN31qJqkvVqrZFH1MeDiiqqc049HlzSDycB7oIYLCOAFm0pHMnm7gYoIRxzyQeSXQnXISU+C2FP+b8zyzfPOvjV13UZ6MqOBYyTepFHMplgWWrGyCTvanG2EyYeH7Ggw11PPS2mIpTTSTT46zwKrT4yfjeCZ54w6a4viiadwZk637iJd3NdHNLo2alkX2JsvRIj4FeofZfYUprqiVa+LN8VfUE45KEw/+WOw+ZFl1p/NHsJ6me6X8ZDPSMOPcYJOLQ3jd0/FbXbiko33Gpe8ZS0dsueGG2q6ooDLESUcZKKYQraicECdtmhzq18aU6oQg+vHVxtLpipr3qRhbkk9urpU17wR2OHGdBl6+nIZzzSSNp+zW
j7oCxYf6y9PclIv3Y7zm7cDGBIiuoc6pnI8ks5hDdXFmY0krYAmMTUcnu3GfEWak85heittW00vFvw9FMBSOYqZVQ9HX1TrpQS2OgQm50OQ8BfCMWk2FeCYUXGSbPLjCUOmT/KO8qIayM/FnGvKKQQVg7X+pPo/lmdMty1rDm5CX5InUfpSEqwRoR/L3Nn+iAaaDjdIt5Z3JUX00yWsTgDeDVI/fet6k5V7nXH4bmiTtMRbWlm43dHOgoMCBmNmnPgKwVONjMsMrtDk9tJIhgJ8qVZnJqrpoqQMAmppKW5g9EKkN+iflNQbg5D+0bZ+UBzEldef/JC+fR2b4MpM/dKdJjssiWVURcxriDNlXQajnMUo+mQ2kMuvc4LnryU3wmqNLsnVzBM9GGCSp9NlbpFJFO5pH3xDVxlS4XYO8G9HMjizJO0HS/sMlSTeKIu8jTK6sWLyL5RB9YWPYp3AZbRkLS1haZc1YGKk0Kp1oTbtshP5JhdId5/Uu4BpmgoX04709Zbd3s/JOsiay32RzXx1N6nTk40thvC40ZazNtPDJVLHhP31luSfbJH1sZ6Csl0Z1H22n+xj8Wcxt0D1sk/5q/O9j0HAaT0GQE1K4gPr8qJmVpcCg3erQl2pm0wrcFek4oeSsLJ90ltfgrtgiZjgnFMr3PCt9BJe1lP5hYJXe89tekFXwigj59PAKqZMuuLWiViYKxDKty3D/2MZYcL7oZC48xv4wSbTwktPy7X1VvApx331lhHYtCh1igA1hC/DSkK4Qy4hzN+bjpXBcm2t6ADcPZiBIzjDJ4ZOIWGJq+fZXISrXAJTRY70oygyG4Z6R7iIF6OmyzJrJVeXiodf4EPjDcixrqtKCNsaRmvVRt14hd1F0Ii3Duyy2CcwqNp28
l9/5FDzUplqtzP70cRNh7mEV5iyb0ZZKUhb83s5dle5ryU+hkaECBMJEHwgShoxCXshNwoMw2VqzUNNwBTM2RXYl+UQv5jtE8mnLuEuNag8aZHYc9/zJwF9hBdqkKSJwqbfkJNzwNcK1bq0b3ENQEpfUtmLTSCOePB7UYx/cBk1SZNSTy+W4sprElA2cTJ3j4W5H6SFdSW4wKj4+ZQpeFkRe+J9Z6pUEGrUMAzXbxrDg3lsy5hAfTq72nXnEk++xhdpBMCxSw1Ajoy7bkJeXZNQZp2oHy1d9XiRojVIQmnZXEDMIs9xMXUrlRBgINl0+LfZKu2VDWkrSi7kSjginUMh9yAMFaFSzZR2cHFKdFiQ/h++w8K7K36krpXAwPjedsSy/WviS2yKKtrSPFFtX+KVwh2f5nNu3dFsk65DbcQZfAywZHlY+c4eBOjXysI09IOOTJleEtjKwqzN3fPVZWMFqK6SRTLjRr8dwqcpferySnEeFXfK0ev969vBXoPyvVpm1GZQVyvtyX1XoVNdCkquTQ5iDqngPkj7svkiZGgj5v5G34+Ig3TiR2fFK68F+dxDPGxe0ZKxjG/iHgwttrxS+7h6Q66m5UfmMqoIg/ix60rL1RY7WmSVNhooWXswGQXYq0YKJ5O20ZA1YaeHNTMZYcWI11lbK4nzsHBdp9aIpLJmh9eLXg2E5he785Hs9jc6k6H4lZjIYWGmSuSqUgLM8QBXYPnHdVT8NsUD7Oh1ivTBqgUWXUG+PfuLONPMbfgyn6msoDaP+CfLxpQiBFFwVFeuSPLnP6qsWUCwRLsOAy5Cy8sw0XpvW1EgFnqH8mEzTNpTIydeNxlEEyaEgQlRkHUD3jkGhb6NK8JhZd3xgpbr/pwF3GILE3mxDIuP4+8ZE
rXGzdEZJVwQfenhgYJdnjPLbvwBGUmEDOG7WO5YUPf/8+eSlZzYwVJr9YR7wo/JnLjDgaEKewcn3AoUfsrqBu36L4Zsaq2xSshGn8v8VcOfzDsVSOZy2lfzKC43Oo+3+3DZlgFCFlWOpfbqS3F9WcuXl3yB4E4fAMqE0OL5kNGq0Fd7Wb9cCw/rgaiq8EdYa+KO6Dk6i6gaybMI3Ha6KE9Igssy+FguzkpUmfBpek9titSXxWV5ZF9Ez1FdqSfBO3S8gPeWCvEZDmsPGknS1U4ziwRatBPIO8cHTkgJWka2rg6c1ytOa5Er449pgt5mq33FsOFehl7yDsq2Xh7kqTpWZSx6WN5zdWibqKADTJvlHHpwKNQQWh64ZbpMzngcKCKCkOdfxJlI/GLBUlL/yKy8w+dcvMMRxyBD00YtLtAtj7ta8bSc05gctE3rU8lsI4eV7MrBkTh0w79TT9gbIg7Kczzs3JG9nU09db5QjwizeyJAeL/lEwxrPQn5V5IbkEwzT9mxWeZtBz7NgzKbIXUcAIaarwiIXTlWYW6QmdLTyjwfKGTgVCjPmKGc/SvFbC1U2iBb3Q0UtRKFafPDo77fKMCKvj87dbNvfiuOjr/WVQQbN9ZPX6BM9ZDdB7i7G8b+0K5BVLaDOEEUXPOUjEMTGMaNfP1ax9S/w2D9jPSHQtBf/6tnZaVcWL6Lfh0ZL9WswneYlUb2FUB9+qbgrdXelBz47cCWibB7H07xxobZ41z44E8m+Wc+7rZv1cvzTgglkXK9I6sMEDbHQuLo+dUuVh2iZLqvKXD2scUY6vgNK1KjhkxMVMXzY6p5wLEMxRJ0WUCdYtwIUYemUwDPjidJwckOIGhR5wqhndwCYlnfasdRXmLQ06FadFijwKsD6gZlR
U6rQC0opypEcPuj4QHgdJedXxvFNGMA4fqeaQEzy20gHt38n426/TG5NwJvdbO3tZmtvV+MbrANYKwyEp6xiNpj4k1aDE6pCpogBooXekQwa0J0bIRyMBqTytQO1009sOW411y5b0+dsyZMZThdmqqg1B/fGb7DSY0WpFU6yhcljAXWI3sL4Yt9Yla993SzkAfT61Zl3STMLiQSzBFTAjArH6jcPonPX1Y+HyZtkWXfSEFVVT/39wcCT+CJiNXkmcnGHtiCMiz1A4/HnFrG6NsNwM2M8bJnqPs8oG4XG5JXjAbVR/AaSh9dqKRwl4MvRHM4rUCCzY0SRAIL/EmqygCMD3tnBzONlNJ/N8WhAEAFtjhc6yxKg/7rjeIPPGZL6bdi5m6bY2hWIB8D8l5iqfMOPELzrE2OawomxRnXgtm+XI3WBkirKzpqaBtKpcweBcoMgk15g6TNXDqdiSE2xPAdGUTDM0zn4QbeQvKdpVxWtYZ76mlQUaxEuG74agvkS8hRMRklXuvc0sGcY0jMleTjIpEXvoZuuXqvAWNJD3Uju5XebQs8LSzNgH1iHiHfymJz7THUA04XPuOG32yVeh0m4NNB/0sDdHhFpVL3iWWc4EUpp5sXiKBE+pRsbZJtPxeC4QPA/2EDwtlBwBoJbi8aS6V4FiQ+W/d8L7l5k/Wf+D6K5f/VLuyAQzd0euD3DUN8334aMyyYzdpMhHHt0xIV0M8z53AryLlB5y66q09QCdueVyDqRukhvX52EzfBcqdha2ZYAccG4aDEa478XKkfXOa44A5NfZzGjevl2X6T9ZXA0lHfH2pUBONu8TER0PTX/EsVy2lqNuqOM/Y5oJjDRQWxORtxQpMnejv5+1MBaOjVwMYmGURlAOTpa/rRCQE5L
zQdGNcOxD69ltMMsJRdj4RL8E9/dsAeMD+9KnnomPgFillC8Rcxaaqz+QoEXbOhnijAe9dKJOPGyH/c8hKxNdDxisBWYpK7p2Qht3RV65CapYWV8BCOzyHtYl9Hd2oAmlK9WUaKOiXiYgUJpPJ1Ki4CSiToG/IcvjYgQI4tDTNYYpIKodc7p6pksRLPLCs8mf347TBzquGWcSJ0Hx+GKl/vJr4I4XhP5UbvXIBq3xfTRPTDf6CHXfNCrrrVqsYIDXLJSWoNEmylV9NeoB+tAuJQIpjISXVWPBaxrq/TpGkMZVEjDuqVLsxom4knCSoGoQNmT0m/qawx0pQqLZ90h5PfLyZlVsp4USKppbSA8kUo2bYgMeMNWB0n8lxUCkmkMFiWIcvI4y4HvKKtzQWW6B5Oet4/5onJ7qQzUF00bFARcyqg5xwmWXBhQiCEIrg2o1jBVuWTXn0bKIs46iFXLWhkZ5Bac7pUbXjEU7zuaTsBxn3Evmt/ywlQ61ZVV8wAnSXUwxUIj1bDYwRUdzqy2Jq2hN8PrTnLOjXroTknLB3FLFdH3H82MGjLLMjy/qWgsb0R5ThUxwA/35QzYlad1Ca43RmPuu0o6rCzyKsjtrikZL/A/d1LHXWc0ZeSkMwKy6LJQFz7E1+tJWyLtBxqAbBS0XQ8yM9Xrme0dq9/S2d4JWjL5Ueg89GSR/6MqVbZ5ZMCTR41qzTwsZkrjwj8M/AB7fsMNP5oLt6dWBneeKOowk6m3/RNQMn7fSkXbPBWLDrAH/GSRedTbC1tE7bdcycmAORE+4mq6JFRcftZKzF2X78X3+fSx1jO6Z5FGMrWrYgiNC89z+ib6RVGLtJOmCmAipdclt2ueHUQ85576wKBoFg5DURjZxF1SLyTfV2LnHg1Z
NYDBU9fR3vTCGRCBJFlL01HRHOu3lgtv1mvRX5T3RLgZT8Rp40orjFFXWa3QXP5YU+70w7bIN8vxwNPPMFCbMg0cSSoL3Srbh6tsn1QjHysLe61JqTVGMa3acbynZ9u/0HJbmVNqzAORjT+sIrjm2El+GPZ51ghpVQYixapz/aDzh6zw+grrKtiptun6kjwbJj+DUyGlEeyw3nj3Fq+uMA/JXspSxQf6ho48BFgCC75sYOzC3z4S7JwRh/O33n9/7xphD+P48749VFsuu/OsP/YO3rMXlKxTV9hoIxTG8Roq9WjQtSajZ9KAaATSq07ngh1L099Y7ecejQDJI759sisvcZbySJ1YwL10sZZpzl+pPqhYL741TuWeXTYLIC2ok22ZwBzs1jRMj1aiQRnOBZexGfFgMZA7bC7SyFR+ZD7Cjf0j1Ql8svVATP5aofdTwOPrIJkoRCA7op2X6LpnjHbQH5I/vUOj8ncffL3HGxodpefJgYhXFqknP+MNyvus9GVD+ifpvum2indFfSMtmJB8US1l6jC27LimSjo2yQMFAJ+eSPtCyQWwxYxg0kszKiPWZdFRvfI1Ooq9uNG3dSo8TBoeANWFjXXqC31nzVdxSRiAy401JQhpiDGnFv9oV3V/IHwNAOqox1SbvoMw9NRv0ikyk/N9tW7q0yT7Zg2ZP21Wmc2KL7eQOWAI1WnbO6JhpZGKJe30wvp05i8e7qN1QHdxPfN4ZqlbT75qT4u/lAfHN+H8LvRhBBwUJ1JEc08lYl89EvJXvWOzFs3kyaUCs2zgheB7TCfkibd76rTvxl8kpOTAFOCIdmqEZuTJEdCR5/7x+byR/KyLwiaT+8pGXAIWy6oHLOVrSd2zMopw3sCDXjKXESMT6RMDeW2WA0Li
zThTuTw5NKVaZbp36KB1shXqusGj+yoYvcOwyC4JVN8qbB1UluXe0bQ8CD5i4ZC845nycP7FEw4aTSuDcvAfNzqqNreZ+RjiNuL8tEtitWUIeVu5ZfeRvno7BouMqQZmREEQMATF14QAavCoi5CnNg9wAWCikgfCLKZXit73d34/D2hFpQpR6H7c5gyPgP5fmqwBGtJQl5pUvW7Sxj7Gs5hFN9N5JI/yp/ZUKMBIEb6S7/qKTV0eHSxYdAijqNM4tzmc1g9Ia5CgFgDbHu1FZLNr0PUbZJCbDC4Dp58B0wOcptA6DM81qBa9inoV3Mn6/qT1UeJmH0eFr/Ll7ZYhGJ2TC6vxWws6FdpNsCg8ScUkPUlUd2jNK2+LBuRw+vfCmBI4Y4qfz6MhzCqvLw/gFOm7OCKLn2jyP3tyvh8kX64y+DIKL+chrIN8HkVjsyTfciVxP+V6b1/ooqJc8FAY793Wj+Tq6qQ0HORgX2kyb3BUFfQh5RTGPVBVLWtvzxEYzm2GodUhVdzqJjvd+5jso995oJ9/9khLv2uGRumzmJ/2opdcUYVwf1rZ1Je1go/mt6GLVYEuJl34/zh7FwDJzrJM+HznUqeqTlX31z09Mz3dncypk8mkk+nJTMI45M+wkDPa3ZN7EFC8/L+68v9i9ejanZhFTdITEkK4CBHiGiRAxGCCJppwURBdEyAiiBrwuopA2IjouhBUkMVo9n2e9/1OVU+GuP5ipqpPnct3vsv7vdfn+cKjYgBbbSt8/YVZPEj+ymE6XLAG5sZF4shV3bVL5Zp/aq6hutS9mPt7t2SqHlKoyu6lIlbXBlpDNujiPscGk/RPsg/+oK2JGt015K0MusgNsRoEi/rgmXCtw+bAk0WheJZCMsp9O1ZFUWvwFBsi
ptfasM7Wys4Pj5T4npkx9XteT40QEw+6WnrMEECJYxsUplze7S1JmcOSy1THhHxUzS9jqVTJcgjcY0CUmLxEhB1yIzWFT9sF3431aQ8r94erPAhPlWL0zAICEy8FLs2OiOs2QEhofbnlBicKXXGwdNLJ9X/9hHZ8ajfmPSt6rCKWbHaupGJA+zilnZTSfdUjS6OrzVT8/TY0AzldUVdhM64xobs9LDuXziPxlj3Y1oEgGcZFVQ/f+sbO8LjTstKM2hHxidXymmDWExAcW6RI6Wk9qF4+6ANLth90pBOaFtoFd25WJhfzfhHQsgqqlXIRWRHTYVl8E+SKWla9xqDlDMl0ZmQibdS5UwRUOpijCntDo4mOGYXnJ8JoNbpyiGd0OTMVCyj176BFRvRoaV6sKDtdmc2FudYZVWekClPW1W/4ZFgWomq7xkxyxWnUi2VENaeWFS4oHD7gf1qMjve76BTwXa6eGk708lYkelOWtuPEtQ0yNPWvaDGR+Xsmad6N/pDb3pb2kRL6p4kCM2hCHo9T5/avw1aFEGBI2zb/zvgNZCL4d8XNn9Qh/Hu1wIbxo308sq8oROQ/j+92rvOmeZtG4z8MFLkDzmNfDzmIpqjtUUmHbGpfHG7CRRDLSf3Pv8UVkWjAKAnh1Le8HjlwL3ch2pdD//+/7ik+blEz8LxpVXAoGcaH4eZoDNmMpEkDVESDNKBXJarJJCzZpdAXrXJtsjB03eTaemEdy4wETTLa12zQipG7NGg9wC+jfVe54NHccjWVvGvp8XGnuJI66lpxDModMg1UOVNUnUimpgYXSip0heUBQNZeox4t6S1kxIvFtnYtg6XvjjUM/IRTBxKzq/7Oqbz5Aj6Vp3IZonSEC0K7bkAUJwov/UpstojJQcjE
ahhusfGvobzEvz3RoJSlTnVEEx9AOYGcJgPtsQ28OtQFY32ClyQFF0jKi5HHUshuMPoTsrFNMzdVYuwvoFhCpt3HOpXzj6fMbhxAnSDsMZLCWgABFJ2xpQabvA68kGKQsF0Qc8t2X//RjqJ3+Pe2sE6fcFrbHYIG0uknDYOM5NgYxEjpKqCeXqtKvPb9NRgIDEBUHKOGgglxfxXfU2E/l8uAqzCPmQ81J714Xt7k75wlSEt3wMGcBE+h/wKkfHFv4XIa1UPgjY3SAgg3GTOv3lkmOs5pjK4yXhMN4e5HUqMv4maX0Pi/XIGImGC4KrrkbY+k+A+T+wZOWHDgEP4eFjWjRYndgli5ikUJe8U2ohk6nqN6ZpipzZMSrlRWaqHRSWyTFVOsqF3J+X3VjvRvj78Lyw0mhpa+o+aLJ/Udj+gWR9qyG9YtJbwmvYqFo0NxJFqGLa8pyG0tB2jDBXpx6oc+kg7p2itZVWQh6UTk9+3SD7c3/aCdEHNRY0r5lUBq7o3wDxGo0nAVkUkya3ilIZrmNag8a30UL4e8ipnwQ7P27IVjrJH63keU+29Fv2tazp3SuDv1B81uiMb6oBnofgudxX7EIX4Ru0x/rdp6z7vDPXHqHd/wnqUbhq6N65etc3bRqTk2jTKFICCq5TeeRltHJuX4zpKzkJDk2dPnlc4BnVcZ51Vm8ypmpsH/n3nF1IWnz5/mPRWoczRlslNMmez/dMpk/6dTJvsGUyb7BlPmVC2Hhx2uk7BOFH5Jo54ycvX7HhElPI43bXiw39Huv6aiUMZhyFHuanFAlii01k5NNgVcaMqxDwPztt5NZCfg1+iT9sLCvvYHqngNGx0idtes1c8dMv6Jxi+E2tckdKoGkqwHUa5TJtdUOdskx5CnoG2y
jDU6U1UM74JNeu0abaPdq/PXDELNLRO7oP9yyq4wx+G0azU1EWchxyiV3Txnv3N64O5wcaXWv/ayEd+SQaTKekCjwepKm9UrQn8UxbaojENlh/l4Cm9Fm8g+gn2AA5F/nmxd/kfky9/ExU914s5mfIMWLTRpfm1NvDIclIhpPQWch63VkD48e0xDD+7sZLbqQ+VJccpCJcb2gsIylGX/+SnrXEuNU6iG3t4ffcnB5oIKS6IGAt8j+4QQCXL6PH4q2xqDaxEqA9i3YLxI5buGNDO1UTImO6sqtV9GUW/X4JzCkLO85ZJ7CSLjYh78a8JgmgbrRLfG74wbNWe83THshxcs07MT/62kM9DzE70fQm1wZ5cthKheE7MxDCg9xeCatqk86a56D3JAxlBTtGJNmTHb9M8qigAiotBfsRRb4LJwSknWOju5AB3eYoIBEA1h9R0iH9FYnzjl5syGVw46yD1kjYOsQkfs1znMCa2d4nmXFxdGS5pEmjKfa6nqwKyUF6/6HM1q4kVlv5x4gdhKa4AOnWeRdmY8lkuExKXNKBK2q89uMbOuXhgy2omUBPyzNPRfpTa7YJmmfCybLjpbQBfZ1Kb8m224ouxs9BN9FB9KIbTE/CR50meZFi8PW7L0uexKMVEYf98KddnpU3UTDZqN9dL/qvey2X6TiUv9o2yOtON6sTS789cx9CN9XBCUkhQpfP5Cj/Z5Ztg+hjdU5jKssKeZAYmVgguoFYNIUl/02ckFgPiFuqov/XzNSs8LrLue6Ma4mQZEdavIDXjiIsUcHVbMcYXDOF+KnFpGiv8tL/KjDWRCWUPJHmo7wvosi8SS+MoqukT7XwbQ3xkrsmlk9RyR6r/0SuMhkT6kveUhkT2k3TyE8Clwc8pt5msK1ZV5
gxA/qFG9q7aaZApbkJSRedZ8/Y+QuunQvzk2UAxjWA6h3YQI5lGTmvmfm9xrzceNUdr/W7vX6xtnrMp8W/1EZAi5Uf0vvx35n3TGEK107hkDYyK+FYgiZCDe/SwxGMYrvBk8TENK5aeSuNXE0U22LgRgl55+gKcVg+wBV6MJIPlRh2llyClt9TCmVesKdcmo+A9xFgISqdinMyweVtkSsz45HJkKndGY92Q4qGvBnA9XAAie+QzsvhQuGrsCmdYYQK3kakPEOS0X61XJMU2KgPLUKrO1S8x1hmQjjMKwUt+J/33LmHCWAMlAGbP0VPFoDS2ipiRWIUCRccu2SiUSFjHM7Y9G3xp0atQZVw6tj7X1TkHLflSfsqjhzTad1bp/L2piJcG+9Z76ThobWSsVZZjNt4CIPqWBKU2DV+XHT4XzhUw40W/AoQX/+0PaqvQkxK9kDPEr3Yr4ldx33dH4euPlcGNZLXKoQVpYsUqJiLEpZ8TjRrgpd7meShQBxK4v/DpPHaomk8IdwYKqqHip6GTJDdJj3SEKVwxDLDv6vG9jEiZaeRR4a9JVgCFMzosipNoamXHr6FPRTWV2S5lfh4qoo/KR8eC3KYx1mfNR8Ct8m0s2A9vLzfEV5jO9FfJ39jii2z1SB8lcsWrlysjU20SZKIA/MwazzAVwW1zczgoPp5hNTVm086/rVrFm3pKabTG+gH75C5igWbOjS3/JXBmSCZFX8C1lOJPVX48TNI2//IfmZqjzcRq5aWHWII5iIEq/hw6H6z0tnsM8Hf9pzPZHH1bwpGjZ8JOWN1QXQLbPT2oCBl7etiBXfKQ17jFvCh4bpGHbxzUjNwJD8ZqlF8KtnNzvjwZQ9AxGDLoRu3hC57BWVXXLYJO3VIGEV3NA28Mq
gIlMlFvFI8kD8sCF25ObENMJLtay8P8IvlwtNLO0j4SwTbLiL9tQIL+O5iSo+5byM1YMflJLqNWRqF87C3BwiRV4tLnLKfxemQxI/9HTYqdx7D70Y+y/6OppWVNsy6hYpsmZT0JL4B78ohtHwrP38xpujNUY6MGKo9XVpU/OeksVd3y0jcWGYpamCVH2c219rnWGgRLKWtM2nHGFO2yvsMAt9FAeKIqssk5f253UU3oWB+5p3XVSV429IhaWrSmQm1kRJBvckUWWZKF2zpH9q+wCgQVynaXebSuRZECZ8VCtnmzb4/jBWQEkNMaGw9TQwkf8qZldKXdRWqAYBbJWf9Hi2Bp60FeLm1fzZpXXgSYe52K0dQ7pYQt5NalBu5oy2BFqgiJdfjSJk83UduWcopsiB+vmqNglRzeBTzQ/QM2406RThOUAgsGpFF+pxSPgPWirmlhxI8/PTtqDPktTU+idstL6N5TFdWJG5UyAshKt+EqrKupH41LNntYbdNW6gdm5ppTq6iwtC9sWOnW8BruJd2sjHa4N6kBW0JF4V6nsWH/dsVaCgCDFjoBWVl1RY7vXy1si+5G36YhAqDcxL63iUlQ2kCaEhQogjEHa5MvStjL+AT2XQbiH7ASUsm6wboOX6SqloZTWN1yyoSBg0qucl6I+RgYSgpRKZl937N0j2gMA7bxQiRcVnjPXffDlyViiYoZxh2S9ihg0Ib33S86qMC5QPEMR+UFPTLV3HdKTiZUGUAn56xj+uQxlvZjMfwaEmvqPIpB9F7RcsJzhiEJ9TSHK61VWtaPXDWnS5iVVgdYGV4B0BwWqiaxRTVjJEsZFFqsOLyakxM91oRtpqoSy4ymmjqHC4f00ugscy6vLlJFvldtKdZiqbTMSkARNpTS5
SoPrKvbljK7/miiWTAUC/9cm73aV6iIvBkAiUIc615cd7UlMlxfX0ZZ6m+dFowVixZR4tdJtKGA8CqKM9WvtGBA0Nank57q26e21rN6rKncVaheIKeyuR8rMnWK6yGK8rnQ3FC8ivxQNe93/203KLEVRclFI24jGIO6cJuuwvu8sVBafNa5CpMWzzeVuAIQs2p/VlI6Fxs1Cpj2rxl9jDlPxwThuWwbADAz2l45Vm7XUba3uhRieARdKg16C2oj6ICrUEYFjwLHNMhX/aEpvQcxsvzK7QgbQzkUrFgIoy6g8DZibsabCYerRP7hsPUCb7a0PRbShRa1aUYGzQzSSuxmIhtjcLPyX2xXCbbheK5dnB5rbmLKu0H0TdCYklh5Nr7tBREni35lUqSpGxyqrkr5XhAfSfJOGP4SnhLvx5EYBk1u8qaV60rmaT6csW1cujxVQKLWmf8qNicfivU7E9thaR48CXxNZYmV033UvVu3ff4kcdpm6cx0LYeX+w0FLo3Q0wwJFPBNFU8wfq7TwAeYhhXe0R1OItef/HVshyhMVeraglctCXn0EDbh7hv5594k6DOPNFkjxmYwV0EFYqrIW1296917l8A1iClFAwLq6JHG0XD+H9I9TMyvVX4zWJoq01+tlvZbLe53IsBjqA0Z0wj8+FyHvp9/vp7xhtSL/nLWyQRf1p8Tc7YWqsx6pXbItLevT/BQZ7f9rFyguX0vW6xMPJGCX6l28ofmBLd6GX/P6K/oVm41cEdkV77PUH3m5a+TQ88QWqZ/K1xl/guCqezK8/dCQuiV/9UgTjjZ08Q2WPAiVSVkekU257uMbqJSVubxlNO5GmRwZO7LTdOnmlUQ1TNWpvD9KiOr4UJ1fW3fWRXzVk+s4HEvDR4ejYZ1e
s6F0PpH6cwxmmdBOgNVRxNJ0WLXggmF3NBGwZKjGINF6ZVi18AX16Yl+0xtAUidDAovzirq7Mq9JWpgEZIGqk+Zh8hzsroYUyPP/1a3X99qJaYC30Hj7aJ5RBw5pr+GAJuhJ6yNtvXqQssCurArU37aQQ6Pp7HY/pJHRM5YNi+/ZWqPWvnIcEtK/Mp1Dv56x3BxFxw+tDhxmacmdXYP7o/SpiDgG+OXrCXnsTrEOInoFtMS1s1ZnanO7+jEAEadZi8lTX5JlhM3vgBbNfpAueVeXq/28kacdEpPBT3aA4rQ+ZxXsVdLTyG6IpfdVL1IOveaZerLs1AoswvDpOSv9rcQxafOIGGMfJ03LGahPMcQ0iYj+yrlSxDGdhXpnBOubAcc9KuJRypU67iv9TvMiipaCC+6SC1J7JFYKD/6sHEz4XrxhEsRPoo8gSnXKc+PKPQR9EgGW17iL4R6XR4lWX+eX9hOlpbvJrfeJcskbvk0aopM2tNeFJ60oRAJ/+IAzSLa4/i3NSY4Z30uGAdhIBPBqeJdFm1t3Gjo+5u6diQYMZmU3f1dsVa0vZOKmgv+eAd+2YgcaDLBmMUSaaG/IXpyb9ntaNdx9sRUA1jJ2N2bccRpgWuw29NTJnLj/uqMxtxwdE+46/BG6EQhj6MLTR7XuGdaVTOWEZjKGP75B9wMtl66TjYrCN7V61ORypWvi6r7rLfxE+s84Jo5TaPfmZ/PYJNqFbqM66eqYx+NTHM8gWk4+OAbHEl6ZKCzppfPEj5tTgy25tB83r52ELVxeGM03Px725+T+64rqlJ3CKZNeNLoY2sD45c0NcKk8EVl9TLoIIOSaXMMtjUWnZ2Gly3a3SiDQkwYtue6FNmgJBy17pkH7lNb42fUn/UroB02lPeXv
9VlW6tc0gQ3ImwbkbIAGJ/1vcq9za1vpt4p/zIMH+VGnuosWXcwMWpZwmwKL6v8zv0r9wTuJznoSQPvJctMC7rmC6070I1GtklQkZivL84Ixrpl+V0T/d2Az5l8d8o/95174lZwA8rc0O9W8p1QRHfvIz8kpodr1fuKmovigHfCJICgZ5OZpZXKf/zWHyFGLXpDZoX8jouotMqXBrafxltlKrNVuiTvOi33cgXG7f7VCxeQYDTKzehIKxDYriTaaRYPHr8m2lhVNQ1uK3ctm4Jh03HMgKlt6Bqzn+1GI2kIyCc4igMSIubp9pfq3mqJ3sQF0C00QuVzT13kqZRYSkS2S+qlIs95bOn0CNCaB/p+aDL8hFxHQwyesBFf+al1bP4S/IrOb7ZKnklNeE/Oa3rX1Z/Uau8PolhEErt1EtnQtdjvpJgkvm762fuKUN2meMX7XFCY9vAlDdLdxa8vLZqOX3cIiiB+1khb6dVRnMgQtaq9WNQbuQgUGhD2EgRGdQ0bqUw5aH/4eQO25yzWgyEySFTXiThIoHo7vcAoCMQuxCEhLztdF+Xg8Qi0J4pPnDxkvq+/AbThuFRGUWdEc+RMx5g0mVJ/ROltA8hibv5pBpdZCBD5F/6vMcfMH6ugyVmem+5K2/04WAfrvVlVqtFaRvOz/X+gKjzIR7D6AqBiKOvO0PxyLOWnQymdwkCJ6V+HUoz5FxCrTQqu8fuJtFOTMLgi+LxFK/saM0R78xop0qkKhHbEVCZ+pePmX9Im4S6cJSw6+WzMf7HTY8G+NsU1+tFBgOTHL2upNq/8mvzIgGmQByaFN4pmqu7zll5ghTYBcld1hlQ5Xx3/9xjIshFtatnNNrlcdkWORSrIsm+h22jrR4I6TW9duFWkDfe2Q8Ig+
u4V3oKjiELdMfWMwBd168bzW28OJ3OUF6pXJBsQ9uHCtvhY82ZCVeR1fPrp9r7m9iIb9iOjnJOAde3zLHDw4KSvFQkFt3MHVU9wDZf3117jH0YrQn/BNSwjSy/udpzfuga9oBwEprYD0zkO4gHcvTmoheRHhKh9vV5PlUJ9LA0EFeafOVvoKlBB64eK+tShDIFT2BoZM5cRVu/7g6ka/HW5Aqye+VLrU7lFZQdZfRSK4O8AwEnOKwr7RPUYDkTcNd0FvaV5c3k6UAEx/XNyp26tKgok+anHy4FqV2RFPLRvlh9+rFdXsrano6UiTMU8+KEqHPbaMr9zoF/UT28Zep+N/t8PKsq+oaVWLxIiv7PeQgTT0X2yJYtxDAzur/aLxpTPfW/5qY/PA8miriC7Ae8NNDBaGDsoogmEDmjffWs23gKaYBzJQ6UlNBwiLUjkomjvoomTthPTSxeO/aZ4uYfds4CfX62Kt/olL+9HYHYiSWeb+lVmV0fzSBOcxm4gREbe+ti4XpCGmGAbJjTfOjTUuaxrn2Dh38Zbf6E4VbeqVGZG20lKTbJIipMSw26hnRZyXAHVUfJsyuzRgjORqXsmM/tFL+2qWyZSUfx+JWHYj386leYM5zeoLe20S1HT6CVUzpuppAkiJOZljCes9w9BxkHgXpQ8dHbTLY/6Fmi3EVkRT51SjdlXvEyM3IhtBjhxoWHaZyoXR7dNCu3moT5nXoGBG2aZncO60Q9DkVanrsqyTfKYnQ88YNH/g9JKd7NEWjkz3NUEMpadV5n/bWVplfeL1qYHN7am6PywPJFHLH380Bc45A0vwDO4Z+mdVrQC2HiEKdnNcFaybYU7lGBIWgm8W+TDUTwSflN0VfcA5xnDLk46pKAZyhNqtblmgVDli
8X7r4nlmCaubZWRWZQo35J/oMKJRP6GNVTz1MrtYPShEu2CArWytkHhMfruyTDaUzQDPy/3jnZHaScDRZXnSX4m8kN17dV1PZRcc8/83EwNbK82hC4BvU47/safpMORXXAPs64A/HzX485Hhzy9oyuJBRc7bpmwt/pEWgR+Zp6hZL6EI46CCAhHG42st5Cah1usGzeLzlbuqH6zme4bm6PiMTNq/iFR0Lvn/pyiuiF2TR+gU4tBQvh2hN/yzGWoWZW9RlIkfI5CH4Z0z8ef6MdaCzXuKefMOq0e7pxAg5gr+lcx1DGY5DkHyXHML4N9TshR+lPoxqx9eu6VHQAP6bTGf9Pusv9wmi7+hah2Ob2WYXlbChdHbteS1pUpey7+KsC5a76kRhhbz6JDGID+/2RVMTF0YAgbVdNmMMeXAmaM5nQ1UL+TcJzVhxUBqekQiZUh2uaG2InTIT2W0emoNL8eGvT+L3WP0P/8LWjCOX0QZ/cOuje0nnR6KeAgldh0ipPJoiDgv6GxXRHV0jj9eO7WKfJWBKy1bRsodthIS7SUovYDnNsloEyC+4UZF0Ax1MShhz/dj+L4abWaOAT3vs1q6JMLy2wF1iAJOT4YDaQGZDdQ4Y67oQIn0pIFvJmsa/8Cb+K9qHhZS2NyyLUsWg5aEOVU4SHcYDCEUrbiyyhSk66uub3HE9tj3Hp5h31P5bvQJBNNQ3EfiaFwPwboY/KexZrQlxTdhEZiV2r4+fPuRF1u6Ln5zN1bu+vf7X1bWGH5ZNZRaopI0eSaGHjTeuxrigPE02cDqSW8/BwGv98TFxazugIF0t1O6kD+iufRxFiLzDreKgfQ7ThOtb401pZjTn8yg9as7BIgstkeW8OKOIo009r/s5oriK1vwLlWIW6d9
F/wUarnYzPyAY26PI4fKDCs0W0bm6Albuxpy0Q+V9FXuJBDVzkKBIhVZdBDr1pbRC3FjQrzMOc3ei48p+pECdTJYqCKb/zvhuTqAwmd0SPqD2m6Uf04z9Vt+H+00YhgQzPRz+SBu8r/iYlbz+dRvNWuByGS2KKYjBZsFuvY7Ucz2g8UFWH+vnl2Rf/8Z/H2rG41DnMxu31JFKRFecaURxh+OLyuK/xLH7ga3qeXoSV2uKxzpvS7cgVBz/2AF4Cdulklxw9FI81vrdwcsFT2HUASULQp1539a+u/mQVwEFM6TjltUewTinwTuAU0f0zvP+Ffl46fPGEKo3OemONzfvHT1O92IuRB5Ww0EkSOqbxuXhD968sfNzV+L/uXyF28HKJBd9AzXxRXQUu7zD7l6sIZOe7h4uY9P2ywsTji5JyCERIOdKnql/Tv3R1eRjR6tOOCiarZ+nuiv9U1J/XKZc/VNXlSlXXL7J5LhYEHhN7fr2w9Ow6dbH5wuPz8aDQe7FdYYVJAI8s/h068PyqOb5ez91Vm3HN18xeDsMr1/sCSyptvEMTYbO7bLVPHyzPLs79woF8ulb+PALl6FfztwHZ5z8+AcKG0d/PpCVRFmy8V7LJVJjpd9MXY7ynrBYTqRwSezimOnQdnA3Z+/0WcYYk5Two6404vyHLRur27tcq6H6EbYdvpoNNgj4n1Peda30sd15lFX7rml2ncTcy/LHeWee0g6gVpA/wZXjech34vwS8QhzrGip+Hx311Ol/m5riz3lrtkkd2WK8Jy+4DrVT1NXe4ccEtIn7HcqP4K3dDxNQNvBrkodB6V3IeGLDWKmN7fq1+ucwh3Z/qIJWKyCtf/PExHgJ37z8UkmjPYcYIeF9Iv+24enFmUe4666wZ7KLQn
yzNRuNnB7kikzj5SnAHPu67pbKLN4nkyiV5Qe1hCi/cMcumwMwGEUE4iCWgvz+KLnFnx3mfKi++59R6aToVCo8uOjV0bSWE6h/oUQgMvfZ3ffwvvlzNqLDsLOqjN6sYYw+IOxQQ288g1knGYQj9uYzdQke6HAZrAk3qjYZH/FahftmHpYUi2iUq3GlCmFrkwonIKJF69cgIfU1dLT8Tg/ci576blFApsCuBHrF+90ncaG6VRwbHoEKVnXfMCYd61ULMQlWfejJRQ7SK5D3t7L6fWzdVe9LqOwzh0aE5jRSsL8BCR3ygd0fo6PaCa2IBoASUMh15ZAEQuXe8jgs8qbxw5jKUwEDPggDtfJpV8HCoGA3n84i3SHKggbBn6fUr+m5f/tmllRjlY1RfXIvcDbrbqIxjL7+cii2MXJ2bV05pRdPoEhiRnHxCT60SyDtd1QhcMe6kP22CmxBANJmR0cw71DMIXPU3jDzX7mLQTRDkB2DmKWpaZrQWLvsdcDsx21qQS8rvK5UYFRL20olyZf3jAPxfKtlLZrQ96Jnc4RGTbkHtdQXuqf7E0QLoYDUM5Qe/4EJwhk2y+K/hTXt+wKn8WJidSLXdpQWB8Z1XBySJLK8z3IC6qiWF1BrpmBiKDhfyw7U63en+56eYVXGL90Xylgdu3+ZrIW/VlxvJbvbmqGGh9xYdoGzx/Oe3fmInowJMGM5ojX86IIMBnAVip9hjuuclD5spBJMrTTysr5Dds44hvk6GYv5qZaxPldus9zPhOwV9HB0Xi9K4ezIu46cEqshm/92bmbYfTYiWkwAxa7QNQpUP2qhPlxuF4EWBTU3ixlfnBlIlckU6YMiafaKKqgIKVryXIelQk/LcipD0r66bTSDGMlUjNK1Fp0caA4RF4
G6KN6RTAaBfAyMBms//maj83hWfeAeTAQrMLUNzK9lyde5WWi/hfdzo0e8tzef4zSVpdvN2iXMQvi8xXewo4+l1tpzTirKPxC/qicsoXd73sqSJHjm6yGuuseygmtDhmUjWz/KHi1xLRSFWefV99j8bO/Z92aKxG/m/JaJooaJEfGKHujPGOx8anlND3QWeH/1kjfU4DDrRSQG8JZRAhWbnqbk3JMwg6rb9DVOPeZMTD1WS2a164Atk0Fu4+xrMtQ+2uxCg336cJCCNGDSZoZyESVbM6OlOGoippCjpZN6Hok+MRl0wUW33AA+EBr0U4dZzjV0GNq9j/hqI7vL9ll9wcLon8653SafvXQcn+Y3dh9H3Gtgp1c984Px/dMbHBLvy+nrk/ep/99tkYuXmR/FP8z8LNbI6jUDAxl4mU9bNEdYw1O6pV79foLtaPlzf6ilP/HvG5fzewBimGQKdRBTVr/irsh0YQ1msIwpSw2GLu0erV2HZILtHHM9qDaSXBUzAcZPlZ/D5St01S9pT+LAIvOwVzS+wUdVcTG7uFhx1C+K4R6f2VIbIFR/R40GfGTzL0GJ6reVTOfywms2gIHGLaRyHdtU9MPNPW5Y8Z5WgCuiVRVvrAoZdXmITH4eezgTcXQsNFBUnLU7mDyflgDevWcqacNqE8DV3UOzcAxAB6xdYymMEixNYJQKaZskCvdOmxmhlMFSJ12lCiyYC2g5ut9g66rUQ63tPefVvz2jvKbVhc0FOwjewcVrM4YZcCf+blLv/tIi9mjdqLydnoMyzjctsRpLRMLRsy6fZSrsad5ZK2aD4B9a7pzQnZK55bTslNJsop/9Mx3wGugxkg2KCITaX2j1iZ3Y/I0YhOilI1WutvfmsPouDWn+CN/Hmo1YTo
wH63rPA2B8vcf6Gruxi+cablJ6uIObpdXY1tqAh5yRckXeL4HCqL+pC9DLvZRq0DlJuaCwZZ8oCTPFK1RzNBttFJls0toA+6/rzeaMbYRZgdPX+b4yxvHZt/+k2KcrreUyOm6ut0ZaXK53lTuHDBX9bDCJPTD8Rli1iMx2jm4AHPQdVAF8iHMUC8fMFpKcpoE+2U6+XQbbyW1QK8QdXlOBwziSGHLqtay+ZgQM/MHL/fvy4PQFctBQCpFKC4VRaaZkLH4GUakcQ3UALKvnJWvbfMsRsD+l6UNM7+41i1onauSq8lTAjojk9k6cmTV7qa4RNDUZFbYkyA7lN66pWITBd+ry7C9hgsEzZus+6wDzqC/kyDWjOFYucXC+xF0/Wz5PvSnCYbaq3/1IWR10oVFVQBAKAnHxOKS2FASZpW/wERxh5fQD+0ZSEkGrruHRBZeXMJ5X+6/hetiYQQ9IuaAkQ+aBUYZRtYProLW4XSVfujc2pKIwcOn/a6Uh1AigGk+EaFT4dTeFadTmnwPbG4faYhrW7YuZQn78b4SLRLkSuoCBMYYsSIUxFzSeYdtF/E3x9GPeQVqXlLsY1Tq830udk4G451khMNl3GoDMvSYgxtFimNn81s9H99Kjnijo3ov5m9/MO8t383XO6JPP6GFcOz46lyHP3dIrEDdl5RiRVU58IIhTTUEgwPyJn39lHR2ZgnifpW2ZTfnCndmuYKPRmfxD2oQEAg7GPQ4l58BkgvJ1o0QK5rVpdpgVoMDKlIKybTig7rEc9aXmaAkG9bUnuOVrWZn151lLlSJLQ+qElRz8rOEPfxWvGEaontpHHiaB0ic1Ogh+g1EstpOZepOQvkESlblwEVCqVEHIZQg1pqcRDT9AMceY9getKhd2b6ri3W
YNbvfpOzJFYmaGECSJ9+IjXmBEvkX8DdYy0KeYa7x7x7w8TnimFTs8wylHizfvtZDCtUoGVBRuL9p5MbGl8fXKwfPEf5oguFkDGUqdsPgdFEB7/+uiaaK92l/0wcMspvJCmHgnCqv+OAu8MBzRLI3oozWZPKZmX+SiI8x+C8B+bFbT8VY7AUHEAuu03zl4neA487lSDQyiweH5KqHEcRkIUO+PI88GYXf5+5wuZaNoKMyI4yoYYfsygtpkSDev7UU86gHKTj5Y8r5unNwSDIDlIMGOHHPpaUhdb2hZBfT10jE2WB6RqP64adsmeoQIuYMJ1Br+AkpX7Kg6NCux40sHYJD0Xv+FC5OMbr/ybKDpX+LqY+NIju/qhDLCR54a46ufRWmnHwOiwmjsBzNFfjXia8pnBpJuuKEL9EgG24HGWxYQtEeZYbfa//4qsQ97k6WZuW6Q6gJZjIVulnvTTTsElTnCdvIi+g2ByKd03mRMxF8J/6j+d0TuT+u7Tep8PEapCdPvJyx3nkL4Rfm+RoBvqg1VGzWDmvckrIlKITlJRQBg7MgyfayqPo/MGqjyVd9jU5G715uYp5VQPTkM2LvMWhpiVZRJ1JJ33FyKgvXJlXZ3ekSEqp8kUsGYfSkh5tS9O/NiGL40IIXH+XnZNeLCIL/ItLQ/9nat+0dPuQD39fjOreLuBgT/EOW99ZNJ53yj/U28AEhvJW2eXJ89bhHLnZWQUSHfb3KgVax6BaYMWjixfNl/6PMU1HA4GsOyuB2+4a1g0cjq9REfMkQFzx5WtxQxJxqrvqzncN4gGO5GEG5+l/kGFkYyhjnLr1dCg/Te/562htog8YZOfiOHZZ3opCBm1Wn7c20Y1dnif8P86m+93aRKfdTlv4v3ZGL1yL3j+j
O+4z1SPtp8rJqDI0WzRQbed/LuNPqW6is81RTb3ELxZC8IZMip9SMhGlYKTTJ8X1fmSWYx7X27iHtibtYpjNtvv9rGssfmx6+9Y4uQJTm/dvJx607sxvz9S4T2sSW63D+jnhVgPob8bDsR6OaTk5FtstrcyjaVt/LrOtd1knYpLT0wcE4fnbbtzfTG7Q+iNGJPw3D7qB63BCuQ5JZDAK9VoXWw0b7DiUjEWEZOnYjowUoZAMAWTNMgf3XzvskpG/hTtpCyyhZWfVikrAnjJombk5xl6Jgo2HSnmNctUeiiceUlqEtO6sq0nzHP3Yox8la5bV3skb3GmWSPfgAzbmBtItL5DKvUKBbJ9vMM1y4YGn23N6lcln6TUB3NIPSfIZscRBqyHbDTM3Lffn+MurKX8P1KMp/C0WKKE5/QMY6r62yssBRgauoOkKwmOEmCZwSf35yP+GKyd5le7AUf17d8gR/x8h9Y8PlA23xS1gjLW3CzLcWFl7WSPvSLmK1adwPurjhcl0xcZySGFo+d+PB+36w3Trl74ZJ2wJHd3KO/DIV1eoZyKVkVY1lTvBQyJBPxhdQrn+1bh+ONI5Hl+8gYRpHVVXjNzLPXRu6+hm2b//lsEMygAvHvQwGIrxKibQMlCW1epgzAAe8ap1idzsuZcaBu4eCrEevNX0mx8jgmkfGgE86suKTNM5GlzlnXJah9wEQq/syFsjbhM8hbl/f8wK2RZCPE4RmqCQGVtlDp09pTXtaE2r07bVOG0VRLF536PSoPtvqbaX2yw4Rc0RNdJi/bdo3m8rt9882BaEuaqZuRydeQXdiDYtOjIRCk4EZeL+ZUwEZeLuykyRKVMA53eKHH6yAb/P0fEhUzSQkIzY/1pkuubjw0Tsyg1a/h1FoTOr
rTMLedj5KadXR6dXm0gtBe0zHV6lLIltlIMs1t4Odb7qTfx1KH+oY9QZOMPw+CUYsk3aslFT0lpnqnaITniX42yQ6aLV3y2lV7qLarKJKKNnO8Xbaq7vhL9bhojo3OGlZWBxkzoeMIkwlblXZ2v19ZhoWp8cnAu1FmiGXE/UzyI5qhnPcQkm2sEEDk1qNWZeXDNiXRcNtK1ZE9IV749DHnIs3wsCd8b+h2UhKfYL8i6RJIYYyg3gf4+M2Oo4kGUu023E1jxI4J0sHSw/aF7FZ+ImAYIw1+OUsrJDK8QQtuB9TKpT3gWxJPw7At6YctXp33FIBT60EuDceLZYKz+XGYlx2NXT+q1OM4LvY8EXvbZM/C036r+J7NAM/IhaVlehtJUORZHqL1So9pTQwijnJMUzkbnayO4lkhfGpW9k37wX0QZjEn6nVFQXNWMyExVkhQrVLzGem/v3JmGtAndICXzIIxP5V8TLitnV6yeKNZea0ks1ziibQ17i43FDSXpMmguVl9yljJfSElSW7ow+C61o65B7uaa1rNybP8jWaEaeojRqqSTM6cmiKYyBz9NqxrHxafWBopVSTmTqsNhpuqDxo8cBYyssCjHpDhbGLP0DaiI5y7DfySTVP6aVEPYYfYsxIUDC9Wy0x7BQjnm1/turUOpOEtAhAYTL5EDk6n8CqV1cL1wr7d44QvbnU7YrqYG4zRgG3RbHkFSh8Jux/0hW/GnH+VFSvzoxDe4jVUkzQeJ56jGiaheWjeLfmg8mrSNtQXfUT0gXshJ3f7t1KEmEXJ0w07dmmfBqNT1fwlBJ6VHsNX0tgoQp0XfnIslFmuLgmDKkNkiZrxgKsHS1b9BeynS1vwUwZhvLp2STUL284zdIr6q2In0bWf0o+nrbcPw2
qFWB9B+zHJmBkK2EHqYTcwJOTM5pZjMEYsh3OW6/yljB/Ni/ZphQ1MHVysl9C9kqZD4Xmv4w4qQsNI+VeMdinbxCBTSNl25Q8yK9HfETeSv1RPsApDetuGV9amtrV+hCOFQfhta4Mg/noFzZU9GXQerlWEpxOblfi9iy+ln1NzUnx6c62fHk2m8gmJhh9uZBWnYfooU6NgKOHfAsLoS9c/CA+BfPUZz7w5xHF2lYLy1juZv12KiLC3SxPEf7Kg9+AJUlPTElfj+WbrFnsCiiK48Zb4HsDpZ3ktWno6/SagoeJoxvVnf8i/StP4shwjyblFkirzttNV8w9Akez8VLMsXIJAFfnWgR8BSnBEeM6slVzV3skX2Z4/WQbhGodTsf714vsB3NIeah1adZ46jhy+ECDB/QZSzG0KvMjD3ELQ1vOa3cjNqlBb8X/jButkfUXjkHDpcBWMzjK7Z0qwiC5xRjC0FZTFYHfa4/9qrMYhlduKKnMJ+0u75J+9iJkti17VN+umh8wKVP6TaWwbbHgn37sBw/S+5UoFZ875ydpW+BmTVwW/s3CEf2cU+Fo2LZtcptVsXmLzKnmdcgpIwd/NKa5F58Om6ARDoEnVTNaU/V3tITLUywTPWNUJh+ARYVW+JvK4JmJId1plgkCblCsu2crzyGbQbaa9DD0C/dFkmT2gbe0rAjRVYLdvMe06YJYdWihtxeWTYCQjYUSnKV09fN23Xhel6hcqnpzDi6MuJNaXFc/D2W7Uwd+1wXma3RrFx+fyl54yquWUzYPyWeQ0e28Y9t0bcNU+wxVmgwDqDbUtu/UTa0YjlwDQTApS3ctQfcLIl96ItHGPnqdSKXbVSiYs4WSsqTrBenBdxa0WD9axwK8f4IxGoOM6P4PkNtobP6
gHuDppTSdYkIgP+VRMEFrjHuyCPuNqefb3CqD4p0P36/vxKBo2tCSmtNDHvnf7FVFC8wfWPZIC2sxgrPvEJ9eg13uKkKrO/knnwZ4XQSxaMc1eUX50SqF5o6ET4XysAs7S3yEhX3t+OJBuukM0IXFJt6oEoaFf99fZ2aYkkjh37AELMvCXsC43jCmjjw2Kvf4QZTwfTLNQkQe3rHsLuolBvQHdHNQNOtOwqggR7vUnvCD4O2pjDqTRmXa8tiu4Eatiac+P8SFxZiA7BVBz7zDrbvX1WVcGq5n5U9aAIimgB1U+8BTQv40kWkHdfCjwKsTdxDdTEUAMVpi0Cn/tqVOZlwOvtbXDk9FIEjAkTnKa8fFIbrCtWtr3FGOb7nMA3rdAgukELsBiIRM+GvN5i0h+H6sqXBPFoeGo2G9xbLdVu9yeGV7v477DLdAcI+hRmraTkpav5ks+Kysl1g1al/V3a4nynqeAXMHmOryuxL+DAK9WE0BhrcQwbtLOfITpRLq+JazBv/GP2YSeNqvNlVUMi684vxa+VrUBHkIFIxqRztj3bVbRay8mBprps5HHTFlmcA6IHPkBHukHiDwUmxOXDFrKjUkNNAO7OXAHYDkJv9J2IdMzrmt84z2uesJ5BZdWO+rOZsS+4Hn8X+qGKtor6MYsvMNExQrS0zSe4zBSsC82iZTAvjWeZtZlpxtnfp+2ZPQJEmZdQs+3U2eOG61s1txJ5nDVEVRmKHnhu+vvTHpv8se5waV4t17rtk3vbOTsrBzCmugDz5bJdvV85o3r+76egZt94j++S/kAVxQyFTx4YOFsL2phywp1UFYQCUBTNYvx3d00DfXX9c3/ybqkacDY+A1CIqXqSxqXKEp/s0fhLSnchr179nhL6Rv2JOLAo3
w6QXGtd4yL/QvJgHKfgnHYkhFuMTKqlPQNKN1eK0rfolbugGFfpUa7icguumVC9asn1ewJpIbvo1cAHoZak13sw4AkUZqqXqL9Nrl9VZfdttif9ArAoQPR3foh+HEDU64p4LOWz4acf0O/G7yAS2oB+pqgysKypuTV178yRNvl6od0PYLiASAqcl361QfGbRtaSzJlguAB0u1lCtjMNb0o1ApS7/g0e47R/Iqdr+dvCdiFInjetDrFRD+FAKWB2ZSrIpFPNNbVST9eYKfaQ4q+xBJvll+CzJ5iJK0O5LN9a1LXBTozKy9zBE4tTQP+iYoztkkih5iY4PiKNf34hWOmpsbZFI70v4o95+60vVm0g+QP/2bXH9SlaoCgwmUathIqixKNm/kstLgCZH9Ia9c+qQnw7G6tfe7/xL+kYF9RP+BFd+x7JgjiMsdpl+fylgLWg61Ckth6TsriCZ8Ri9qXxC1y/N6StVydiFSbgwpnEYr8zzBhwWfQP/4cKkqXVDPNYNaJuYIA3NNdw/bq0MhRSH4+OThdnr0VaVlP4hpyop0CqLz8MrpN2k/pD6TS9T9xU/g35EEmXu14NumFupGe0ALU+LkM9BbbodQjqcj1acnxG1RSvEoAuKBv0b9Nd19kffwxGigggn8JejFa1zegC7OdyLkVaLdjTSmpqHOG3Yr8v0gGiyyToAQaPmySoA24aLXWgmBrb6YWgLS3UZCJWxos80NZ/p8ao3NmK9YCUmwaEWuHUsEgCIk1GmgMhodWjIs5fkFYrXxArEXBos3CjqtQ+OkZVABIkSnndbWhDBF2MVu8vqJDskExVqXAnwL7d+eT/Vai/zB//qFyxwejbvbFEaRjXqG8vgIyIMrkYbgRLPwkcR+O75WpM0vaxQSKl/
Ku6bfWv1vyDC+bs+Qu7L6gPsooEgyOIl9ZNPMfgemqSsS5k/WyNhmYrotPiAC2SSyspptT9xIFoP3w7imyERL/l/jFUsGi07/tzDDIhq3MNGq1BzipIDUb/KUG6yqfkoS3Qs+F/L+BPdl22tT0OXysM0V4Lg5yNE0GUNfh4yFKd3xE+H+NNajnhY0UOMwnXlY69/x9GIlE+N3HzpVof+CLDopTv6O9KP95XpfUfdLdchI14OfMd8lR89eMPR9s3+rQ50bEWTEVPmz1XXVsTQIt5bKbRSc8NoKBtYcQePD/k3wBlZ4qouDVWdYwXaRmZMqh2gII5G0JcoMnpIFIVcmg0spwlzleyCTU3hGitNDsDjn3BKrtXA18bLTdWLOddC+ZtWalf0Jp5wl3CFJtpf93wBFOaYPy1N5MLi53QhSLFxJYAYK0UlQ0fT5Hm3S5ga39KyOLgexfr1d+RUwJDdDomZasXnHVZvnBnffbqFciEPIKIzxq2M0PoFFYFLXPEuLGxFo8yU1O2bRcPINC6QNsRFL9aXXxpFTEldrMXJsWYDy+8XYFMFTxZ5lpfw/dO209vvi6wgPD5IzOcQbxXw8Wh7WVwriLlsk+0ibcExFr9Jk+FxRlKDbhKH8NL0EL/D0X2Ldqhq/2OyB8rxR3n5obFWhkYfsizmuL6b144aOroBm7DHqKj/WbMUxI5K6o9oHeJqlelWHNfJlcws+mr4AdnAqBbdhMsmqS/EI6CAAXsPT0mabZkcC2Pb8h8i50Txg/pKwICr0Hh8xQpKSPwr2+dtr0+sBj/demNnsqTZOHHjD2kyiyrElEiqEMuDfhsegJjPAEH763hbafsJpun5i4pv1oJZVqRFNhGQDfCAMzVFcwgfcArrFQPEyKAKn/qtTfAy
FcUdRnAcEZUXGcfu0o0QAIAD62OqU8pGiVmSnVINYDcV8KL8hmkOKb0ojnsoL3ThQgM+tamlsIqxMo0q+rRMBiSCkdZatzkUvTNN1Vjusa+fT/Km+jzltP+oRgzUXR8rAPcVnP6wF17S8GHEumEqJXNsxXPHQgWnvOlUFClOFLnZydNwEY+hlfuS9rdE8n8/8qbb67c/2RpjKBCr420hX2aP6UohAeM62n+yib5YuvFC+ffPPkxlg7UTU8QyQVmBlvrC//ORGEGLuwLf/XUy5Ldl9af0Klo7epXdc03uaZuz3EXngf9edP6mGgiycmXWFW922g1qFyl6YJg5cyGVJK0PrRJnKa2XsEU7Y2UVDeuDWT+ZU8o1nBpSyTSZsVCTakHpSxC9+0hASj/iZjmBo9Ujbo5EJo21NVuYsVXcoG07aPSJGMjFsqWQBi3Ngs3U1DJY+pbyeTfpTzkR2+tHOEtasnZg35F2cQZBB+z3SPqVCf19c8oW1lblFElkxf+0BD+ZIr09FlrOgq0sWrVlrET1fMAb1u0H7qfU4BTEprY8lO83FRScYrVTDyr8G5BSNAwhbI2/w1Re2ElvA6miPbNt9rlD7V5rPMnfmJ+T+p8YpiJJ88vUBd3BMy3JI6n3wAXh9w4YcNGFKyIGjyooYmY44zsk0+0xICWnvzPDEL0Gya6QoiUTM3r+F3IADcrJLXNcU+r1ubIZUBwXCRRwLbUM+rYuj1EQ/xSEukYmEtHMmaFQtajD20sECdwIykYCT6EAv46uUPsmqSu8vbxeV3Xfw4q851+sVHTHqWnezKRdKJHSjWLblTR+/BtzPUUtm/yU7bdsl2K0690MrssI3gCVz0Hu169gb2koRVpygbEkJ/WrxDin1ZbUr1bi3L3PtBV4
s9xEtMsVZ8KYaLpa4wLRKZvaHcUFmEZbdrDd81ur+dZmQ3rqQFEg5wOuC9ZOZAdKIz5rpe4P3uYU/OA7G3FB0BGoWFDXt+KL1A8pSUb9H5S+QEmL6uRCOXtMEEdlOMLV/rytHpr6uZpo/LzDI+KjBLTlsyouXBAXQVr8gotjgyMn4wkIqrKjH9i86ehD0c3IyW3gP8RmkL+bHAnSz6ZBAxdh9VDkj5g/RTTrI26v5pNEuhvNav48SuIroCWkQ/+2TGEokY+ek44vOeJKhM65sxGYQBr8XmjaxSa2hFhRyQ+4dpUtq/qfam1GqinC2TGjFGV8v4J9ikIXj7oNfx6vRNw7wiFqs8gHhPNaxCkNlZZ6VosjjtyBGjM/HB8qvkuTJ7cw7jYQaVqanSjPAYFGlZ2XcFHE8Bs+/XTG94EBWPxsrDB4hjGeKuNggB4k2giT51s11XwYtU1SEwAw6ThMlRZPq77rXPOj8jo5LgLwsdcrylmXxfKMBdeflWNVm82SbyJKltVLP6qfNod4hnyPeCMw5wGxURHELlivyxX5HKzXg5UN/rK+EUgmfaC6Suv3i5r4609Il80rESFVlNHheF4n+iO3y6vRqsgajPSs+OXJeFYNu4OMZ6gzeEk/FlU7mBrlIkL4n0jIkIflr16ayP96MtgFV8c+1HwPeuUutcsy87fB99xTefGqWK8sd/lfzTSllruOSPYpbFFT+AsRkulmi6qK2jVZupqVCb8xrOIJjGAXQUhMR6vT5lQNdiE9jEvlJPp6Uotp8ibPzCu4FwmPBnOaDGswK4OdTDsJ+yA9BCwmTJjS70UU3UHdq1dO+ztdcyvCVE349+SyA02wI/GxWGiHykYHabSgHzP60ZNzKBE7Kk8QAcGadQwdTO2P9gQs
DgJ6sbnmf/95tyW3rc9sL7Uu4KksDECt2JARKHsbWvOdhfRPuXL65J0/C06ksAvidzmtX2+W/XkdKtgkhR1hMKHdeKRO9kllYz4p3VThJprmDqQ2SnPMsgBmUDftMuapJwpBJAZtPSP/WyCqwTxcZwuItdWta+cHSBcYb/SoN2alN1CFLw+h0TYrT6ijUX5chTDHD1W9c935VYtOXpth20yjSeqvROU2aeteRhB68JFhShWMKbmAXQN6av/KuNoOSbH97HhmMF9u3x+dW+0w2mxuyPBmp6rNFPj5oPqikvr1SMrDjtfnn3/CtER2xjxIoQfT3xBnsxfYnWrqoZfMs9pNVJQVnapZOaHJqqlFl8kH4x9049H/HXBmtQeF8p51x/qv0Nn0Soe4E7b3Hay5mJLFFA8RoiWQ/Xb/K6QJmOSyVMy/svukcip2DUJ2/h5RORlZhgI1sRaoGuaPRt/Bg9NjB2fY+BmaZSOHf46wv8esEv1k0FVMwZOa+hh8HK3S3Ew9//5EBo/2syg120pUZ9BvDlwF5gRPljvI08EwY4sSfkYxCZE4PCkXIq1shg+kn0xW+iw7o+CLgwMdt8Ew4FqmHkAUaAl0JppjjQJTLOolRMcWh/69ordO2iu+B6JYnpPLZW11ebXD+mSrPAkJsKcsyfYrfaT4sImshRbqDWXmnT9HrA0tVezxxz3lNr/EV/Cju8nxT0eoq0WV4py+zi3sFvVk8OykPhfVujgFUdBJzC6kOOtdmHEvEtq/W2dK5t+V2/Qmcp/qm9KMHZoDQ3UOk3sUM8QYg+i4zhnlANLBjzbadGvMn9FqogXmzuCmwZ4gNAMuVbFcyyQW8fFu6UuvEz/3h3VeIsiiyOPynu1xg6D1DAp1W7XUlinUiWikL/73
XVZYeGVcWvt3ZbbGZYF/4OuRfxAlGujcnQStKeew86B/nb+eyUDn0Ziaktf5HuwfNP8+dHZ8rsGOR2vVdCjxOvNpW3Q7eB5ZGuAvB2qSNPHlUJemMQ9lzz5NTUTm/NAXuK2AMrIPwEPy0rZXt8vTbK9W8YiwVbXAkKzJXcRz/Q+hlnwBmQ6DDhMCq2owKfJokqUFWtNL5BQauChgLqdW5uXcsyCMzpJOmRnqUlBFSPO1lgYLrPOU82RFM67gwDQ1W55ZniX/ayNAB12tblEmTWoa9CQGbpK/MkdgnzwFnwUi4ot8ZDWxXM0Q0Enm4cSTinWHbLtFE1q4eLzOkpkOmnk1qfqheoLHUgWm64vWsKXLxoqPY/pxAbZZhD6nlU12uqSKNU28u2+hksF8ADp699ebA0iofgCkUkTPPoyw/Sj6lrfYAaS7++LB6eU2rVcW2bIDG7joDC19jVM3Xkvj2k2ZZeX3R3l5eqjGqLaXvPW5fb59qQAKuPMAeuNs2R/MAQN1Ck/1YpSJLoVVB/NMaxtQVXReL9uSP4FbMi9yCvkM/jEqVHbTd9/lBttxa3nrFm+fIsaZqyP8gefKuj5bM3OncNfZ8rzh4Fy8AmbeZ5luY+AGzA0Z9NljeHnNEbGBqjxVzCu0biG8/OmoP+NNYBaf7l+NgpNZ/2CGLdHXb/tJ5JiNCkgUOaLfB8rDlmIdYO4dZdo2JO08rLpzETqqzofahQU0WZ4vanB1BjyWwDeqs6EMXlpnK4Pd8lGsjoZbml9xKNDFsvi3K7DtdiTC5cvknmoauSXTv9x+wB2CGgPRPl3uhrY5+jnHxNtXzrM3dmgH714uZza2rIBGz+2W3XE9t45YlXBaeQY1yV2i8WKKGhTTLr46yMBN3TlY9dE7EzrK
u5h6d1p5Hp81UZ6xTIibPqLo80gexhIuKsIqnS6vd5r23oY8rOrPV7megPafLmeLymkoVP2AQr5Z7g27OMbodPmvqjGZt+FJPeXNujWmy6ptGj7OKYmyOtiuVBGw5ztQ3KNisF3XVCILilnLp+MmlIyoIqqAfXU6pgAr2cyEaENEYeS8CEPZIPt0ton4QvNHLrrClMsOlMuCwMCVaKZMnWbXzZSzw2oOrzvD/IBQWTuS1SifGNN4z+abT8lsORsJ8jpZp8byTkwWiq4rJlZ6LkCognWbqVbmRbRkZnDxHtxvc/9AVgwMVL/lf8ZxtC39kcVQoMicHNnK3+BuVsAit3ggq/IxMIUcC7spfJMz5uWZ3z6YN3dtOYfOyVUzh59Qc4gAWSHq9gQS1WZQpeO3tkrzgJ/erGisWXKuH/ofUMpGMXsWmO4thxbnNPsyG8u+zIIq4o4oxE0QbUEQ2UB0oCuLkQIlY4aAzxgbee7Zoin9AGaZnREQcOzRMjI2LplcjBbUn4C244e8DbXNCTEoQli8wmTKzDPKfM+eSMY5Yp3r5U8xuU8zek9AywLqsVpc+GVKOhrp3R9BKv68fy6Wt2Lq6GyeEN1JtxHogrPcQVCqvAegFigngw8RCiqBZTvQKwkkV/bYgU0HaSaUKKMfQ66Z6IILogvWHNo2VMcOtEBpek+EAbXA0PWXqB9lrOtjskEUIWfkJJNqO3v/LGnFNlPyOuM1gp2t2hrvvG2sfoNtK4iEglGaMNVxZHx4MT6AtDVmi4+McNncN05pji9h5nbVHF8K5vhJNly1rGWcljNSK6wI7dVd0hAmZ1Bu7DS50YXc2ImfRUUf0GBhU7ep9MjLqXSznBKbljz2Bx6uyqGma1YzaI4lbmQElGhBcLKiDyKq
VZz8LGDtWGOIbUJgMjxenlYOAcgO23gQX6QoPlE55d+WKj64zAf4+LrSrS9jJLTiCTuh2Ia5t1PmBhogSmABWR2XBx4elHgd/AGDZPfTrIsZYgu6wbNEBM9AWcgsuyaRHdv7Hwd2IYyZlHUkp5W7MTTcT3Soztggy55ieLQMarTu6cs3Mkam8gJkzDlAKpA7lueowS6PPUcM/OoQLfNt5aF7Bgfx27nY/FaabMGxyEUdA1lGySBbbBoWxEp56Gj0AtbXycxelO7s0bSbHxTNJBnTrjlUGEppWcnVuIPibgewE7qI68N5NsoiZ/4j7PxxJaUL2dOROSWro9jqKWGV4A5Nqe9CYOy0yYfVMEAiZ7ccyCLGLliwObtxOA6HkbEKMZSXZTkjivkULO8SC7oLy3unHJSfzFJlH+SctriR/Ielx1kEnd8zI04OxatlBcviHAgj+XEvU9oYDCwI6n1QxfpieRC9Z86DbeHgttFBXIHbnYXs4Kvr3T86BGwRbsHyUm5xYrF8GQPfk0una5nc0/WC2uosBujK5gVjvWCuxcEVDiL1mW4N2Ckvr8gXRPtRM7G1KKaH6g059Vly2kQ5NV962wGmlsvdtbt65LlqTpez90jP4UQtSx2Uu1PrhRgrM0yKXZAFWyaFNuvTWG0tnQrjQrmwJvcIz3U+9SPOjZ06N7r1bv4axr8LL4EMof6mV8oqxJWEnGxa+bT2h3tK08dvKmo8d+jK9sY9ug9bi+fkbxU0ffm2NKe4j+dBG1y2etQzNMnM/3ahy/Y0euISRqEeyMvWRjWHzEyzCk6yCEb6P+yXXXAJMSdzfjjYAY8+azlIKCJ9hnQz6VxRRjWJeRelPxO0seiks2WV9Wi0z25gmSBhZELavde6lbJzB3fw8bUo
cu6gNdzVzhoujcHoDnaIHZRvUWmqWVNqRkZZEMs2j7a8lby+hsjm6rlrZLqTIEuVwEYnmtN1sns0VeZkIxYpMD9UVYE68X65hSlMuY7SLuuUaeDRspAeWa4bNBm0S3LpEmn9s3RMm1aG0Mf4RAxWHMezLyN6p9Eehrtz5bXLvv8k4pmn0XvB/oJLrYfcWK4HhGKmmrXYs7WoDRibd2q/mS08pir+eztPEQt4i3LFmhje/JleU/dIe0+TZzQ89snlC+UeeSu1G3OFbUVsod4zBIygfwTrYFqMQAADAAT4337dsE7KCRbJnY/sYM0Ck4ftqzeREfws3ub1joHYQh+/XIqdevm6SpGXO43Nj24nN9tjt2vutkfu16pTiNmVeRodv0xjC7EQnvvhQrWUb3x6US7xgX8iupL5v0/jA23U47FRD+AoImfXJuIYeNZd+eEw94pe81dXNMKdskPhXl2RUYdHXrlMFbiNxjG3pHNtqf6keea2L/c75fbydBiLgJQN61Gs7POvhOET0ygfbbqVwfROlnkzT44p2Op2+CsDQpaZ71uhEk5pyJd9kFmUuxEuOFxnoiftlmv6pprPl6eHTc/set3A53HT+XI73GlVSOaz2Tddbtec2Xf+NUDjkDMLOWVTGykQAXqk3qkID9vLMxGW29VE49jlSTRaEFZwQ4u/HxBvJ/0++ReOzDPL2D9X/k38efLERyM4Mb9bE7mclR6kVVPeVB88Xjpk8Q2cEUCkapLELMtiCpaygfprD8dlHRuP9YGoXyYbR6J+UXzw/PgM9ZA+FI+FNO+0cpc79AaDXeYxJZfPNrXG5OcTjhpGbJlGMVIX43Vr6CH9WBhYdteCiMPYH9egUlwMtim4wMj9Wk8r6qTs0OxF88VWM+P5NwBg
AWi9LK0TjqnxX4vont2tLofBVmfsbnPG+m9WoObgsumX/ZNCk9tE+4W7ZsbfqTznu0VL3ra8YUlzd+CO2zRHsh1iguhxUWaLVXMBGvT0/ugcPerAeSS77jakIMcNwkzcIMxsUwQa+TioH4v68Rz9QBduQ/G+s5MXql5zF/nGiPl7FBcYwzRtLBHtoX913ICuzqDTZpi6L3dmr65YDdxCFSukTe9qS8PPtRyvfUA20gmAmFSr+mdJRJNVJhWdOJGiOh8f8xvMvph4uJyCwjAlGwPQw1HZWcWAqZLFpGVbIo2GVc8OrUIfJqxBLtLn1cznkQ+gGyBshpmEeqgM58X+fTEkWexfgr8UxBvlevptmagOalSFJxI2DDes4mV7AnL1V0EJF2p42uxB/5OOcTosyCm+9mDC4GfaQxa6a8F+FbOgvWAdFox5oIuKpJmX33ujnwrV/wv/oUIrPESuFOb9IOyKaKdLqzouOhRIpLz1p9Jwcf3mpCyIoEWVaOzyNjL06PqeRtFag1AkZ236e2OtP5tGyszZ4GG5icwLZ7NYyxNShkN9cFml7PgPjl5kDXzsaFCddigkEW3cSU2Vkz9lMvkPAunOtBWk3+6kQutXB8irYWgTGn5bC5xUQdH2mlKmaWPAlcWjJ6hEJsBQ6ZuO7JkBJh2MAvbBdlXp5+ifmDolyMyE+ifmLJqUbwlxT4q1llv6HO4+qXdvGnMFt9JXqj97rzzB2qt7+m60Rn5YZM6D6DH+vlwbdNozgCrNaYNOY003DPxZ/3BhAKkkdNaHsESwCw+U12erXjJqS1G/Exnq1iI26FVOduelufoOB9HSrW+Uv3n64pzao172cf615T02ZUB+wn/QKW5PVajfiI0tQuVKi/4iaAKTYpbShPl6pP1l
3736fSgxVa7Uim7kH3Dm995BmVMr9C/KcwAqG/hzQiHdVKroMq2mqg4xvA8VDOzMjGyvz2P4YiycHereiZFX0EWSoYcZvyTymseneNzios2btbY6I0ejPzfWpSI0DhE3o9DyXAiJAoQdp7Gef1DUd70yhvkhUpz70EuMjW80z/px3anb5VTI5liZx88T2ozjg/gZZsrEWKlViYmGKbtT/t1uGEXyH0JcO8lHKOqXvMVvq686GLvPdPvto9tvGcGsGE2lZhIh5+MO+ITiom7rIr8FU3Fn7czMfDWnV3gyMIWavm4whYqxWTRnHsZ/s51zJ7fz6bNOhPRMww7fSKLTQiggZhqLmoCtIczqg+XswIfdmqKgR1/dQSWU90V5OsluzoDcX6gfaq8vDyYbj1Ki3BQIfsyZMXff0fiWo08+9dRTkzf5I9VcAJEi+2GKiaKn9zDjGfVGDA3ZmWZHdhGHnDhVyHFac+oIH7c16Jgj6DihyFvM1ppixHHOYnXoS41B9UIKcR4iddCv6Z7riTY8KU2Kgx02T+YpeMKA/B3Vj30eCt8TEVTc1hZVu+sfSzRILIs4ZjgK13UPxy8ptdTucPy90JEvkBt8FjcIEcikqdnkgHnCP1t8ZhPRJPYyVaNWo9S0oBoZMoApQB0IiUNQfNrQOJm4LJpOj+VvgIWXPatDCL7D8VWsnH7dz+BtRHv2/1E6wLghdrDLV4n/DCd1mBdrsmtNKyPIyKzoaTaUGMA13iIC4MxxBt0YMkCc+rVOP2+Gn7DHlnXq/oXRdYQoj/TB8yTg6/DRh3EJ9MxO/aQ07VbXLzQLgaX9tzp5p75oKv8c82Gieuhi6W9dLP0GkKbAU9vUCtkJRbm7n1DTndTkC2RzjU1+Rd15txv0CvLgySBf
Bkhwwi/CSzwBHGV43Fb68Zw9fXJU3DHZSKtBy0rdYcbd7xTx8POkrURVdzmDbwXMehSb7FT1s99q0g3hDNXkQjjdVCEqOO8I+7ACYtEJxkStPBz9/HHr7w/b52/Y53ucpgJy/wG7wY4SXGZhYtQPuGG5AAY8kWmbxUD2q4BwGIklkzdu/Blz42shN/5FoOUrkDNwScl31q6fcH5J2t2HB3cabmBMiD528BmNZfWxBaM2gcGpfpkjHYYjOmFp9c8wohMKvN3iJtDzF6H46nSShO5QL6xhHFJnL7jIuaAhiI9tsASBhneg6x7JkTom3aVcIWrw2gAD4NaCh40RjR59BJ+LDHSR/4lkGhnzhcL1j+4JOfM53nDMh8Mb7oDDdK1qrXD97kDZekfr2oPMgNX8tqdgv120xmrHAD64Q+lF7FIWwfMOB0FUtsjMHp5vQ7hTrtv178j63ElXgYaZdtLZMVAn8a7GrV1v0q680yEH7Q4Hx3YFES7tRtJM8CkoWVQ+1lU9XUsTBALt0bNMUqRxyTKB57fU66GYf/obQSuHY0Enmg4TJ7k7cr2aGwrTEpj6MwqB7KPDIXKInlr0vpR+u/ULEE4lOi4jYcoESgF6rE9hLusvpYCcwvy+01VnImGoUz8uzdiDQ6IR7C0z29X2Yo30yjOR79zDNrAHpfryGOW9iNTtPK/+gd+IbY3a5332eXesWbx3xbp27xT7jt02AUk9YYwhaPOd8RAJBFi/SFWcUNbKfkvTBSrt3zJE/H2VjwrKy2ZTKSGGCuMbRLhNDFkk+NMKpoSQQf8CWSQ7pcjpE9IsOfXC6HHIlj2HKWvqv48ujB4QMxhDfJaah00G9Xbu2tuJJKpPllbD+YXHaTaKTgYG/JzByVRi7DqeNmCONRLA
inJylWGT7UALnWzA/N/nggttsiHHImqSprssymH1mFVTeNG/B3yS7u9s/AMwbzWelh9xN8dj78WfCiuXz1X9BYDtYNGmoszvs8pF+rWn0GYW5BaWJW5kI9vh38nK7f6Xs3ICd5hgpBlKwPYmjRwdsGDUsfN9EnP5Pj1OF0aKy9mhQ+5w7Gsgrd4lA/Op/+EID+LvRRpMR49qwtNvbS87MotFhJsXD/cLe0aP2L1Grnc6XT6i/M+I8J60/VVDp9RteiEJblzI91iWxAsfRZ3i9JCRG7n1YLIoF8gDozwxVOm096jWFeMBCOJi9euPa24nBJ2aQe2Glawq4EmfhyilB4WeiHmlm5iAlJ7Aqp030srO/uhlFHbZ2F1BRMtpBUT1VyNH+s3kq1OUornGyVrNL5ube3Rawv5bw+vvePqvMSbq1BqMAevFT2OrKzTihS6k8jmN6dZHJkaBjppojMTtIsgMYArXfMVV85ggEXuV56NslUjU8+U8Lwyb/3j5xyhcNo1wmXWCAjNBK9swsFd6FijeN0O4ZzT+bHk8ltyxvUG/QsQGw39IviwNJsZvodNl6hk2bzPhprB592ts+cxQx7SB1qsceNxlZZtag1qwJZZTWIxjoIHvPvv/kwwp7aaTk0EcnVv15tVDZIAjmhOFY/L+b+R7DjRKMlL6+qNkfgXbjZSZbmuH+DCU9NCMOkVl5tcBoIbEvpHfUxUe7hZiDp6GyxN1c3jpxmYr4ttIl4qNiZ47+ZpxrSg/ZccWI61IV+ez5NJ+U6NdsLfpDLEcqTOWw6ONEjAPXRBiyE9rBd5M46LeP3xSlI2jp4Mz6tNdqkXHIS+nX+cYICbPDstZ6T1m5/TH7OP+uH18yuycsQrExrv+gC7olm3Lhe7FYrnM0smL
4Py1FvuaDttYmflHCihEg8BxyxjUbAC80dUNbxMLIcg1+QDgCaSJX3DLWe0Khpd2cuj+JKLpj57ezXvZfER4qctXlrdZs/kIBsNpfzjMrbMahZgFlRzl+JSjPKmjnOry+TpYDpfmLLElok304n/fXb5hQvlO7L19eac//1+IW6kWOQfTHsGXXWInPFf+zfwDqXxs88eZ+rKrTPxjTj7mCFvFIy1NMn8oRoDmla7B8VMCSMciwKNtfwT05xChqaFqBC3yrU45wOW5jykgtWq9Tm144lFAxUM54rWAs0xDBEghMeKLA+e6/yvsiwkoE4oXGNE2680NCiUQH5+4tb3BInpFyU2MwCYGW+49juQ89R17oRYanI/c+j1pUVxNkhZp5/MIAUgTMWaJIqPLa5UoaCw//AypbMukqJKAmphoargWbd6AAl4568KogfqIrU4iMnDrf1CS1OI/aIUqcvZRoorpiZJT4CMZ2TffYg/pwGV0yJhM/AkMx01OLhjL8Fe0aETO6vOGIPrKFGf0ILRsBtRarMJWgh6l0cr9z7C8GM3PoGj3UHlIcocv5nyyDsOVWsWmPEYciUzpkL7b6JC0FHwxUEyfp19mZZ4pNaHMMcO2ecxga0rMPqWTkDlpSDb7GCk7oKDSxfei/BS8IMAdg8IxovNLFGdEIRpjsmnBKUWwHjQ6b1wBzhDoFdpRurIXGLPi4jcdZxJ3jD+JVkTI/LdoRf33sQFqpvLD2kTqosiEWHT0cdTcUm/Py/TCaBp9emE0BSjf+s8BgEFOL8OJkP+/qj4dOQP1h6J1dJqctnxhtA3Y2kjVzFky8+4CimVOGm58ny1zcsN/+o8iVjPru2ToWHxJ/Hkgz55zU5hAD4GJTZFlynTDEhGfdFWrQTnqmemU
Ki0b/FD+k5lyrMig1CQ0XYAL6EFqZb390YOOWH2L8X1ukMEJsg/uDACeE89ghn4vnEYrmpcxPUTp7EVfRQovKhxmgFe1qhSreJbjo0iCgcDa8ugX+RO/1QYOXraYTkxnC4o5oUKKQpRW7XrycqupHfBXAIt2YKVr6EAkljTCfyJlYLeLNXQ7PkVUAFi0fsvfwLV+mxuqbcgTbrYTAE5Sv/cgIwwWCG/XT7j12rOMt35YFjbx1DrKU8NMzXpyXZtbrmwocWEdb1wYpc2Lee1eAndlAYg6aXC54OXIDICp/l9LofuyENTgO6oH82+RwaAOTO3g+kS2QZyUsWTz/v7oXQ4RauoGY52p+vpYf7bH3gJdm8urKBeRvkHTZuXq2fI28qjbidtoyCqnSqjV8qc6NgpFdFHIvO6OtYMJ2YfjuzEImT94OL4XWjbSxe7Gbu9/ggi8tgZ+xlWYuieLJsBniOn/FjIoyY+fdlyHocLdoCZLzuVzLGs8Anp6Ejipmjd86oZ1eUOMfcv/0IA6Gb+gTNoIQzL40s+/0gwgaKjSsrtTgljKL4dkyzjiDlkWVgnbnhsdc/vN1I3MvVXmQyA+I9WTFUa0nqFM2/lqBoNuSw2FLWPShp17fsGnRs+Wvi03jkTPLsdmAFpWL+KonuXOrwppWoDya8MpmAdk7FOPonrt6g7zSgjSOaOAJGIbZkmD7CRjaDOOs22c/AakI+w1cqvSJpTX8H+YK87raCZgPpbry0Nk/44tlzJrQk5MUg43hB2v6NmZvBi5Vu5Oa3d12QFC3phhhZ9BOa4n5xgbclFnxMDzn8xF2PGczriHIN56Y4MLR+EmBsdM29H4kGpQmUww6o05GsaaAKSRNVfeB9RWGBZlOmlwAPjCfaZFFWxafKpV
zHnSsW5UKbKlDymICjY0Q+PYooLJOXe9kgR2GvXbOp38J3IVPTNN13O/QMy8r7LDh0r/FslGM/8hxdVZpEOVZ8i+r6g35kBfCHGaFsteVCEd9TRnS2bvBV9BRYSb1ORTMFNkvjEw/WpsMB9K1MHUshcfyi70dY0X/oT/aKbWxZZuxfspp/T/+BPuqlzXrENDia3xUXCMlXOijRBTS5ENew1AAxYAHGuT1w7JlPCQO+IWm7Vg6wA38Y/moR81swEeK4Vo/2a4x2IZALQYkUnsrwiOEW2Xkk3htE9mFmsqnJeqLDjyLce/TszrqpYW7ObEsF4KxJEN64oQ8AR17KjRVjTsNSMQl6LWXiOjbcfCQVQ0WV4hu6D/nQwgCNjiEuTQTB5BLm0pH3twSHqVKCiKaEUUpQqxQv9eEfEWzuDnfRD5bQr8LsJKdysACAW/v9U1T8XU/OdYIVEnKarahutZbBVYxRgZzyRMraLuIfR6L3xdWBCPEWP5AUbRpRU5y4lgIEe4GeYtEksL2M+ZJcYj1AFBwdILmUQw1NiS/JmenuvTv44lgiHmJK8JgHEJSlw59drNIuhQkJlXnKkGf5CXyRBVgcq4wY2oUOWNP8kYZ3VLxu2MYbXtPv9S1rmKGXkZIj//9Geu/uqfoXjh/GNVMj/YXn/5Q67+VUKCDIC0tE1Mybd9CUvpXldNYNO9m8k+6Hl9yO/nSoN8t+zyw3pRpD+Vu1/Te2QK+5mP3iOhNp6DONfL7fO1wQxohowhqyuGsif0oAzFQRGFWx7Ytgfycbj3EnLsrqk//hrCxlXeH6RvWYYEHB+52i9dDAvDBXIr7SPDYCw7JtG68Nl+L55dP/4IklAQvL3XqWes/iN5tJgP81WiuIsy2z7uqs4aqmFg7R1Z
VZijlBm/uFvncPxihKgPxy+Umz35Bld/5W2unJ5HULZXf/VcpnsP/YVwnhLevR9Q3TNVValuvJRDIF9eAiu1i5n6LXLlRWu4P/oqYbY8Pi6Q4w9N1H/+RMSnHMJLa5joX2/Cojk49P9JltYkjae+/8U4iNz2emNIaxqdtQXvCmBmjknSBE9e/hHcTTSo/1Q0GqcvsRHJa30Kv4GGUobvX+NGpKcXnfSOSXNpqq3HLnO7mPvUvXr1f3scSMAX1j9OtJCpgD2LDQZwdS0tKnyna+axcjY86ZSMepbWwyzPqz/7DxGy2rjzPQcRtGMgImRsfR+NCkQG4Y2YJ7E0Rnat7g9ZLi5d6mBEP5ArFVRpuP0Nuh4iLA86yyy8zxllXv2x34nqv/wdpg8+4IBytjLvv2swIquStb8w9L8UV+R6dZZeUTquXQBDAJhpxTJcNRv0D5+KgsJPN9VC5fy1sFTHPSBwG/yVG9BZ6s6ONU4cKCsBY6UTJJ0X+/y+VLNMQ2NrwjujwWguMXbna8upawcXaJdZp5k6xhMFB6kff41CGMXEiv5+pt7FFzVTassdMK/9xx1rkcGjdQNxP1rIfyT+rkbCUJpobU2QPqSJx39xmsY+aG7p5a+JlQLemHZvuYAxEPRRwLziBpk/bYMkF7Tp/E4vH28nkjtGUFnEyOJZz1G8yScJlf8gXgO7tCPqMGH173SsRHL1Lzr/orlilI0TkyD0pUY7grKpl/B7otxNcsV/Z5ammBoAWJNb/YWTg15GamkA5LLHYUHGNSBScoAQxzddNc9T9ZcMLXohD4yDvrmtG48bQ1IrDLi/zDbYYgaBkyZU4eo3wtEOtLlFWMZIt/pmOlCxTmXCIMeNAWLI1Iy4c6JwLAeNZIk9zII47I6u/r2o
brHa5guvSRSb1GnSsvHzoN3gibtEvUQvJck7tY02tQ0ne6T0qVVcMx3T/2Jq5Fvwq8T+QMHA7h51/jXZ3gChDIhMbF5Jh2L9Z7proFH++7UWUK84oO46BX2XnymHio+NCOHyAJ6hLs5YeZhYA+hvJ0usI0RuT/NQU7GBY4Xf8t9VKRP2IuK8KaUBf55qR3RwHiBj2h2c2ClRMnnX2zLOjS8l1BrD1amMeZnpBXIDeaZ/HbVmLTIYa5K6+dgixZhs4IAVuczVt781HpJpkCBqKTNaiD4oVyORBWl+sC0oVyL91gaNO1lyPEvzAgzxyz9EGGJyuhsrfQaxZNDAcfEyS+Mnk4yiWifEwjdY5ljZnGNs1nEATNbQF67x30O8bqMnA6Luczl4t6XEuKMe6YzWTOU8/zpUFM8373Tqfxpqo/IlRLUh+nl5dekXYhGL4FGs0oipZWzRWZq8j1d05iAs2vCnn1VHxQ8GxzdBTunzdYGLCZizVeI/kxmbgkomkL9RrvTMAUpMPrr3PpMRLZbscLH9Emtr4+IHCKGs+K5K/qZ8RjApgeym/s5mV6jdtRU96Kq/pOHcSmGkLye5bcYnKCa9U6734g2pYlI/ofB3YMth9otD/S7pAZNlGZwDWs64pbhdFrVWOsVrSmxYBtf4uYb04HVDzGr1t/MA/B6rytHn5ETmv8YGHNiG5qivs4ZXJr8wQfsOMGNKly/S+jIxuYaXBUHUAN0qWzZpIeNhfYDebMNf4OOH6AXVGJW5R26kD0JHG1owLlU/PrILsAXeVg7rW29HyvoUrPb6tY8QJXtJowi/9ljs/0RE17z0E77/ZmgRFn1Zn/hssl6feCheDWk5aaUNRYgD2Bdx/VFAote/yftocCStT5T1k2/kIxNAIZ8o
1+oT33tp39Uf1Md9+C+xc36QzyvsgYA6DCGIVLtNgbihbm9ePVTCbk9Y48cCDEuMbYXI3anMAkjWW1yjC8WBw6jH+X052Z+cbtZvnSRosH8ti3FUrQHzjKvz9WuqVPtSZM+1wwoqdNVaD1djcf2uXC2XKs+5iKINWBWEyldszTIpzjfKbIJB61gPFcC4fuDvCeY4rB/8h7/88o8d1zhB6YoHkzjdTG9oOD3L6OyEGWT6FkvcHUBand+jSRXwwt933bOTSIUb9Icqua9q31h1rtK+Az0U0JBxq3aZX1+hoK9ddl80f0+pUE/ynlMdWXSKwLCYSdPLzj1VtgbqAiPMwg0yeyTaNHoqVw7RiNPLdK4uEHztqNiaxMCXcXkoOjYPlfE++rraVS6H4Y0oOy/oazRiQYTxw46ga3VOcDyMMv3BAMj3Sv+VhoaUSbMK0JiEjcFWssYlmOge3QqUtOoZrYBmmh6bh1NGpLZ/PKuQRmUrbIGXDzUj0haZ/LhmUp19sIAMrppA/cYRmhb/FMf5Zowhu2g4IrqB3sKmode/I2308YOBQjNV0HsAu4EHnsPQ4zyVC6qOf1VbubWMzMZI/EhVisjYBceH2PJmCT14CAV4pFuVkQcK68HrrgNho3QLtNVDsb/uRQQsmx2ifsj/NWAcW3Ts+c9nytGW1DND/wttFavWqPqCob8VZDmyIaNV7Wcni/o9AgwQtvd4foDgMhvdfj61NGjH0l9KsTBDrIOICr//SJtaLa0YObFErP6WdhUbxgHKoF6BPyOlb2hXVLS538Cee5wbdCLGJTfoX8cyF3GfBCZyY8uN+jbgKjMxj8PApzrU9LKR8UDGO90iT9Mh/Pcmg0f8mmXFtdWriBeTws/dWsPYigknnZzr8Mkq4gpR
3MtIf48OxW2ZnbMUizabirMUeNcbpq9IhJZyMzj/2hhjonDmxR/ErjvCwwYYpM5svMFgUmHNGCu5YABessUhoJbKnD415FLQS1+1lYz0sr56veXWFVnOlQ6b08qcvypqOFnF2qEGIJ+xoVDkxKf2X82qQrPK3VqZH2PeWi5250CdOu2GuLSaKNtX0o9Sti/fENn/k3+V+nPmiprl5jkpfyaCCwQ+qy54ANugYj/xr7LrtK8lleykQZ3qi/ebyIOi8WREhrFDgPUDn1OzaDu6YhvE5S+mrr/JrX7A+GqHCN8Arw4r9IKqU7aHSKWJabh1h9xeyLUWK/1KF7WbCfz9iVwuNtp61RtWE9wk0Hz55qr+BsTnlX2SI12qEL84FRGK298n/TAZjqiAPgQJNVmna5eKCHyTniADLupLKiZYmVy8ofB/6cXy+zvsBpOAdRJJII3935y9CZwcZ30mXHdXd3XPvDMayeOZMa4uBB7Hsj2AYsuyQKpBmtFly1xLyLK74QvLj69bEGYQXieRPQM2xhCDzREOQ0AWEJPECoYADtkYy5g7hjgH4TJgsoRwBoVwGAxo/8/z/1d1j+zd5PtMoqmu46233vN/Pg9eLH/DZRjUYtz0ruotGHcNXARuE4RmAvNqCBlcJUHGZNRW3j6AKD8pBP+gxGXkAPL9/h5yXUV76EtI+yDUwu8+rXygD5AWaxTwI5z0l/D6/2mvhye70d/qNUTAjkypXZK3yv0J/onxHoaDeWTDmSzbhqiqLUu1QL4Sdpefq8dRVMlL1P+BF33SXqRdkbcAlvUpO4f+K/y8s9UjJzlkiwzO7oTstunlWz21sNvDWPSkHf014w8vlzLCrV5IbQVPkbtpUKitHxNkYZmAYF2+HzXIZtbEFWzkDH9f
ZHEB55o4nuumwM1NReWgEjVyMxzlWbZoCuMQsSWkLzRYABiVFMdjUCMWF4lBBgNBsADHfsCzooPKTMjOrsvxa4JMUUHGTCMogUEgv8ens4+BSkFXn9CWKRmQSqT9CyNKgA1OGXrcTpHzvu4tECXVc9eokqlpxoCp+qSn7MN3e4vI6oT8/LfVYVB+FIcUAnHhM96ipo4G5d/hsKJQ/5dYNdeMppyg/CdvcZqyFTMf3T2Bezeid6A5ZaTa5k5xxkNbTqNHfPfTlGux7grVNdixrosLqDA+Wbfd9VGWXcQoDtW5Ebkh4qLPZSBQAh1Q8Fh0Bs2BlBSQ052t+MFVqOFjZA7IP8l8eu01OIjn3bX4G81P6gnfTng4gco+Roac/BPgiWvmc/mnCCnplD76e3519fjJxtX650kieZzU/xpIE10qvOmLfdnKsp/FNXFPOmCqUgNYW7GQGbaNEbzf7AFU/pTQOlTC2KASuuCdmzwEjz0nySGgd6eX8xeuXL68fAFFeJROXWGr166Vv0iR+wL68/yL/RnTina7/0JpDGtyN9ItrWn836jp+f44/pnEcyLCRrbsxbbsJctFAwvne26HYNXoIEQ1UkJALKz4pbzy5fv0jurK3k4NuIBVlFoidj7Y+xAf2LikYxBA+LGvgmNKbSOMuCc1IWK09ncYfktu5Ag5MQCxbeVZbzck8TLSFSLDvVEZXTrtfgQBlH78JLdvWQbzC1YiaTZZ3qTx++DCOgSNql6SYl27KpaKCTh55JE+pCU0jCzvoWwkVBYS4m0z7kp7L/mP9d5sQFnuEFwQaPccjDSHuFCRMFGWwmrfjrAOynagipt2Ug+kAU32JtZOn0nxcoRgEqhYskdo2PzQHSGHigIabsaC1PEqNko1HZOI/fMh
M3IxWCiKw0f00dtlrdXByoOKdVnE8/c8zv8VjP0jgS1i5Sc8gKR6wCEAFOxscIgo2jv63Y3y5/Ny9pGARu51z7aIgDbTY2EraLvbAk2YUAg1WojaOolIsc5bw4PsFZpyD+3XMb2zeNQuXd/0h4qqE3C26iLiW2KtYhnI1y5owJ2nNvZDrOiCBoBN9nQDKe/4Pj6X0hQ9lJP65wQrstn0xrZOLp9VDFQ/b6iEH5Yn/B5RtGWNu4FW3rZSCpMNTLZ+9yo6j8eUwWtWii5jg9127/NJOTIH67Jv+9RhWaSfbCFV7WrABOUMvNryj40ZXgyqixtxcWN9MeBlrBltfPkWGAJ+4i+51zCKawuuNntal8LHUPYHQ9mvh7JvQxljJ0C9CLB7BXsJNfUX1Cy7M2eTtEmjldMYVv7UmlUm82z+qOO05lQCMtLQH61rGSOurXGVVHBC49kzGSYkedPRQUOptgdxIM73AeMgfyYXOxZPT1dKhmnGzFFa5376jboW6E12CfvsXl85Ym7gS3I2y0boSrfVRJyzwf4xzyP/NLszKjtovxBtsBnGSkKKy8GNsORs4+FtyjUuz24DRUXJjeSC4CDmO3yFJBYiSYCMDBrVI/dK6mgy3jSEFv01C962cTjTpWyEG5OAgrIJY0hRoXsxijJVO09gWZCxpE/gYXcJ9xtygt0GIqbPh5l1/fn+FI52sPW4FQSWKJeSRBuHy0uiNavpOFCgeJ+pWLSUoTwYzdJNniEdyZDZkze6PqWKtGxBnj1bobVIl4Tq8bkkDzbBkoNlzjA9AytC+qaxhwXYsFRe1EypUjKsbwkWUHovI/dvMeVlfFFWDeZ7QfgxiY+oB3NQD+agHswyIQMGKMss041zAvGmXwLctawsIU3RmqHFaN7r
fP19jV912zbE4w717hmM1vWXmBwzylp1AxEsUXmpd4ZNXNruNEaoET5mhAB1I/l6JCnK39MW+FtaP+uOlkG+vt89DVbjURH789Ok5Qlxo58qC55a+jJ0ZTbLOBn0o2+dKH996cGs+whc3dydQER7r3s61q78Ee5xosGcRgs4/Rph7dsI8wlRDX1Sv2FcB70e0rXdZ0Io9NIcsbHc600ITw6wyfNWyJLSLNKwgSWINeo1H4DrMp3rQjyW8XDPQs+RRushtVyp92hTl4bo0cDMpgxUnZHPnyGtKSqM1fibfq+HL64UAH4p5yfC6thiOqmV+RSBHdK9bXUTDpVRpDaw6vYV/a6vU6WaJ9rE/96LEI0A6+nEQCXDnqY3bOkXwN6D773B8NszEH9gqnwK8AW9SzPcYSPF1/e58bwl6Lk/5+x+S1DZm4DOdD2WLwxnarwl8vYbSzIrkoM9BIV0sDp1VFxtoDfQEXUs/o0BMo02oyRzHazDwrZOJc1uC/gRaQGc9O40joPuBjSjhW+plS3OT1cVBTYTG0Q2GLaA4tIDRhn2IwZTlDd/WxZoVATBtw0sevLPVNdxFKB55It72AOnQN2uFZHRMqX0EXBh4Y5iihHY2BTG8uQShShg/u6Ysvdu7HXH6nNTC4qGpML0WI3aNoBqNxXEmhV7ehspF5X4zQmW22xbzt1S7yGPYkCphMGwubD8YP2hyD3jKOiV7T5hLnwNYEQUZn76gpFNQCqQdjhdk3w26giNegwp5EitWlb2i23k+ckf2dMtSAYVPUB08kABwxSKyfT0yNryszBNmkunCXAbmfdTOEoUnETb1EslZUYDnjYd4VIW6TYn+kWihKnSvgPiUZkb7QMaW0m7pr0QT2BO5AkcN/qkEYqqufRenT6s
tlP/pEbt4bqFE6VEaCxpekpR2Ul9sGgBTLnFMKQi0K/onklTw43YfciRDNzsMQaKszQ/n9pP+gS6I2IlsHJAeRbVlOp4niyIbkEpLs8Td4wO/laOAvOpvUDZNMo+dj1oLbi0tVAG1r36IdBwN5X4qdWHp4ajQiY7sbPK6MCgHmH51u9UQ6VpWVFefmbu2MfdBg1aqFGiVW6hc7tWtwI1mEKEBiswJRVp6SVgmPp5ATYsq0jCURvnXfUc0evL4FSwoEpTIUZGk0xAfbKba/WdddViBgX2i8lB0K+aVTnzz6zbvegqs7LPQMqCoxcVxdkWP8R6Xk7+Cl2m+QYZVlLpqfIqhmhPLk53czok5no6lAO52h0D8U4lUaaVus2hwSDt9aI0gM0GzYLMrVymeh+aav4rGgmiYAByZQwSFqMv/L05TPVBF4xqCpmAoMAKsATcD6N9GUm2hHHMB7ReJIphEuSn0T/GuaqCWU+nKq3i9ayMtVdJzgzZV3fGIG8uSD1sBYkqcRp0OdMLwJDGcL7+u1UXtDPu2CbRXi8SLSVV2QLWT6toG7HYqJOZBJunkGBZu1iXip6OK1ViYpt8VoEJipvyF1WJBtIm9p73+br3gBQ7U4zldguzFMY89ahXYsQJr1dpSUGPRv5o7dQ3iiKOjipIfH2IpMyoiLFNqLe0iGx9sfLJtgzJt1UvMbNkTBVFr2W/9kxzKa4XGZE+FtiKlJgHKggisLpqFZfZzWGo1MU+KFVbsrF0R7itdsfL1RtIVLcOOSJylZvOxf4MoyjHn4/42BtDXpGKjeiFGKe0qNzu7fAUtmxYhaT/lWzpEVa3SEPHq5r8B+Ra6PnpEiB71U8PNmaR++SDIhuBcmnvtDbMllkvFVF4CG/cetsz6bsjazjg
AsFvLTsEiY9kB+RGT8mRy6MjxbS0trROiPdFtQ+BsyJaVEIH7X2tBRUJ6cTd03W3FXwR8hTatuvSGXUv2alt84iUoIjDdI23ognWKXOhMhihaTqR16tfQDg/pExu2VMdbYOukZ+F+gFU6XFlXD2ow1s5z0VHOCazUvSpfbS0dBgrhTugT3EGdELbqrOKNMtTphg2yTaRwdEypMKo9vj1i2yVMxCh+gjd0AP9Xt23K7ADYg7LUBk0axzsGJ5KEEfTXQp+uUW2A5FsPS5+G6gtdIz3vGpDrhRy62VjJCCEPevscNJdD9OWvCelypdquEaEoHe/jKhe53El0MpGVkcUiRg4XgUSjYugMHCQxfJ7ow7eA/KjJT1xia5en/1etXolROTpSxPI8JpGI22WNZ1aHHCWFYJ3r6XUpOWZLyqCF4oUDidCeQ2E9DNp2KH5KDUCWrUy2Np7mzanDaSop9BUTOKyzBRu1RtU/Je9IAA2tywmuoarJFWtEOwJE1KKaEim4QSzO4pYtLemrnxdW/3RCKOiQshwGIVZdhyYQlu66/GrLYvIKORcJDVKMykfDeKYW30OP3d9ilUKnO0v+wY8Hi3mLh6iyRSlivgzqSbGygcry10fxrsArb4OM42ul0Adf6PE1g/q0vvK9r0euK9UbmJTbpJlquyTmtsrg5VZLsW4erDk1dv2UQdr7ea8kDqjZ0S2kLWb1/HBGMjFOo51reNIvk5rOSov5GgcgWlBa/NN5BP6EOojAG3M9MDRwqGGpsr9fcwTK7QomR4APpO3jkjfA7V+/7IBNhFAQtSVdQyNG9lPQ8gILa8jhNiC6XVdPmKmVxXuJiFwDKq1Lp+U0ZmjTqFN62x4H6lv5Psi7QDsn8086tefQ0A3GOFG8yZsuYgI
huNLtgd80yQMubTlTIq+XwRqfxkyUWtAnTQqcupFVC3/xgZBSFgDdOkjtDmKSBpEzUdjpsIrdkllxGKuMMb4WpF7Dl74Zj4KI1TQkW88s2T+72g+ZdJ+F+X0GY5AL29qT9I+AsaLsoKXmaw3j4D2dBntu6n7B+WK+1El4WS6fqpVVHYI9/IQsqTuPhEFrrM6ke3z4G+x9c4f2qq3wIaNFTtYI5DYl6nCBRlPxdQWchBG8JUDjSKHbYX6Astw/0af2NBzurrLsq2h2Kfr5gkIqUrJWaiMF4PW1pq8PDylJr6ueJk8G7TTDHF3IsjLQTdnwF8BSCEaxJkdS0PMmVLgJ3yYuJpYh3NE6KPpvvOdIX05NnGtaEi3eEqoCB26R+2Zk8Di+A4Ma7z/B/3VDHUWpxwMBgnWwbSnQnOcn3Yg38CpZtp4YTpWzgiJAnCa9BhTpqP32WlMLEwrelPudO4NKjTdM20VTM6ylParcpx0loKbpjq8G5XwAp2FsF/09IT7GEJR0UlqOQzBZjmqRlYjo/rMNVmFDLBR6UaEs3Pgp4QyvsJ+UU8pBNPAen9XLY5U3e+evGZuQTaITxkha26Jy0YmRRO4zb1ahscZXWZdc8Voy630/u3kngYb+6Pz4LiVkwGs71Duqxt3UEJYHgE6Q+5nL0/8kRV6/ETkhDupYPZft03HEMKeZrthsFKFa0TmQyLwok86b0gAlAXkHOMD4dVfLprqFsPOXH7r/RYgQC+T+hPX2CA1huK7dltsQTc0oikOg9/RF9DQQ9+dSELNA0gjtofg08I/jKQQnbdJZ4+G3+cx3JU/eX8dokGrtMVxpIjjEM0v7u2GI6CqQ+6rTw8bjQzdFEFMtVcv1chW2l/ktGwd5S/sQZn5zCSiCKJBJD0G
W1YuF0A9d5XS1HTCjLMuYX2b/NrczIfLRQsiRtrlInQJPVLyQoRZPCR0IlPgTjVGoX80XpAcOtZo2oIJJfv7kTAV0vgS2Ycti2ajQjqNniFXMKneApNRQvpbZSPW2dy0/muy/7C9l2/9gDZBhxECEOeKUQwbGjgTaY79MDOIMLmfSebv+EAVNvIwcSCJNT2w4U1gUVObwdDL4G/ALOWrUzbM2/1CxnMP8SjvtYLlhos9n2ZQKT8c3jFzj2MM0RW5p4yN2WtA7q3DPB6EKwEuNbRvRRzycncQQYSgLHX8wewg72/sZWxCzEcCeyRczilcK2ttGWo0DUjPpZPKi/Z1INMl0iznywZcOfMb8u0I4wlHGWqKQejtocXgOx/gyu4pikj+EId1wAogUlxmAWqch9VgCvdwcyC2Sfmz4XKw9EX9/YywfvHtegFtckugcCMalaKB29g4NJxlG6bVi78K1xkde6IG9N3jtE82g3J+FksADXrtHh50hGjynq8h9bvMSxqYnNDWPym94czRZ2LEHMZ9+Rp7TVBhhHlY8Lw60yLtMVrGfQYCSqwhjQx2DIkk8+q0IHxuQMMbaxuY3QT+wPIPUbwigSBt6sY06wYWF6k68m73Tl8jLRmFU23aVdjLAcYfo+bqbT5ElUsD7qFzBXARBLMaXbHwcF4Y9zj3D0EdnPyHYR1XnVRx1bLdYpn8/QfQEnGVPpaIBGy+F4OFsDQUD/A1REIfthAxnwtf/JZBMREUjsouG2ETiFWMjqiro+pRHaPAAG3UO9Z6dxt4PtXki4aIW+Dk+mkstSHhcEPmfGSqJMMfExkGi7pF54n7id04tCMyklgViqpg0CqxLmlPRbrqHXDDQ/QOYX+KsE8E/AD9LkV4C6G9ypw4Ni8SwNUI
Xs5yTb9JRDKHGIbgXmsJM7OpU1TfyM9ddq8JoQrSG5gRNYKs989iQBOWIzoIIwQZ0OZRE5mzWqXTvEpIzZk1JjMbKKycjQBfQs1HFKvxd9JotaVp8Ib55mE3T1+nZpLM+xqalPaypzCyDVkuj9W1wy9/6i8hTkR+bfJ2AjjpUO6JKrRwMTzx5imDqOAx2AGnTGK4QsQF96ogW1G0JE9jIlimZoYycYZrhgoF7j2BKB3sUEYhWz6MuwF7Fp6DJmFJPNKKUqvS04DzAIEGjOozxdqcbcDYyS4HeUagIjTjAbqM+dqrgV4yHypaAERafF2qNeZ7Gq+x7aBMyVvdrXAMV/WNqqQ+5tDJSoq1hgUitpuZNV30X/bidjCljB83+sxxwd54YXgdeM7VsYvEAED5Qy46nfGEgL53L07Lla6rwlod37xLE1W8YgQ3jzEc8R9jbhA+EEK98mvfR9QhtF4p/xqClvyx4pREsPQBOvrGq3EN6cfXQ+p/xeQi80gaMvBtvF7jQ5QBrGhqbMPuDeGgEKA+f/VaFHIvCyG6CJ2s1R1YSr92LzL0d/SrG7AgJIj92QKA1vLjWtEkz3pFG8FDMv3BMLHcJRNFQjoKi6hShLu0IGpGaqIb47Mvkzko0+8yjaDqdsgST2s/8EqA5SaDsC/vQJrXBmKNIKWXMx42dQ2N8cpfam1gmZd1yn2OEYuyypTXwXjoTsbk8WxVwW5wTQ+IZWbyDYjmHivjfvcM+SPS6zqpyIQo0GZ2QxKuV3ejh7DmTQG0olFspqPVZprskXeuU3ajKF+HHo3yGUTcRfCPIDt6FdHUObNejF0x1TY8Tc5/02MCOxfGMVT/fP93enu4JU7Is3/9A8ZCVt3h6zpxnQ+237PD5yKIGGHElDAf8TSN
m5Ojp3AVwaBFsvc196Bb5zh49KmsGtFoIY6fQ8U43n1FsR4r/jicy+v7+brnd9fnp2mldFcfrzsgHy/Dqt1LUgG596SsJRfr09b01qCTaEUbdBS/RjoLvjRNjjryKH6xSMKWPmiNIiMEgfSHlt39MSw+QV86sAkrRdOM9SwLC6LG7+YTllNGqGcbkNqn1WhQ4I7dCtqcb1DEnLVee9EwMnYRnZEBqxFYNQztw7BOlKG1bSBwBAEYSPAxw7liovUUgYmFAcRClhhXJQYGqBIzKIIG9NREyya91nA0IMqxoSZ/puvRK6Dk4Q02SdFUpmlzssOYJYoSbHANtZEXytKCBNkSilfO3OvKMtGoDen7ptV0rlmBI3to3h3RrMCWJUh71gEd1d+Bm+0upy7H3GXIejFs1wljB4j0p2GTmvZR3ulkLDArjKXBNxRXpXXJhaeFgGEGS0yjiBforfOxZrMYhC5ZuvfXZbZhwoTqSk/zad1KsURSS55U5JPTufiCDyVX93ED++2NSO3PG9nBINAMI4i8SJwNNbmIu7ovB9Jk0TN07XyK5msxaJJZN5AXPdJ6a0R5mtPIlSJmDdmqXb++ANky+1DAvVsWT0vRlcNR3baC/kjo+R55qozeTbbsWKUweHPipdJfNLrYSAf3zkIjG9XrJeNFdsUp25OVkdugr8xdNKNhOdym/pK512OhN1X5M+X+sSJgtkIAV68oRe4fbFsfy4D3CbEjcH8WyATPKjRBFhtWIfYsNUSpVOAWVQZy9wVM3IbE4Ll7IstsG/rmoY9hczzs18TZ9QHixD0Fc6PUbcH95/uvgdTj3h1qMtkhYFJ6gPFUmUJl+knDetAk4ve1KPobkKB2xht8g8N7NsAEHcrzAIGs0ZRytxb79yZt2JlA
UXPkn4Mo1YOJbviJQIElAL5BN8ZQlbxT6hBYFjMj6jXTqqD7X6UbZFjTiO9Jub+tWdSeIXikmjw7eFIlIeXpJT2tuysooo5GlmrM//2I9fUMDVczbydNdqVuNif3up8n3UgDgdrui02AUk6vybyI1gAyrvM0ItkpHhMaIKsAOqWwL0bZA00Nmc+ZSV/lgWdlgACdT3wcakpC9VKW726qw6x5rtfGMiPCOjDnSVJSJEzOkJM/j3CWJ4GeiBxEEV9pjUwh67c0N+snss5c7M/Q7BK514WWFk88hWcQjemvgvL1D4SsQGBIaDMA9wJQyjIctFYPOgVn1KdLa7z7WJTpuxKSct4YSrXuRhov34HHNDgtwSW8KONmDhcJ4NNL+ifv88cSjxCcLfzM98lsbdJ2E2pUHn5t07GH+A7q1T5VXxW58f/PL+KDfebC2treRiirfI8RdR8hRyk2YKTf0t7bLq+CkLn0P5YQ9kYdyhehTHaEH9JUhL0Th1ktYDPftg5zKH9BiPXQosMQRlJ4uwDUYD5nyzKzJ/ty/wtY99jS67FJWRZvQSat8ufeJdOGwUmwX10FhoxCNMDj02PrIPZPLI3O02xh3fvxek2pDsoH/SVFLvbdp1MZNAGZTbhU+ZZAucU9TlsYH4v9pgEngrJ1VCkKjTIy6T1RjJOo8FWVpCGLAaSGGUoHtU8rk3tcnsFg9YuP6RgPaaqHBz8aePCj2oMfVR58TgbDBfMh7SfI2vGh96ZW/3AR9nB1ji5oeugWBEBAl/ehfiYPq8vHrGRT+yjmSMTtFFLJlgeHwSUdXpOiEOHF+AFfLWI9GIRutBnbUPdw0eJndoDZhS9goj0kn0iPgJFMbxd+hPjh8AOSQAzXc2tN4W+ywjGrUe7CKeyX/9H2
Y1fEVVegNZsY3lA1tNDynfam4D9WaEreC0qtHGIicSQcM5HmkFdjhveo9SDJ9lhSWloQLso3LISI66tHLGIM1S3qbtqsYeFwkXzdY26UvyAyThPAwrf4Qaiaa2WqG2RZftPXXTQ4z59V5YZRJ4FBnOxQES8aNscZtITa1USCmoQJN0DS+tnhu3wEBZ0dpofn/SvzeOUW6uwo6Yh/iVq8LpBDw7Iwnb42lG2sLQsTujm1bXKpBdB3D4ZZ9grftjLplgqviPsYLEk0HmFfUsp16YF7vJ6mouM7YAoK9Dj3FtTXGJm1RTZFS/bA3kjIFDjAVn1ZKybVDtlGPiv9PNcGBI7+r5qXNzckDmJZj0ITIaJ9lRQoIi2a0q0RAZ2KgO4hIqBDxVz2h4F0HAXOXJNm/NJgoD02muEBswMgCEjDuyKZd09RNMV5d6XcNiP7DrZyjyFSIaFh8+CA7DUQEONjsATjuYbc/jQ+2JhvX6kGU32Qb5M1jCntbj690t5raAVW8NleNP+FP3nDJ254xzff8/Qn2y7OweDy5ErU5SFPeWovDQjWEdMdhl3J723yvD6xlSvoFL7CZyhfMN2D7Z4G1lxziz7YDEa0neYsuUjjBSmWOE2zaGPWYIA+IUirwb+zyuUIBu0YdMyiSgvY/b5mmqPe2MFfmTAtPtEFtrIWR8SER4thPuSyL3cDW9J1jHE/J4IMTC73eowkpV+VchrS05H3z0519+kOjaRK0WhINgMce7U5T4iOukIhTR8Ljl2pnzWfHl65BaHiE7IFQidxtMg3gNgUHFMOk+BYMYa7f+1w7p5MtzrLcA8tIkBG99iTKwQAV0TuC/j0qEaDwIzOowO6jOmcbtBjW0OLMt0g6raIK0yUyq8wrp/heQBwcx+Jhr4U
fodXRAuduF2DBENu6TFsTBfwJusrujzPaPjrALOgXHFvDkkv4DFvaZ3qEHVPItUge0hnqsoiexFS4cqf+5dQtPDcT3CR1iOSOXiLSKWN8IBmEHi7Bl3L0anv8GQLKRtYDAxAnVlFh2h0jNXFia97MeGsIAOONVSIS3Qo4X4ZHHD6zvYYnGvjcugeaYRZ5t6RF+nWw/PJYfdcBedOWAENpWXKYcFssdkimvesNM6/wHK5u23ILIhv7XY0sWzWvN9DP2QUcUnje5FDfuvTqMVHHPQbFZsWwmhQra4bK2du+5QvbcoIauedfEQaXz6zzcgmQoiPVkpc25Q43Nqxdu7kmXulT2rXyM0BncY3E7jGLwcaKF4VEVsRqaqxg4kK+EzVZLsMpWCmIjSWZpe5PGdBAg+0zEj9n6eWGbuzVAk2jD4ba7Kj7cpbuwwbgNotd2MNy3hzVH5bdmj3EmKjvTlh1Ay3vNeRA4Fo+qExEuoPLBZO93aDMpnVP7n+mVTQiYi/vDlLB6P1IDeoVGT1qlgwqSJD27K3b0hGzezq5v3D+p4Qmg1+SPlMTdfFSTT4woQh+aiPcD4dN4s6rPGzbIFNOmlEe/9nzeojJpsMnU3653zwIVS+OZAXkLBFjh4LL0xoyDaTRPRi7B2bUElDz+IhgEu9QVyxAnyxpAUTVaLCM9puEVtkxkxl2Xl0j7hXJ1DQZwGhWEFsSWkwJLkvY5MhuN9slr0ZBAg1Gki1RdTifbdXti9nCq/7ZGVUofsS8fAM/g1rQLDV45qbgi3MIqs0JCIqNZBqsLXloZIqK+yW169FntxngoohkNzg0/jETsv9p9F75F+m3dJ2n4pMSFIUUkKheZulTWLO3GBg+omeBuvU4W6kHTg0OQhb9qnIcMssj5QM
DBghlNwmdRPDLKrh0XJFzaf7Cp/+xo/cLiNuc4lTm5FHMUsd7T6v594fEEtH3jBHTdFzn6D7RX9m/8uvUfMibf+61SNtdZB/BOb6bdM1sKieyFQTgSMmxNIO0i9XV2V5DM3Rk4dsTNNzoXokpka61yVo5JPBwS5D6SMRS2JLBmaC3vYlQFxK34hWgyd8TTkjKCxjPs01adiQBMcGAhWCQP7gZVAUsGypjBtmfxL4neGPrIZZGtH9O6sb0mPVYeUZIJfP6iEzhc2h+fTPth9ZyEBUprZkOsAbQw3Gj0rhy2hjWOpHthHOgW8dyVuUQ0YQBCVfWpOkJYrsn3d6wGHZRwgWvHQPj2LgcleGYdE04PwMSZvqa9a7D4SdILZvKD/7RraDqGaeRfpnGrGuLRVoIkgFVV431hNFvg5tQX3upcaA8WysdAd7kPcncv+ADgAHRpggD5ZVoahBAIPsbDUrfjnUnPiZ8gSz+mkBkMmUcw65B1MAe4Qr5WrEWBss6zrHTQUKkZ7JKG1Z/MrVfEllix1AbXE/IPAKfXdv8bPHGZBFe3jFueVDgftTrDYroC4giBWWNlk0N2NkPtqeeSptgbQm9GHMeyriEwKdi0/Nsg82/AZh9jx1QXLWvcdXtSNWT+Sz5c8NH/XhI5RtB/vQM+WgAppVzNYUicQRQgefKte+eMKDMzBSBwlN6DPA+KJBHiBK2PZDdV9xFYggrEbqN5Rt80/TKVXCJmV63bmyvFT76IGpEprHrACfCeCCE25wBKcmOi0sD5eyRy6tRgP1stDAVXZQOSuaamgUOexooPM6IP7hNwA2ohFXijmmmkSicZ0I86efC+nTh3ruFaHM7lAtqNrPj1TLIFycusXgk8Mt+meOgQlFWE9F+OcVebldcCrN
MaRRNVGjzlT1E7tGXIZcPfJw2h1leFW7W6EPPJVXF/Q7yq9+25PPMAS8nFgFT93qXYJGuEzjBJkpXGqwQxH2SXeyunrFwjT3fm83kHhvewGxp9Gb+v3uvtDemmmm0OYi3urtp/9HBN6ipWXLKNqvFOrxHqvQm2eG6oN1M9q9rM56zJr5K6/GPgDVR97D/5ujC4VTsYLwDXSMDTliXvdjgAZuVZP8d4NurEP7u7RGwoImI0t6+O98hFJhgfguk5hy3CiSyzkVxzQk5GkdRJBS3o0ReK73dI3NJ/MuxQJ3c6B4kQ0Ryjmy2OHpEsAoGwvLJjvUVW6LRhisGY0K8d+obojciXjKoFhCuNxRDknT5GX7uQa4fw4zFXveA1vmCU/Xstf59EfwdXzRud4lW2UQcOqGmpl/KahTVJYi99NbE7PBw62DYDYzoSpUKOqtEJdWeS1AIXDq53epPRc6SoUcOVmCj2QS1vkxL9dd8BUI8nJnZdljKthTgyUiaEquBFs1GKOFop6L3L6sMAfUUzVcBGwQxIKl70uW3r8IsgtleZMe8GsXhPsCbUofeVvmXk3oUnSeemG5rC4pYs/iWouQIsHm3q8G6a/RxSFHbTkqx9sVJK/v3uZDSysbmXt9WAWN3JcEsZrAcmLvKJ7JjCaua36CooYd80HOFEUQgJLy/f4iA5A0qovRV8hYToZynmpjWlL+KaWRpNwIu+3nT/jd5ryv6i/M7tIk94RgSGZxiAXlBMR0eGeCQCnFeu00NfrE3ZUyskqGznH59Tm/3czU/dEurK43+fCJBZ6oI9+/G29bQeYJoy2w+tDWTyPuHAxcMOOWXxUd9/NQtjOrM8vwI5+xM1AZf+z1R2IvjmP4jjygCsvaFmsDGaUQYt79zUF6lTus
1tKkfAttaHgjEV/ca1XBTCGstvQ+ZPESnTYCEYmuBt84P0/dVnx1g/AQsbsx1rytu4hfhfotKEdKCje5fLyMpw/4UMfSi31H0wJf7hPQSi5+zqBAw+P8QaIWV3jlJq25V/6Cjh1H/8AC4ysD91FfRI+oglwHqtBMT3pFFUgYyuCGeSuCD600a4f4nNC76SIF/QQaY9GaX63+WwEKY1z9PnG3hxgEVOD412EoXkb18Zgo5q0rGXgW110dDpoeb/6NdjA4Adg3bWpkpWIqzTHa0Z1swEHyvGOyRcbuT5WQICn/RB2r+rCmLFlyFjCpaKIHUdOuY1o9q0GmHnRPVV1whLj9NIucI9V5lUwuOMZTtb81sougLq5Y0KbS4GEhFYVHkU8h9R/sMQWhrxGgkSEiv82vARg1htTTxed1YcHS3vY3TVkfdEcMiEBVzzeI3iOR5wdhZNADkLeiHtVcc9zKGuzIcAJflvwYN2uatBN+hPYDqOD40vfzbZm7wa+M0tkdivQfdb2HTvm6Ip+RmrxQFsL6Px/fFtQ/Az0MPS+SH6Ef+EEWc+KGIS6HCZ4JMvnTwG+5QX5nWZo1Mz/NeFz/FzcajcBvZK1WK6tgyLEWHxwd/vWYNb+esObXlWt+/Vm05ue34zU/v+av+fm+tTd/dvjmaO3NkXtMlj3Kswi/0lvENfSpIlX75bt+5Jdf8twfhBw/RHOLqHQpghIVTqCOhgRPA6Ymt6F9pnTBZJ79ceKnFeUhYHp9hOClGia6DeJG2NME3Dm4vKjTxTVLNqmoGVKjPgDocD5lzjlIv+UdW6WguZ7bCjUlUZahRtdmn+f+swhPkPrmZ2Dca5gIwOgkjCjS+GG1a+TqWJxVKh2nz29zl5iUhHsS8H9A3fIvUHPl60Ku
xnJxv7Le7Wa41I7+BXJJ6SknuSVPahRxm+xO9Mkl5TYRdsdanlYVDDkMr93NR8kkVCqdoQgsysC0TZFyEo3ewbf/8G6g8W81oTdRpwQugPMkIXPHBRq1u02EBkb3nq8yeKyeVpWQ5gkAr6HbPJ9rZBLDkGSpDdSKyatqpZcS99d1ybUuH/GUio2vbLj3BhoCBt+f8i00YHDwaH8JkHRznl/k4X7k3cSsUQgKKG7DUc+o/IrUzcEKD5GC5urmgmJ+lX/0BU9j8BtlwjC/WGl0CG+UL1bZJkVU5stlTvPTgPCqlIfyCEleZnlBdH47b+7TUEDpnjRvV8xsUW3GrHz/CqHNt9EMq3VmdBjk0lYZyL7RKlfTrgiBNNrwjhky9g3UXq7YeQsMAYmye+ZxtsVkKTqcLHRFBn7Pvuy2HxEKu/yYZ+HIHzwhE82VWfbxitXSFjwE64uusX2pvPeH+oyuxGFQbaGyFbq9Os2DwzDOE7L7HN0ocfWDmXtvk8Crq3rNwnQs/th9yzfZHuq+X84e7Mm29J6EhK25xfxwLLXLFXdHsObkZpyEND3u3p3YWuP3pchstx9cJUKSdLP7iqwf5b13R/CU+LBqPUV/59imy0/wAoAfnw4o/SeLOIVzvAixdNW3ttT6JqivX2HPBRbc+2wAAQMemiJFDD3ZLyL43SxsnYQbT4XwAfbWKiRY7ruhPno7FksME0Xol9E0FrEG29Q/Wn4XZsSwJpnxdMeNyld97b8vGhg+ZHRyfzpYHGFg2QSB4E0w0N2Y6uLK9aqiOBiAa8IOeLZXC+2zwXVB4Zk99FSiFABzBkwXc6KQjC8NCwPMfkNPG9MGMBVr1Kwr9ma/6qkX5kalJndf0W16UkfABM2M7nzbGcwymWZHzF54oo7H
rlYWjRhjqK5RASgOo0KxAtxYFRh03dGwMtKEetwJFFoTWYUJ+KaqC0VC1dqrvFPoe/j0pxFFv5cuXHnOfbIJrY9sQE00dOF+FNqIUQu4DPp8ER+hCrWvmWyQ+RHmwZjrt6zQfLxL1ZKoPH9hianvq8GiFH7+4rJ6kXGCOaQddam7uB3UUqx7ZNvObszcFdmnNoTrVqLDvrlJh9iJ7ihOn8+vu6UwE8OSqBY/+/s7VqNLzOwgE/3BuzcukKn15+/9Pb1w+rz3DA0N2ul5O576YPendx4pvJ2P+c3/Z+pZ77v3jiPF+otCZahYf/Pg7EVhSpNCnA0/uX3oycc/7JOP55MrXbpDH/Lq5vFBAfc/7Kvv11cHWsDQkzuGnnzYV9+vr75KngR9Z/k/r/9XbYCk/MsHP1cd/vy9fwVg02Bt3eZWDn9hnHX71Otee8urR751St3qs3hDONwsfHLH0JOPf9gntW5X6lcl0ktfJ7zqQ1vo9KEWOvGwLXRCaxGd2kKnD7XQiYdtoRNai8NVC/3s7q+/PFKA1p1Xf+KTz5v7b1/fflRKw39bnnikOrr7SLHh5xpC6uUb6kF0VF4hP6t+P1qcdnMxuXPy3J1y9Vt3/qZaq4B6vcEKOiHjbuj+7mmnFNclMXxdxPZnq+mG5vu6jO3/XhlokvW51MWT76fKO3E59oc75jdfd0t5cnSpX47tpkliPZ/8Dau9J7WXEy98QXjeK05/+8VH5fLkzbl3882FlZWvLeSxwEKY1Dr7+aTWUB9FWSj8rj35o266+ncvOiqX168pSyvp3Sz1lB5R/Y+QxAcqZGZ7pxyjy9RJQaosmfzpcjeSkTOALjbV9ba7vGvu7GJdDdQW//Pgdh0GHATagi8oj3aZ3sy89BDCdBMvyctA
rbJFoN3GlyFRNDzUE4HAHve8Z8kjQDXsRrI+3SaLdYwoKGnl8vWprNxl2C8nn1fUOErFaPncg7lI90n5w+8ztqehOdkZNmTESF7K2PoM3TwKnHRG34N5HnmWh+CE8nZHh+v3kzTpULl6gkRPt2fsGgNRYjxiHi5yiU/KyT5jEsIhVKcILrH93TZ34na0oy6Wei4sCj2itwRDF+h1qdrBqtYBRqCeOZp7R7rGARYgSI6eExm5qDx7McyjBRvJRLk+H1Ao4+Uc/oCo+PTdXQDTnd7vrssb7AV7XErvepbHGxlJB1vn/tDQSvKqY17whKPs7urnXajWzy2N35Bh7AvWD1XX2goy6E+Q/FoVd3z70bfYYX5cpjoybIOiffvNtX69ko8ZEvYhpnlDqLsvxN/cvUj+uEN9xIbeh728rfEL4y+i6ZobJJ/CE+VpL8rANrq/Q98A8MeqSty//TmM2UhVYSF+oYzuh2+JYkLJuyDuTeQd0SkwOWLKazDAp7Lp91XskA7WEqW0DBBgw20ButYOfM0nQ4vnXzcS+LDdySlfvVb6yR1AC+H7lvCZmeaOtHMN2a4XLJnL0of4LJp1B+fR4nLJ3BuD+UXpVL6xy5BDaZah7zTIG0XfwTIQIF3Zo1SK+1oc83Z7SIIqu32X8ilRaJmUgcfurteE50Q76oceMqqK4PaHGVW2MieWoyU7BNmDB2Xgrmzt53apYmLChzrN80CHJT0wdVdiXh+1ec3wskFtpISI+c9Q2obmKCdJg8wNIseLli4rT4uvoh0+PFTe+9JI56+yJq2du3lr0RYRnb3lEVChDmZwJAOOswi2+SwbevHaD8LnaJWtjGrSHbGKc7W9CUHU0yg3Pic84usI8RWJ1kwr9ngw9DgG6HAlhwoCYdtt
EbTHdtlYgoXMH1SnRw4uNG5DWmdoOBDWgMqvrmkh1NeUH013nKzHveGl9iLGcw2vjFhMtcIPWSDT/48LJCFPIgvbxPbDtQ8C0lN0T7xJ90M5n97EPZHcRbr9eoNrcgkb5Zz6cujh9dUIqxRjqaLf+lCuAz1o5wGVNdhgzsmyn4VheDhY8a+CwJ1A4K7EbWDkHz9C/EbPxJSfyvz+QwgGJ6v/vHo/fuCk95+mRzOulZGU8f1fAjagxA+5+oPwQMdX6sM3YXDIDX91krgCOHyDHsqCcWQgPg1WiR1H3o4xz6cf5rqISbiuoRZS2itV/K0uPzB06wO1yGcPYRWui8w9nGKqr3cUa/tRAj/xfzvPP9jbtPN9R+88uvOmX3zlyed+5didR47ufN5Nh979g9v+DIdLGx75y48t/SUOP/KdN77pTW/6pBx2qdvVZYx9sfhfW4/dKJX4Tufyjft+94+2y91Pevy9R57TeQ8On5/v/+ind92Ow5NXe6/ZuOfDOOw8Df99Vg5Ba1g3Ld1aYe4fOXrzaCajSzrsxL+EHJR2Hjli3+cZlcc4gxIZY9OaO/zZMPSvig5T/zss/6PS5bNz3/bXR763/ekYMXX/3rny67UEceLkUE88qxPR0X5zPVfeznzvM2UsyYOfauzpRFbOvZ9/97eknI5f30o/VDWefiJjCJ6toZ4tAlQJw/IfP/SoXkHR62SjD7305sFd+DkYGTcTOufO1WjfdB68vX6Vnr0pugSCkb5z9GqeFFXyrXfddDLsHQOJxp2DkroichUo+f5fzp/3je1H2ebD45L844Md/OhRBJrn4dGC/+jdb/vYFfc2b7pbev3dV7zqjI8u3YNOjX72BhkjX5DDPLRSdz75CV8d/9cPy31fCf/q9c9e+Dju
e8Zri9dt3PO3OHwtx8E/yeEReSrYefm23/7V71/07cdLPx85ksc3HzlCg0p2DpcBBOUqT0yAPJ/VVX9Z+dICmF6ZAzORZR+OZPojmlu73z0QQuAvYvuiG7fJmSLq28/VHfJTllWkS8ZGqECkmuEeG6VTtyqAT8T7OoMtH4OsUY2qK54ky0L17ArvveTU4vIGl8WqAOf+ujlab0ov4C/4r+4JsfqWn+Dfwj8CV8/NhV9+Xi/IJ99rR96RI5jY7B+cf8AePcG/R47S1vRNO3l/dVIGYuOWMjpUnkADlbd9Wueaf+TIEcJb/bmcAGpDY/7caw9DAJKVNzic66emVyOgJ60++7rtV96JwMCjgxXPWzlKd2Ttmtt++E58Atag4EgR1i3ym9FhC9TKo+rmFBaySDYEu8t5IlGkgyYPhyaU2WFuPjJ0ViavfMaQ6uoNy2jT4PwblIxRltbVz7LNDBIyIkr3HYMQYGad+1BiUZBDP+WWLFth3GCgUc17DPkAISRBjYGwTTbRDyBt+x+amtT0Wfsrr/DPDufQokhvRcDb2SGCif0nmcXsv9PAGn4wjz74dvfram2V1uF9OJNlWyr0E69cWdD4mCpzU2EfsYWf+GSoPIx1VKSf7bGQqHTAyqTcfI4BuWYEVIbWs2qyN0s5w68J/TOT3eDXSDXRxlOzHmErtCjIQeajMWnQevaV5lRmOZMLSrTkuY8yxk2W/bamdhklGH2Q7otNTVXRuJoJaaVrW+iNl7Qssi17sx9EdUZOUuU1ekVcxbP8vFl4mpkF72v5e0GXeXXubh9E8nLwoGWVNrjhEU47QYbSiahId+cJuQvnvacv02jchG83ZBWBVmXkiV4eKaFQfIFGOzDozsuuQKyGr0rKGjfnd73+SOpHsfwv
Uprlr3nMyo00v9l8g6laoM/slfnzDpLZ9qfeQsdu4Q0Hy/Ag4zKGHziYvd23jOcxWUwSCzneNKXkuAeilSpjif5EAALeD2RLjqgJRufn/jTDNNT8u6DEWIiuBBmhMqPwPpijNc5ylOACiSha/At2aK8U9XITVzrPvSqxwD53dQQ7+lR2rT+cBL7RKA4JydwmgDTzKjQZHM0e3Mr4Sk100bB8pobDbRKIqDa/QgzRgDFWhCmghlMlHAGzQkFqKkQBc0xfBhcN7BzlLFItPfU1erklAFeUtqlBOMGOrCjuPXoC3AqIjUpQvkrzu+9FWZ/paLcelrUuvPYw7B1Dx/HQcVIdM9cjGKLi8odw7YCKMAcf13zzqsOmDFvcdpR90CZkbnZoqVJGpntp8qcWLQXgnSnAbeK7vZjrsrm6N4KGuZTW0FOgvtk7BVscQzjLOI/lt7LIJVimm2zQ8tM/kuLcbk0EaGhADu6WEVT67j2c3SXAExCic0cAyJad+OfxgKQoY/ctcJgpWXjeyt4TBWnd/8kaFq+hKcxsckXBRfAaEgFiqAZN/JmgdX41KkizSFDO3wvU+tu6tWi7j/tMyhDF6ljRkV+WtvJNH4h5K3mTKZbZrW4eYDUb4ZthyoKL82amwTIbgY7WdksGhFqd6egZpYrgSa+nIK9GGAGHcaMHv2sVbMNwipjAUfoNkwoCG4JR1l0NplhGpDApCMqXf4guGp5xRhZbM5bFiCKdoN0xIlZeOds7Jt+ByWOrkXqMozKj9xe/JvWP0z8p405ne/hyxBHnCmGv5FRYAtm4n0q6jHtMu5r2okwClsGh+RGIKWKAosZ85oHhRpBddkaPJokhxVAxaL8WQhihAH1de+3r2oR4JaJmvaCG2QOdoLOSYMjc71Vp
7CYblJ6mQtFz725VnK4GtpGUsQX0FjHfS9aRMRD3rtMI/1F54hOezpdYeqCBrE3RyuW+AvcV6xD/f01w1eH51rWYL1EZ6Jl83VX5GM7On2xcwytu5xBd4Ov97gRSYR7PYsPyKjiiJmiQlk1htERcQqpx9zgrzSF/6NpXUPCOX/4T1ipMMryuO6Faf3Jrd5wTPV1Tc29Q86rGWrt8/LBUjiiKayv4QR+wp1pBj979tGiVbrexJmjDJu6vEjjB4w4Y+nxZNNblE4OSi4l8/dOn2bQMXWfu92UQfy8MdyOEH3HR2ilaW/fSiMt0VE12WDc66rtg1/2JdJ1UkrQlpHtYARoJehK4LBhqTY2NwJueWSq4eYwpsH8ZqbNkvrSoyn9pahv3KkRWeX5nt4k/O8BqAkRwRlNsAT6yrmrx/HEPE4lYZzKmjgO5EIN7s6wbciFBUEvCq7qWKMoUAAXuWzuMnlkkg/ZGCIoMiWKcYm8uf5wMbB0cjIXe1KV0EiPbixmvIHAeyVMsbx1ZIImyk3duxaIG4M1enhzDkpY3ZYjKQdHuycBGSp3xBqO++VieHTv8DCwHyEwdH7KCPIlfMG5pSwAYQuRxnrkPB/wASnebuW5tZoL1CKGdZIbisrR7pmHuM3nKOskuIStlD4InJljaTWC/5Rw/O9wiA4aR4IgfkgUK/M5jT9H2ztv5GNa/trbp2BMYJN8mDEYmJeKbl2D5Yg7ZnHw3fsfwGyeasjAHrOcOSHmTanVMEC2gt6+TuxPkUjSru5Ne7vJmBRSKxlTwKYRH5+mletukgo+ighEW+LRap63vkxqEahLhKFyupb4pIxKk36riU2kiixXELILkMspddmrNiIl0xMS68Ixj4Rk7ZeGJ64Vn7CqZeoOFRxcyt6a8
cFBeeKsUaU/6t7I4rAjIwJPtOcYYlMG/3NEMXF0K1H0eaWZPpKNnQz1WNmg7YtTqcCHwleuO40/aXZeLYGgWTt/gapjvgzCxhLN3vDumTM2erM95rKAhAL5HWO8YjJPSb99rSs1kNbTEyDzuy9vk4XVkpMRAOyzvGpNqMSs3I0ihuZrGcaU7rhqQlUaz7wQQEkAcvwGD/0odnUSo2UgUhjwP+u6TSQX9KLfPe/if3jj47k8mGhs0NEti+kMRcMBvlKXxGR0rBA+77zYN/5A6EYoSdQuDS/+IlgmElLMyXQj/RRYRYNIx5OgCGkiGIkE8snBIf7olxoT4ylWpiOKFp8T22WnU/CB0+ybDo/ggg5yLF+DnqwM/WmHmk3JAhyrQywuOV6u0lF8syD9nLSxrJIgcf8kyje9n+n+AJYERNif9JeTwDnyVcEIA6ktjcEUaWFRoAJyPyIi7oPwuSlC35pGo/DKLtxw7pemMpmlWJtQ7TftBuXqcWq/qmvrqTZ4a7LUwQ2SoblRfy5rkQQCpAFodzXauqgSagqjRQDsq1McHDfUR2JEaejvNQbCpRo3UxABZKj/oZ0+s9eVAgyrbal+V2aIqSljecwy68fdVLVeuFunM7/l1wuK+Gn6JagEo+8Jybrc8etE+cI986k1/9g1v77I92uNwaMGlW871qwRP1WaC7IeBhnnm6hZWiUz/mHw2oX/aFQ1dVCfskMw5UZaPhNmGYG+XkXp3QECWJtIqMhUHW8ZMEoRV8j6cXg50IW38M4N/JvHPRC/PxlpMpKaLxadgL+I8RjfcREr6g+6j4J/u0qN20eZGJw8lig6jYVVAM0lFZP9WUz0sslgzQuya4NKOetV5G7zPB3sFAWZSlrdfDTGqVwBqhu+TDfhbzGk2
+BOPeXcEClLrSaS5BSTlGuJwJiJShUDy/MBf8a+qM268s8M3yqr5FCq48ZNUzXmHcdLPBkdERTNMqRtZ2+uD/ZqD85JIs1jYne8IDASEyVsXSpEQq6AUrsZBeyUcQrsITaPSBCvuPjPK4IfsOcOdkvJ/EBmFHnOwYnVD6QxooPPbyhPFeDkKuE5auLFZ9spRWdQMuAPUi7vAzfSMZQXUy/ORWzDpQD2BtXoE/azDEr4dnCtGb3Ei4QZ520jHScs9iaGlUBuTFPMidWgbFsUQmLH+gWKVDvAfTO1X0GJg3EjJGGmqYenoUPCzPILoyNDJxCCfmDvePJaPPJl4UfIZk7uJgsNvZ1pd0ZxWLOCoyBTbobNIlswOiHigM+0y2K8J7nQiWz2Ji1Ab8seICG4KKvKD5hTRREgUgmUnsFGWEhygZSMNi+s/eQtVC8xob492R3TrO/V7GMTZJhVmuzfvuRfT7EL7Qf0KzXCvuN6lTd07ze9bL3rIiT6rwo3hohhXyyXv4YKZB8u71PGeazL+HQgoVFV+lyLheGos9Wo4oAkQcO2o5Wx6cEHqFZOwuGGccCG4vFaU3fdgj9YnYOTJ5IoWtnoFlF8L1uX3VClB7nOWHuT0mAbA9rnS93QzODkqvUU0iBSSEVAeJpLY/RT5NNlrKvtZOoTjd5+/q7KetpFQeh9MKo8382nbEtXUjNoGXTvnlvaKxuVqmK20ZuDOqiaArr/YPjQ9/5nul8wOdu5fsMcA70qEOuS1XhME0Up01ZoUDzSgQiwYGt0Q/AYSjQlGAjvnGoghjVv4iCx7/rGrioS2tY5FsdDcmSdPosq8Atn4KZG9COuowru4sbaneUjNw3nyNI2OvR+Ld+MWInFiGYyZJs4nwVZGmy5iXAFTaKeR
uKyw0emVdrk91vQyA03CIrfxFGCjKyyn7j5fm7jcpmigfjlrqDd1Sh2uDwFey0MP+NrI99vfr9vfWf1jXbCxUHMxAD5oHndnyThReIbKJmVPbHZfMriAzVWWf/aapDJr1Uh7IbbslrIiIdap3XMvmtLI+xaGDvS+NNBrk70ic7L4gUgNBy1kjSMOoBhBjyYMfoqooMfdzMj+mvnIHl15ltUAn2q6UapasmNfisC8xFT0JqpjJE3IdHBSHVHKGsjuVI4JKC1OVuk2+rgFasUmQoRAgDj0KXh2Qp6tv2QC0TqaP9FGrH7Y36tmiQn5hpG83d+bN4mV5LD2pbfKsv8MQ7bBvpWPioZVOMiqrU5YNvQr0DZ4Q8YPbChsjX5cRxFNqnOQnUlsDxgSXTpFI60UPZgCoaMWAKAM5Kum3ZPQQPJwdxRqMzUQ79KS0SaX5unytAxsWWAxP/SujFpvZxfvW+a7RxVDp5NZC0lDjFJNmkTzcVECMm5li4o0lrqh8hb/TDAgKt6VJwojBXv3KPwO3pMYHj7KQaFN/b2gMAh4qDTYkxQvDn6M+xJYc3BOxqa+oASMatqB1ZUgiHk8TW/fUHlq/tC0WaklW1vHa1YyYTW0ATLF8RHnsDpfOkCWtPfnCd/Pshiml6kaw+0gzX59yN0WKU38CY8I871/l/Bcllpv0jIsLvCeqS6R1fveeE9wgfcbWTZpACsD/91NhDjKbvP9BNCpJz0FIgovJ/+urI3H38twmXLlhbl3uUyKUdjjfMKXnPQvId5q61B5srEswsDvh5UtfrctL8QovpxxO0RZDg6V97+TBe4p4mkNcuxDioXgSn1n2hAUPMZdVXfLh7cuBx5FY6l3AP6D7GJFuX9v0i8vPcBqvI3suajaatI/VH71
zlcc91hd4DjjzAN3d5aYOTzKHXwCyxKXq19YRP+qr5qHto8qNJEBvc1i93YK7lDiVlmxB/iiTkFY1K/pmE125qLiijGaj1m2zIGSNr8+6Rp6u1fpVEGs+AceKE5kfnvEkJYN5DDvB4F9WPFAUrcprXpljpU8qN9kcHPmi9FnIBnwpWtUOFHvfCXcucigUkVDMLWI6ZKbABldhodemAcvXIOKBtgShhAxT5rPUVne3iWozv+Pcqbqpi6Z8UVIe9UXn2ju2AnN4j7fb+uUJsuvg4RxQbCtSsMmk5CvoDyaYgkdNfs1XzNAJsjApb4/Odr8ArSY6d7aQ0hWIQIA8/IqLAhP+2KOxc2xzz33jSTLnmYbbE3Ly5x+ef8lKsDNFcH5/ghkOvdgBJiipMLxlWsVzoe6xitf8jYCAlEP3iHzfaMyKsiI20J/m/u3ZEoz0083acs906LGSE46gSPRl58gglLlu8aXM2GNBbmPBMTbhBfCP9c7p8YdVuxfK88z3F8I8LG7j2AwO/qiX78YeAIIWzUuBtGuj/t7oFmWEckMokunC3J67J9mbOuRlwbQZ2SCAFUY8WvMFYASiMdjeXxJhiIEVx8g5tuX5KHk0HI3HBJIlBaQWTBR9obQb1h6/iPlxSvlVeVhg+AFv3GouSvR5UVSdham4S5ZmKbMfNw/ME17ekIie5H194BoWGZCAJR7Ef4YZFYCEUJOrkZ7imQ6Q3BsZMsxjH89pexVEjuOpXQPx2TqXhZ1Ih0PTU3fZWZFE2MKeTsrL+zRxV/jg4DCjhxMGmnjGz65DgncxBBQKve6L3vEtciUP2d0iXGI2SUK+QQgi0PLTPBDTA1PBrC+AA7quF9fSaorAdFwgXOq99w7uIfXo/p6yCOAoOozk/Uz99fP
yDr6t0CyAkeG/H9QwWtNXKoLFBMAI1ayR2xR3ZsZ13BOPkA6we6hFDq8ExCPgTrncJReiOALHRjZGlQuArmrC35vBf2Cpf8ekQ4VYDP3rSQeTV6oYNtnBw5ePh6hdA2cVGuBy7Jzuf4MZypqPhmsW9WZEBsjd5YNmKLfS2rTYxmI3JBwnRgYtjgyQt1WUnOfU/F0z0GcXainLLOQOv5sz30n0QM4UMzU9UdhDVwVV8XWCIAhwVNQJmFUsYLJmlEG0l2nUyGv5taQJ1kxt3s6tsqsPxJ4fkAbVZsIvl/y3H9V9jEMiETGqfI/teS0tjhtu07NWPI6QgD8ImLIzokEdTpAnf5DJ6SX3DW2oa15vs/1Xx7ChS/LC9vRUA0erGsAcBfU4ABsEQ9TA31/oO9X2SJwfxAU0Z5TGoOwqOWbrEZw3qCqUW4l11WtGBFZTJdIzP+Xmv9CKprRiMct9p0BgUACU4mfu1810MQsRs/tQoI3E9OziVtwzN3lq6Yqle/LiSIwLsK5g4DiDlRjhEni2ayW3LZ7WoM+ckSxlOYOtUcUVmUGJquJoA5PicgkcFnRmPeeRjXyVwH52cAsbFwYGrLdlgu4PdwfKgXnBdxaMDvqnFPA+VYI/zvhQefRfjh9eHQZRi2PXnBBsEmFO6zUFwTP1XaNCRSUva7hT5nBlZmVhpZCmQdaXmxDs62yFajGZnpF4p6jnOMznFW+clC55/BUjyHyYc/90i9pt5NNY1qVJG/NcGeZOu1Qqjzu0wgww+idX/rV7QDzxiMnZNtqY/EjcHNVl5bMN6ZU0yOJwnCmRQACqmgwYop6Cr49sua1tJbGG5zlIwXjLWmbasutWjvZZbN+eXgPXDbMgHGY2KO7FGbNFYDUGCUxXDPPDvCuJsPE
5K4xu6tdnCYnx3rIg8r2gaGqbCCRp7Ww3J0U6Vw0stPzDSrrToFDq1X5OIokbxyAS7uCup/Ow6pi41YxNSuDJEpeuW5Xhw7FyQI8eOt6xQzyS6QM3NUh2pLctd7umijOkJPre1hWGvvk3Omi807m07l03kQ+jlqOo5buw61dmuHVtrfrFpLk6+TpfKKXn9GrO0u6eZfB2FaAgh20ivtBUqSd2IT6fAoLKrplUCh8lr5okhQFk2pcNFByPpafBl8ph5PKHyGDTTg2GoroC/9qRcsIe111LbTLTfO8as6slovpUBcZ/N+KDBF1p8FfBplK4qd48Jnh4DOj6jNjfqZZdmYt2u/7SbZmSgTyU7OTAsY6VArpo4xQDGudLJuFX+NxuXn/Svrm/V3ZvYapYkqUQvc8kqJyJVGCO41J+Soq0zkhNz1aNeSK9YLypmpSqeUV15dW5BKT+fMKlZPkxIpaGsx/3TDCg3Kqp8wSbBPyiMiqPUWV1HOrgTmqyk95AOwlQp8rV92yIfRQM8r+XxFXK8ElKM9AqIcZNMND5R+fs0QZjZCiQXnmgqpaGjhaAupPXntj+Fu75M/Xvd9anuZtMwrbKEdn9C3Eb6t3Tva3kWwPwWGV+SEi4BM2MyIKRwBY3SgiK8SZz/4Qn5333BEChntTohrC1lZuXdCNrdzUoz0K0WW98lu83fF2f7GDMDOYpcOhaG10ynmLgzBtPdcUEXprv7x8T4eWw+bgmRPb1b2gl+mLtisbdxyFWWPwK4+O315FHe8+fkTWFLA/dqMhzIid57xswxc+85Pvb4ch7e1FQx6vzjx7Wn31sTklZeuoq5h1GwpLPqsewF/JyRKxSWT+X8LnuEm3m82qEQWEiSNkB4433X7kIpm3JMhUl+caAc9f
6jDMlH6DFSUgqFD7oFmcA+wqLyBiJJCtvkg/A9LUv+EvkVFuU5vYm96i/AUwAJX5cgvHJI629Zi6J83wZfSP9SVMsEbNKNptue2g7F0HafEuQeAK3Rpyf7fOVju1yoC7wdiiovbfauTbAZgk3QvlevVHwLgsQ7UN2RiMaBXDTkNlk5ZGS/NpT0V5SPMwiRMj7dNxhW02AE6VpgXuYsWEF8uuJ5tICToRxe7VRhwrQfuphJnu9paZiX/D/VNiOX0Wbhupu0qNz/+YGDYHA6BJR+IZHcmUgq+qr0vZLzxyn7hjLQUeTd07ffXVs6yvVC8611un3zizq6rQqYUTSJJF/JfB4ZcTRa9Yp1h9gzdEWeXG4aSMFioapLDyDzI429DKRUQH6HzBwEhFd5Ct1ogjtH5qwhQZzWQWWb5+GhUpOOvowIMz1Hd/FErdInsTAfDT+ehwQU4ncxTUN8hD8TFci4cf4wMiNa0pqXzHtaIAyqX08ENKMvo82crJoFe9O6IHcQAgznshYqYMJHlG3R55VTk4SHCbhj6/uUXwWK/udfcGO2M9p2Isf2/cZ17oUJthoQ+4eBYVqInB/SShZGlx4N8kUmYZbwVblLcGIPd/KKeCufoDdy4cPPKvumJE+UAoM71DEQ0tBDFjlKoqbLGRjBO/5vMnZKWZrqI1b98mTb1VlpoVd5n6vwloxu01+3IUuBoisIWquLnuuFRgrmge666vpl2XiXcVkgfZd0JUIitvkXe1iIxUtIE/KFJ/jFiw9fP+tfP+NcX6+fAqd7EIA3INyxFI09YDSC/K24rhNoYwJ/+w3jQld5FXiIxuCDxx8mP9Lb0MRPRKo1Z5CZpgwVwXDoKQ4ZGUQa7BSm0Fj89jxQQVHS7aN610ckpCkBQdOsuB
G43bGjS6dajtsS2h0Db0e2FxMaCiUyGDxoH8q2z3YwiilLnIy8UCim2T6I1nWZ8RQKdo9Uf0XpWiRtwbGM4c1QXIwy2ll2vVnZqUZy1Mo7vX5a78/TkR7t/lFx3pscRqC+dO0O82ND44LUYX1fcD6Xy0X0wQHQBoWYi7GBWhVauS2v19+FyaPQNhSqq7O1WVEYZ2jtHJ0RpUrsio2oZQOnc+PNaxdOpZAFQ1MthP+b4CacKZeil8fKJr+FWomVEyYfXqT+nRBO7i0aR7FvmB8wobGJaaZ00ZCmB91NYHyFd26ZQRhDkD4iL3rLH4qhMc3v5IkfmgznXKSEm45Os34QX9qZp5V5kWgMCmtF3fUj/5kPG0jWV1S5clg9mo8sxKZ10LvKcLPaCG3mvHps5upEnLKSfbo5F74ZcvDi4GEhEkaa59G4mzc/y4d7Enc6XMt3qncVWN+sis8UXLEbH9Hga7hmXHvcZQnicJlAU5A7vcVu9ClVEuwJ+Lvc16fnyr90Q9P6/nzew9p5LMmQg5+2zgN43iJa6IRdpM4HuixvS0a/RYcIQiuZse3bjsYmwVjYqxpc2873L1daI9d5RmEUxV7qoiIxyU9AZ+IxIJ+f+MMI/hnsSKlqmH4nMfhbP/txDJPhs8F0p9o3Rb1WgZg4iBkNx5xkgkDXFAFBJU39t8LlZ8RUOXyhmNhJ/U18Ad1lDqxY+9yafBxP0W3eXlqyGt+e7RU2vYlNLyXyGNMI1A5Gz32CnENx4EJReMKilZ7sqJg71yvA9FvUvc+5gp1BlsMQZ9VG5bNDXozT5TfX7MOSdz6Hq/CiETYfI24Nm+sIiYBhRqZJV/vp8ToUhhlH0aepXz212rLq+exfITAo682rGyH4P4+88DwnqHXBgRv565
94UMB/wIaS+YFCCP06L4n1kZ0SIUv0unLY3XiAAJSIJG51OVBVMF1snYIHmNJbvBK46O/7RG92Uil2Z/Qa8fw0sGQSWQq2XKpTWZCopT2fA8vxi6sQlBAlnvilSxg+9vLpo3qoosMEc+VGqWoEh26qFE28jKGSlsNixv53V8pmiI+AmZdi0L9xDcnZ/tq+mYnm5i6kf8irPpXYHGlzxdxYjbAsuWv41BYMTnw2z9QJBd7L8vyLLrGn57pbzZL48CMbvbgXz9QgS544WjOhRa7ondeuOidY3RTJu6hI9BjX9DlLFSIQ85E3bBt4CQuaxolmSfQesSDqGhTjsVOKE8ZOBCv/FVocH6fQVDXAq6DJky0i49NzvVrq4Q0REX4RcYlSvDbj0FVpzVwAbSMrTcIrP4BmU2pUx5TM6NGX3GbLcte53ndmRVRhFwjjNIsMq0mEBo/xKjS+PycdJRmwBsqVzhcfkP/OodwIvDfJUzf+MpRPcO/fk1vaFAQhVt4nz7Kxj3tU2flZO4Vaay5c5Ix3Yb+tGn8T4OPB8TPi5foo+6TdUj5Q8/EnXT6kERqFdwhulE1Xow289IjJrZvWvvaeIevaGtkWs7GNPFrxPxQD+NsRWw9n5FI20pnqDvLc4SlW9VQ4AeKbcMS1p1Ss097rpAd7yDBSTEVMYFfcZkHV77Jbs0Zcq+oZtmSh3sSQUWdbmLOCD4g8l49Wjg9pmB5zInbHD5WSYilmtqmLq3B+VVbvMUNwAGhiYI1UEHiXD5227V14p66u+K16yvTS6u1feDwbfpXitN1Jbhh8+oe3JNU7e1qVEsU2kT7Lcah7AbSaB3/0mdBlotFMYO4Ze/PBn2R4LAE3X1Sz+ucP54z11YTYjniA30xvFgWgOLkPw0Vqmn
nMrjagIbh1MBnS0TeLK805hMI5g/J6TJpsFXdr53oUzea4IlTua4vDpcAmanCC243CxXqyty7S+DJewsnTJYmoYgNo7KjIDObQOC/JFLeSZ+ndclifVMdxJ/prqn488mEIDb12JrBwlckREl+qZYKRYu9seV6IJSWXqetMeMe31cTJfNvd0zZLoru2JKijXf2i8+328XHQD4RWSBbpWr/tIu1fYhyWfuVVn1C/pZkZNs9Op5DyxcndIRBxsQoPKpHSV5bJef95YsluFlDQ3EDQh9eYH0OxFDH4uwDpAWTmGtxirtliFzRfnoxf4m+TMJHowoP/1iH0HBGYSmKJ+AsW60IMf23AEK61E+5d4bdgLNlci1qRLlPvN7RYulgV5gvUkhsabV4SPyM6/J8/mVl159IbHTOlVIl0Lx6uLGiJGWkkUnKPOSaYQtgK09Kc/rtkhX6QCxt75mHik2QP+SebSBJtrFaZC3DkU8M96MgVxKjkVJgke3uuO+Ukm3MnWRXcj+yM/Q3Z1xj5mNdplP071+3rqraEg398pWr1zleKP/eK/o1SPnek+W0daJNK56FoAu3jLi6vIWKaT1bLQM4g2Yf6UNXuIb8GmkL5JhhC2YdxYt8G/j3vLFOZY2Is4xfR6WcG83A2Wld0UwQv8C6pPfQOB3DPxdaIdF/RYZDhhZL16NtC6yDGrhaKBGPkYP3B6qAylwRPzhaq4qOYZ+QGqV8nRDYLzNeoSyl76xi7XdjX7RRN0251m/ICP53mk502QcQsU7CrBd7X7Iz/K5E/BzJCIqyULc5koy0UNohGyH1fhgJDS0pga6rI21910EN2/Dw7OeRxAI2aQJUq9a1oGLGsw7U7i8BYVStDSHv4sa4CYLNt4lV9vu+e7HgUh/3E7a
IiQx4lCXdGg5jxDJC3Fkj8A7Uix04OduZIhelS1F/kWZ4yLtO/fBgKKHvgHqmwxVC/I8j1RttSidIEYRDSwDoFNu1AZv6oxMymLQ6HnMNMI2FpCs5PrBqYnJCMfFe0n3w5+yWvq9alKqDYHCd0GNPlJyMOtWp29A6Rr/0NSLSTk+9O4E29eKlscXwiyR9uV7GKLdlMfbTG+RJShVTpU2nF/n+RuKxH2nJf9Hz2pzV95m0GDzPD9VZSEuJ/rgFOKJvUjJLCHLNafBBrfYZ15c2crju+DzK1v7seaL0L53WqtLok7kmMrqhWVFiimkTnu12wfzS7sS+wAk6n6vfnqDTviES4KS32Leg4BW/vbl58VyT6e0WS9V6GU8l+XT3JvgZwhBeg69KQab6lw5epD6+Xn+7PNAtiIlQx/J7nJ/g9yPtDz+ktV8SaGA8ZSez1RZgW+p0cNLiQ0uRxO6J0X5jLu2Qef4ayGdwAAS65oRY7+TR8jt4pb0Sye5efqb6e6XBUNRX6oqBybmEntq3B2JK/DYxl3upQ3E7ufr+JVj7s9Ck/g9uqTy0y72z/s/bR9nwmNtu0i90aAgmXinYYJk+egieqWntXvsAeJUoFIWgyQ/ZU19kvHoiL5xqGAYd8pu/BV0Y7UlFSlBLGwMaAWwufPHeafMBt1e6xlhfD/Vmh0sa43rEQEnbrUJIOESg6GI+/iSKpJU9oO4x9bS7z9v0AzrtP8muA+MWVJcmr0/DJJhBAGkVREwxbtG9kgNWJrshhprBzWloXF8gTIwwnBgUgEfbF19mdLXtrADUSneRPS1SLXUzRVMo+2ZTJqXei8YagBmym41yCOXau5gD4iFygFugpoMjGCHvg01eLK+r11uXzKPgYpLIlvgcaBxfELpdxmS
jpZdjXQ39CGDRXloM3S/UtJJI0pTacwRKot24wte4i8ZzSYTPRLN50gUdeWlQTcqZefQ5BZRecI90/Irmi6wNGO+XaIcpxSaZD++2G+JopBmZEokfCcpxxj6Yk/0AbYjC9ZuzZng2Nc8/myr6bn0VxJBRmaQabwbuRUuqh9yaZfKZpNLu5ZVBu5ZdKJsLwNYFXVnmv3BqzQ830CxZ2YhkAeyGxk5n1KmlR+2jMAPe9jzffm7gMha2hk+7O3NvukH/lXxyiAgNq8IC2bc1YEezcrRNXo4Nzjc6F5SHW7iYXCNApZQo4L9sIEYfgws7tywH4JnDvbD8HyvIyu0WRBDsyC+vMEyclzFypaUqw47SBLrTbPymsEdmaLE80qOuuJKVmHkU4fCaK6Cb7Mf+7VXeKJufm9o1AwJyN6QgAx5NLAJhDEPQ8puyxfjgs1lFlv7Ji921zUMLym1zMpqCPgaSaJIgbKEVeSP2rV5SK2U9I/Kgx5h5ZI+I3Csh0gQvxI6K+acWG4Jyom9am2ZgOoYrlEiQRaZfQ+2IrzZlDLmhbJUfyAS+RoiyZj1fHlJP4+OOYJBTncJw82+TMl7oE3RUGBJysm5v6Ay8wxHD0pNIF7B6EaBCjuXez6YetQpNNltmAnOMrMq+BBsmF89efJ3l6QqDAao1pW8fh+AHS4EfeUpPR5mn0z81opa25QtFp+Zi+xTdHYhaCdmAI+y5iaM/E/6FlQyVwD/F/ZcpGVm3VSZVtv08uGUsV6m8KigfcCriINtWDAdcLH83CnFRpt8t8hLj6ZhNeiQvq78ZUV6lI/2aCDFopYnRpQWajJH7O4IyQBvNI1Ni1jlDiJqhvvnVjVJDZdqrohYbzZFW6ptrxvTF21SkpEHzAGwKQN5b/lFrSXt
/7NTVPuZnl9ZLxpQ+WFjpAHDiHDImYYtKw/7BEDhonS+nxQtxbpyMFMwxK3B7MYr3Idxv8WCNLG6pvgnQcis+wmjxhvlCN52EAJ4Twcd7BiDtg21bek4064ixDJN7znBYBoi7oG+7tHAG3iNbx86lY9YO4wwVppNjjeJnsjv5b9h9dWVsYNf3lFjh1NnoGgZ2lJ3hFrAwz/U0odCmkdGdEVNuXVsy/UbwbPJSsIS7enhLBNTCS0xmjf77rHAAIGpLJRPyPJ410N6H637ez4McTa6p21J0FIyljKVJ7ZWzGjoDyvuZ2bhebj6J1p/AEFl2c2+bmGh7Vop0yrPfFEeLNnKFujIRCaNzGsgdwRdQk7JRikjtE6VJf9coD5zuXEvAzR9S9tmPjS9AHTr3q9BtQyHcpun2jU/5yDtm09ygXt8FcfPxXjeHXYHjMBZLUw7NA9dg4tCy+K8gDV3vewvA90SAuVH27RQtTOzREnOcENDl4CAfkXsSRcsyj/nLi6pstAuknoVLT31oDXcXxgJcOD+MSgsL7JdjtKCnkBLtEx932xggWmGoj1+2NtjFDIKfzA/CYI6Bp+LEoe8esrbuv5psjjTyekA8hXVC6/gyRCClWhE6jULjOrqMl5L6UCrSJN84NnQ915+yVPOefcOH1hqQfmEfRX3uzd/VR4ceznsMln2O0Go/m9DKZK+k50U9lkbrGi/m0hro+SeUFNlN0WmH/fTIG/iD0BVRIJuU5qJ0MgVIATYWGDiSJhn3oBOoev8WQak2TZ+Q81b0YEDj4H7JEdW9qCv9Kd5FeiCTIoiRWQWiFakPUXQN+5NLKbwXVCVb6pw0bAwwI3Y12DjJfOshsO0TJzzIb8eV4/2wL+jTp2YZgt5GbGPGSbC0gLQBQUq
gygHUgDh47hKwTTAO3qSyi945RPycJp4V+V2rriaAy4bIbUGpHx78ORCocHCEFUe5ActOcqy4zEElQjYA7zBFaQ58kj5rXl6IUxwCPtMmGpOfER1CsMrwb2fupfC/kSqKkeVqmw2XHUKwX1cvoMB2GXGXwUXGM/difb47t1kCmJC3Z3+2g28InzSMv7my1gEt2gZ7kOIQPPK17bL17ohnXSaasDvyMs+HFpydvZt6/m5OqaRWcRVor863giCADs7uo/JFQykj93RzD3QIBIanHQNSxVXRm642YCpkGJBTBjCiMh+/Mn1j8Y1MjUhZMepmKGZAn+ryQEA7rTtFFJ2Ajd+SK+A+2Jj2HcWmULzRplPVBgYs3SB/M4YYCjfeizw45VKkqx4hbw1GQIDysqgfLPfHzk9TOIgqf7zYz+JUxz4qYcgUo8r5AmvP9KIElxoGAJkUP5MxDdMoI3MzJBNaLETZyLoJCV8vs8vPKgY0zn+yDTwSFHCNHjm4yOVyEjPzZ4XXVolNEeW0CxjdJkZeUHdBjRdMRsB2UUy5g/BWetgS5JXJFkZUfYtk66nuGuewo8x0D5cHjVKTpWKb/V9gGrLmk2Xzu8a7Ilvq4JCcpObljID5mFwHhzH3B6U/T3PFSYRh7qBzMiatbSrsiCFuqC3qpP+/Mq8CJOPhR/2WtHa82h++9OmLwy1HKKm5vN+uZ3UvNsvnT527TWky/Wy32YYCBovtS6WN+6lhVFjMZoQ1FsyS/4hLjxVzRM1fmKuWDVE0ycae0PHU1OWjNdHVeZiBXTXGF0TwfH4mmqRGCoUajR2qg6a8sqXvgwhBmdX/FNfDSx1Ivt1goHQcdz1qxBDb6idBp7kQTuxlTy0UsBWCtBKoxlbBtorWyb7T9WmP+jC
SPdYR3c++4cwpTA1BZwum9RqE6m92rQKlUkj93R8fvbW2G/bktGq3U7FiBHNnuvdDzJBxkgFRQbPBfDv4VSckb0AFoZyI8JKWvQJI5I3hQ+aqga0YJLMtffSUACRDAt2q/xHb2lZUS4aIvu1adCmPtUR3T/JM9X/KWzJtrDVkyXzuCxXZqrcop89owZpTJ0GvJYB4XoH56UkJKqG3YARSJmIYGQLRJrwXQpwhGicJtxKpFGVq03Z+hC42tQokFNf0eQDFN/uIucBGIcj0YBlossCoFa4u73dcDjIxWBpmn4U0Wc/hts7EJo2LupuF+Czgm6sPmy0Zd5xb4kZ9UXWaaLK3RPiEJWNYEOXRecv/oCeBLU6kBwXrwQfr+f5XkbJIKHZSg5ueyUzHzTou04+I4fLjb8f9czVw/qMKLcudqe5Qp6Wf2ME1B1zfxfCvG3mw1b54IOghm3lqe794BWgdy3tadp0UKGj8e4IBiUsGh33Xk27GdHh6bm/h58FW01k7B0KPgKjO1xCuszPG4ecTR7juUNmeb+KJNY80I8PSNfK2b77bjiVm3P1VbHiIjkjNZZ5FMpusQr3U7eJkGnugBpjG4AkAKET7q0ZIcXLLd3oVL5gdY+57UwIDpeU6AFez2298gHmCFNzzKNb3YFsDegt87Gyboud511q2IwPX/wcS7VKwet3piV7YBonlodZbpbR0C5nys2qGTcArS6KEf7C7dvQ5MQKu7RRPk5ms9zc6BeZAhs3ED6cUXm11eLkyZ/dubIkb1xdjZfy5vIy4qSAsCDLC3wbmsvW4MqosgG1MOt3BhYSpg9YLqUUf8USLRxq+CiSZSn3msi+dgLtBjSScjW30Dppor/X7ASOYYXlFfV2cdodyhghf67XoHeUKnak
xribM+ZqccuLNfw1YclBpI7B99JUM0zvS5s5HFQ99wcNSpFYPgEB5Bv9oz+l7IXVTeoLQVmLjFMEOMOFMTDcyPPn0xLgLswY2K1Y0qmGh2akfIa+AI7zWAX5InY3+prYbN47tkhYJTQDBg+KUFSRJtaSdkJZItEoOhmsnwlkvWMyWC+ntZQWKZUuAF38Y1kJAYjjDUtZ5GLR2M3IMkfltfOpqJOa/B+e7SEQMTO2Q0K/yM6xeSrbV2+TURWlprHUPoYtyac1ATAyyhCY6G5iYiMk3EPubY0qmjn7nUFaOnacN/gKIe65fw2nLL4+p+aoAu2RCrD6sLHX3xVP1TnlG0XNZesdrlL8KkbEw5ZadQXKIH36xqXsV4eJlRlQqRJxoIBTvm73d7wM8vjZNar01YHqGEf8IaQ1E7EBPL4F2+JmbIuxKCpwjla/vuv1EF2lPxuary7jBZaPKnqm3LTVO4jpA47buNy61duCxRWYCjHLtk+YKGhlSfVWh0vIgeatu5WyehKTJWHKWeze0XB3xBaNDVkImmo4lhpzbcIU22XN5WU9peV+ZOgiWF53IFQ4cY9RbpyNjDuUbvPhyQ41KkxXt5f6VJ/RIiZ9i7hsl91NkRrqzfKITEeYswYW1wrjkXmhVeY9bNdRNZYxaN2bozX6U5C9s4qCnK1sNsgEVe8JA+iiElAqIIyFmS1TU6JU9xXo2jfIjiS7uOzhBAiFNSYsdcTHiKRivJFCh/5v5t49zq6qvBvfa+99rnvvmZUQYMhE3Wcb5UxIyAAhCUnU7JGZAOESFRS8lbZU6RmozpRS3hoyg0RAiBIVFSwoggpqYlFRQWmNii1e+pZWa6lSpYpWK2+lrVZeRfM+3++z1j5nkuDb3x+/3+eHwpyzz76svS7P
ei7f5/tc1FHIEzM4Bz1JMTxJtQFPEltzinNplHMynElida0wDd/YtUlytrPpmWNEm1LavEO7K6RneL0LR4DnTHsgRns5l9d7anhlxuLi/KhJzgIsSRsZ9D2bAbFQcMYBDrVkWjZHNXRT1nVWsnXFaREUg7wy2bzDRFTPyIEXz3Hb8BK9taXFHyp9rTpmlT//uKDJGMLE+it33mF/Ukt8NSkDygrVtMl7Se+ERhZWBane3KXnSnuOcbFX5p3FBObEyZXglveZPJ7/hMxndl8NOXOhixReYy6f2LfzOTuKmHSMSJApXKriI2zuA4ZrgAbTquCVjMaXfLGHDH058unrzNhBUZhgndzRJ7PvNFUCBiUH9hm4uBxrZVX8G7qF9xmos0AlC3A/5S3Hy9zb0InFtq8SfL0rwJbX/VdAgaNnLEkOYe+/1dUcnvN2blx+lKTTMU1UzOBA9iqaCydCPQoJlqclp+DmwRK1MBOaKgLUdlzi6A/Qt5V4fgRlBlyCCrcF2e78ipduT74DFsoSDvHmaDEEFNLMrEgWGAWwDVq6PoFUalHjV4xTnpB4hsGLFqmfRD5T6zlBZFUbszbU2MGQ3CID0M2qH0ROGpZTDIwsaD5AibThI0ZFrTzVxGTol3lWHi+Kj1goM6OIUcNVjBs7rkl8dmC/PlYQ0XfQQiHO1HKAVf8knbOLRWQBpcbVl1Tl4ejJl18nmftiytfZeYBbB6Df7UFoYkmky2zZyeujeTQq5zRnAbzFJzvLQmNQ9dEmhLYabtNqLXcu6nbVKtIkXQzPIbvbiDKbVFS98YBPsmLShrdPVAmNZlOpyFwxRmR0Q2dql7tMnjpvAXLOWrBWGnliP1hDwXD2q1lNZJV2bdd1bUNd5XzXhn9Xw64lp2hqPyC7
IDP40cXGE3pDO2npSnsrGVzm6KCsOZEQlK835RXSGoTosOeCfImZBdDZuBya6JHmFmq48qnlA4ggDZxHuLKcw/G2U/Holfte2+WB5K0ezmzMMoSUaMgu9zkejWQF1tXXAnsOck2/Tp0KMQ1gk/fUtIAGesq+P0zeaRybz07D4kwYXKSGDUQZFYwOTxfNNHmTmmc6NprFcEOIgRrAG9wQKt9ULPrh54xPjFmL4y4Vjamia+WDp1qiMuP4he3pic8gk1kUuOISaY8uF/sM6Zz5L8UanORD7GOmcCUzXFCER2BEfYlWY+hPdmARabl9OnGbckKpjpZAx/PD6JA+aUKgRicIkuwZzKsKqRE1cgf/tZ9x24HqNIF9GevIae0FSzRczx1Woj4NFPB/Is/kBh8AA1istW5iLYATq19HZDJ0JiVRkNe8xiylNn2R8yeTYzmifxGujyDT8PoyZI8jFQGk1g0l3awRsQfZ7QhkQGvheG3JwFND9D92S7RRrb6ilXl9aCXtSHht3M8k8NQcMetOB4AMQAF4afMW9D5p+IyDcztEiyONVGIJ8J6Xc/aTCCKvqRQmYNzoDPHouuQXMSnVYH4iQaWTDgQiWwhE1siht0g0yZWdTN1ObXWva+YXdUiddDR2huTfbwLEVGPBWaC4y8vsGhHjRR21RyAj+KQ2VZU6vgzqU82BcGQbg9UsH1R/fs54NChMeI/yr5TeUzYHGtNBdZ+gljvVqGX/IlrgFSYjUXt6KA5NEEGzsFtwqfwXoLN/dg9iSKymT9mvxLDS8Gfj67zRr7X+mxQuMMiWh17aNZ20q1sat3ZzWj1u4YMKTH4llBWFU368tnpEdQ72rMhhFPio8lOG2vOCMzD1b7oJW/PvJO6ZrCLIkyIXxbD2z1mn
wzkQI0b1Jh03U83OohhCquqIBbuwre5QZ6weJjFvZlcu1Qyorw82A1s1nRkBm/kc7GY82JTBWCtHvoBdcuXSPE2Sj2E1qXG3ki4pte8zx9TdiJSxRP4FJgPRVqYfNOHlCsrxi4j+KFD9qdErYlke5f3BTMnAQezAXJoILfO5aDn4yib87ETKBfr7SlXYWpOa4WO58LaQnrzmm5Q48qiLaLRqlo1LdCJXtSpbPzdMYvmm0lvUNT8hkPmP/ISSmZwXkcsdHgxNL3mQRUaxJDGth7FukIcTo9O+0zTDzkTW2lCeOCkGRey5muiQFlVDIqYrbCLyMcZLi87mlnEsM6/N/zZc3ZnIznYS95dqgyjqMojl1YxVIGkUW5t+TuxbZT5qnI+b1VcC9ZaswUnAR3nXQnkkuULRPLxfiJU+pHdtcibI53X4+eXIN5VTdHsXq1ZmBvPUym+QqCAs14rsSHmOFg5u6dsO0xU17Ps74+UyGoQZl9/pX4zCMbYreiFQ9Up9JkPyVgSgvwnbOFHgRSjShgMUygCFboCg9xiXzhRyQFLO4pYLelzUySi+6EweFF/hQJZOpuYgbPPScTle2UBlZlkIYXm0NGeIHULrUuE3vNXm8sn7NVqBezoczoX5EO4qZmI67SIZojqpzQlvnsWYtu1mN7p1ebm3OewKk12gpHyG7i83jpOafcHVhxhpLsJl95ujLSJX3iV/Zlwe3yaEUTibWDvcz6VoYBKsl7fQjC7NDuMAfNtNHeNSwNjXMHdDe19Nu5UCPGK/huWPHaX5ZjcqMkuMZmshBV8PPZ1Fxd2XbztPyjZtgo5VVH5gF1/hw/JnRq3TTVCTq1ynTnLo10FjqWyKMn/6gjm+3mVUDTwSRQvcUxOd3A2F46APmAIrFoTe
5RvqUwBXrzRtatTdLOaWM3hLONH1zX4clI8F/nyMpO+8Otwx6IZ2v0++jSDMYDcQrykzDCt7c+IXp8tSbispOOGW0u/zV4fR0XOtHSR1QV35hqpm53ZSJfxarIpac1VwducwEtkrreSXZWKLMP1pGO/A3ydDJe66Wzr8tdN7axNzSecYpQHwaM7lJbI088UKCgSJZLRevRnLsTzWhg/QZ3onHPEt6ZrFWgarWT4W9TpPlzPfJzpLR/4+JH9H5fhOOV7I9yeDXmeJ/H1Mjj8zX6xuQ4C4AER6RE5aJn+vEY3tGfL3p2Gvg8TgJ+Tvs2QVrAJ5/aqFoeP/1/+34//j5/3/+H9UyAozdK+5xdxs/tRsPe3U55w0/mmx/eLRzrOP7q5YvmqX0f9dY64yV/N/V5rXm0v/6A//8JI/uOjiV73qVUXxqvPOfcnZLxxb+XT+84xtZ52y8bi1a8PVtXqjmaRpNjRsFy0+bMnhI0uXPe0+kz/zmPvMse837zO3m9vMu8yN5u3mHeYo+edI/HPEO8wN5llvM28z7beat5jd5npzn7nWvNFcYebN3I7Lt7/uT/7HZX986XTv9y+88NW/d8Hv/s5vn/9br3zFy1sve+mLz3nRC844Izj99C1Tkyc/f6Lc/Lznbtqwft2Ja044fvw+rRogKld6RpKrBqURLVneoi4uuXgPmezKeKOx6T1m4TkAj0Pdv9fIBCflPid4eq/eNe2YwdND3kTrxkzzthFprO4x6ScOuLGeSeWBEKqBpixWXVae8il/UYqL0BYgFD6pz47lDUa1RIEDdoZM0H/IqCWBQPL0Wnje6BrsFt110YXyuZs3x6LXbl8XvVYs8682O8YLnMVsbRkjYWQx/ANwn6GSOPd4XdgqotJPVpTyioxu
bghuMLl3d1C1Nep1AaETC4KmGkiUzfAnEVzQQfnoF0FvNt6zVzP4FK02ITWqBpPDy/veFKr77nw5969+FShey15ttDwEsWpLtP8aaMrZoNYAvmyJyKjdG+R0oMs2ONrQBq9aS7tbH7x5Wu6lPYnXeoCU+4xkIN2C91qOy3Rk1opsu43X5T37eumPWidhxKSsTWV3oZjb9xVzP9pJ0o+yeyJ7hbR1TQhvaHr3wCFpCAgn5OjHq6PSX03OCP58TIQi7+nHqp9Jf833jhEtJsWIlruDpT0H37n9iMneDzfqYfaLJrvbkF/dKOjKAB9tXbqB5aCUv2CQgCw71h6DHfwXRmlbDbEMVj+lhWYNh9gkLjstex/sny9pEKtq+uvvD/qNJ66LZKNozIZgsQcFcl7QeX0Xlk2I+QAO9egEE74Qx0y5mzdK71rw4kpGHHljitwbTLkAMQdM0VFkPVkQq3ignt6tK9aJPV/PBruGnLXeO8ZjvzcvEAnspn1Mt0JPpR85oCHKoKoDMeniXR+ti8b6T5iPHHgSNOyhlvwRxHO0D9K96nC+oHpa2QWE8OP17D1OhjS9yFlU7nZ+xfMThxMtYmWzDnXi6CdWfYYn5bPvCWfARsIm7/FCg/dbIKBcLzpuqdB+hG7cRQCm8XGfDbM/I5VzVxGw3Z4iCqdR1DBJP/zfvjNi4vYfQ3YnfDDeTyoP+Ih2cifWmlPzSiAgMzIsQ/UZou7VTwB5sAAlZx+uWuLaVSPud2Dw2JyBxrinpx80T3GCdKLdnt5ptAYBRurvI0T67zDsvcDRg82Ktqk++/6lCAY2Ada50+DvK5ldUsZYHBC8JXPufQwj8NKDXpq8fFQel95WCfUiG+zHZjGkmwj7bHBa1nCkNVv6SZF+QEF3Yu4s
ntGA9GGoCgwWjfRDqDRbzjc1JVDmZYZuwC3Ky2c6zIHVzmf36/XhAdfH/vrQXx+66+NEXQ4wCJHnoDLhRoidNnTzLB+aKjL7i1D60kudfY8ibkDBk7ks5hRhCEUxMMUxUyiDrEoddZZ3GDgjZf0oMbd8ScIW7tYud8yIDi6CcOtoQTJyz9ak1/GLOUAIeVEYc7G8f8EOy5pJVbfH6Pb24NrkQGQzMubZn8oL5xnGJLtFZqz9AvjSvtCcobZws1EmPpP+abVXT2a3G78JTmD63b7w0QuEALr7wKYMjD8uDe1Jna48+KTO2EKdLiz/JfDUzN187MoO+Uvl084Ok6fHtmVB+SIRltLdYxPBiwpR+MKJfajKN3a5HNn8ktF8DPlqK+TgefHmCbjWYeH/KNiSd+WCmb2X6538Yewj3XzFVXpUPl3TGcOZqEcyxoMTc3KvfMXlV7EVEGpdlWL9CaLjcdsBapJ9U6S4xQA7aXM7Ns33Ejc0eBaGJSwV4QI/12H2H/TW/ig6Nnu3qDSdOhYPRdTAU289hNa3XMbxPahK9Plm+p6Dfl+kWWWQ+0Vd9kQWUVgVNOXRn2vKQ15XrfGh/lzys6sYHljWM4XVe4EBouhqzZKxc1gg4eqfkslM5lP6dvbs2It4/Jf/6Y+Xc53D2TzZCt3Jf2rStzl1qtP2piBI2WYLpThg+IzMBp3Dc6qUpLifceVuDsed0nqitceymI9AJRhk777HpDc6XPpfBTP0HSFJl7n94Ioqj3UhQgB1fhQBkmYJCuMPSA6M+YNm8TMpEUmDs5mrWI0EWOWOaJVf289NgKWzy5XErIdKjwp5Z0ReLVW5tu+CGTnjz0dnZgu5fFbedSgfnhotHJdCmLiyi54zANcM3Dx0N9dCanlc3Tz2
Nze8OfP+1GVs7a5IOk8XeX44gGWymciwoKMOJ8hMu1GOyiASfgiJ5QSXwcLhYL3LpLcYXHIz9LXD05uUZ5N+de6JHLCojAFCRvSjllRqlEMmtZ06gnheNrg/twb35yFuzO0pyKaY5GDksBsGyx0SxCtCJir73YuKsFccjlnTK0Rs9wtB7YoYHBpGCkNNq5q6e7nt+3BnpshJ1lsseClqZ/oXwaRRedlbQPVHdBTf3ZC2Dr0JEMdibbuDTkSUpIdP+h+a/R92yw+LVY5Wx961YMGWob0u8rK9WR1ZKH3DMpLjD74pLP/xTaGGK1ZOjfaOE4nanQhfoIDaSlqpdvgu8xtE2U1PpX3wqXg+xu0P98hWcONTK1ZICfL9yWiwXDi5112DveCdbodZ8H4iOM/3Gra/Q/YOk3uzE7vHxNwbIE3foXrphR4+/RCjfyXtAKgusooaM5cUDGGA2i66lAJQ9pmZ7AZFbcSzjmf6QrTDOA4O2Kdo2FRGcUREN8XYwT2RvcWkNxz8yyTeNdut8qz/m3ud6036VpDzuP1VcSC6NkgXW81Z7A9rT3H9x0Nng9f2LOhtJfDtZmY0ZXLrd9/EWiQA96spI5rmJcT4D8wVDPPzZsoHf+qodacvUWE7k73ZpG85YG/qD97BdvyCQZeRfMuCA9QRdh/ixSezXSa9XkftfP3Nv+ekNAEafcgP/SfKza878AJvWA05sIIPZW4GVtYVsywIuhohwEXuqn+CMtqSKZ++GvkAtqUeJkyQJQBxhHaermDRJg6dnO4gWHV5h9hqR9qJHzXaPKSvEbNgnZbEtvuasrveZHAlzbYhxollitXINBRMZttTrfi9HNLUQGSv7bTSy5OFb7+7uuNnFe2bJJg8Czb1visGM1m19mnnkHEu
mQVyZ5dxZFuvlG74nMs2WBW83ZS/JvCVUtlDJx9AyWBuMmpsOTAj8CQtWKc3GpcHgJQp7KNiBt9g9LfdBnCbteEu9/0ag4y2deE8VuwQiO1c5qOCw7A225OZFot1yYztsj2lSWTyW6Zgj3nktpY3Pw6WxBIbFNbHtHw0vqAlWM+pJsTuvpMs+ir2F0vSZvpEKANcXK3yZtOz74465JCUDe0WQKJy5pHycYj4IB9LlApqJBllU1A+TxUGfQm441vljXKnG8OluNGNRqtptBCdv9HkTsK0WKC5Zu9qASlBaUjGJ6Kl26eguBBSQRU351HstXJkWonCuK+yVeVfi2IY2xIioCZGOYIWynbTyts0t7e5E3/wM4wWvErrVV403Vl01/jb7f4ezto87U9SfabMUexqaFVwNrQwsr6iNifK/5VdgFNb4JK9SEMKCDEtm14TgjSJXgQZQGO/aNSTX02CsgG3G7qiNRadP5G/cV007hpx4z/h93FpqT7H3kTiRNzWxVz5HLi4Wlio+YLr8uoN5/0rKkbOnfVvDxiihfQsd+U3mYenCW/6GLwcooFUUtgD6h5oK+ltraqvgaCa3uWbgA6sH8RM6/F7H2UuH/VQmTcy91gdg6jzNmdr0J9koR1HQmBrlfSOH2V7d+hOQH4fmk9UrbPbjbPaa6y0xeh6f13RFfjavFl+mv4/FNvb0CFGXW3+6mowjQNmeoxuGf7ncNAlEPnt6gZyoJ8J6DjWwD0iM3YZJq5RFIgChrVw+qhW5MxJ0EZEKR2zBQXx8JRnQY8XMGFqAd9SdTnTcwWDuuF9ht/uM+k1XmvgNmH/oim25IAMh5eYWOnokj2vF/0nuoZFh/PuHaIMXOp2NMeqyVver7fkoX16aJ9Jr/1//pTCKITZ
6LNYsCp944KdkfbeAaa6bo1uj3feI15GZxQLN8CxJMt5U3AYm/ob9K1FurDl0uOCw2QXvsapWlebQ3kL/dOu6m/9qTbKbQEyzIzMgsyvpdUpDtsQoLhUrNAt+jJDVpHmWUVLA8UK86WOPF1QmxlUKI26oxyRozNr+sopS7zgpgwLgEZdEbJLoCa8weQJOMsV1NKQfXHV2vDBsPKNPxjS0Y7TAVFo5s902eqAn3w25l4aaoHzOu7GkXbu7aY/UYFiREzEzj9YAJuHagsip+kzOnWULF1GKXuJ1SWKNyRNvjqLbjWuKAY2QZjqZi8U151P/Uj5/4nhOE66Eq5/hDwfD9Vtt9OUdRCCyxWkc5zMrjYKWjH8SNyZbJ+vN5Rk9MvViRaFGMsWOotQYxiwolXByxUMmbNotTOmNHmxohPo+mywJi27DcHLiRaoQaSEvbwt8gFYqLyFX4BDETNE8UHyOvTUN8bkNdZF3UTZ9busjdpNX0hWV/piDtviFA9ZD4BchjSt1P5lfCUUS3IofIMBRCqsKozcUK3e/l2vZk3iJjLpuxPz8/M5UkV9vx0Y9sLmJJraVUbd1U1X8/f0RUwK0uuv3MaXwB0n9u/f/1tXauqprKw3hUqPfaMpn6RZfqNJX3ko/Va6LZvnGC0vQlefm+A7ObDIKB4oZL/JnNT4B/LgwaMlP09mO9K5A3xuBz0jVD0Xy31e8R/LcThRuNEyzbjmn6b+QWxLlvPjkUahHpK/eN3muvCniCdxcNeGD0fqngsrJ55GJTA/rmg6R8RBBqY+X+7xUESLqElK4UWRvmmCN210w8civ4wNlvG+/jLep8uY5xBqxNjQUvaMrNs5rCFO8wGphUT8gRnf1pmbMfLQ6R7cYS0OhtNdHVzq5YMbvV8N
mSpoldjShKjuHZxTXAiATi5q6MsN6TBeqcMY+jGE8rNBZsHrYBIc2JZOONG0E1jIczoPl7ODB95Od0IGrVgbSGO1Nx8mmss9tBpY6/fxBaY0IkhekK/Bzbe7pEFVpLQauuMUqh8oigJXm6xL8hiscxFz5+tL4n72YxzCx2Ut5loWEJN2MrschhPjegb6H5oGxeQKUzVxgRiTK3RdIBrMj+5poatSXvcLrY5f+UTFOTEAog0WcWEfCgsFq/MULdBmtBogzPftibsWab8o6I2GNfHSD+im/wDHiyU0fWzxoC6xO7R0DPNNjGPBZM8OVMxtskUyrfGeaaTpVTQEAorQ0P55EzpE7IgmlhQ1jyJ09XTkfDZpxGVLSnMVb6mlo3T/WiO98rFQb/gJM/Au03gXLJI/gcxgZ8LaVV2dNb13Rvmgz95iiWHXsqv4KpS5BfTBQ3UASM7YcvtG43rDCbK4Qk8uyRi3rpOYHEHtb3wOi/quUKPaIDjVwvGaC7HEfrguMhhDWqca+nGCx5v2PhjRwODpQfsZQPjr7qVgGLzYISQ8qbK0dz5CZo1jzL8RNXvq+jRp6yso4onz7IbrddLWtUY63buO/73uKN+R3kAR4LdC3lHXhiMm0ffwDeUGgltzxDJe8AQxSk9GHCh9AVcrVU7cpuhrzuglbv8BAW3Mme9a/eLEl7J4U5iewxKpqfIVyfa9HGGCy9RHcJD+IvO0NZn9sbpLHCFJ6JWVXDn0C2aG2+vqOsVCpXn5atCDW20gHUT9IfGUA47m4ZTSqqVOdZ+wdo9xQsbpD9ASkVDcZsVEELHLa55O/0dTE9LPyi5DcHtD0EwvS5wmUN8it/Cgh1uxJdx7P2bPrdwSsJAPlJ6Q41S+TflZlMgy6aW/8aR9wSxO
+qNEO0adfexPmWafDvHD4K7ObiqjmVlu75ccqp/VZ+i6ViWhKOOT2WtVCI1rjC+VmVEu79kTRDI/3qITWkZhK9bAWbBLytu+FNsVOu4yL2YcQvhzISeXsQ/WmeUBV+qjLT3Gm55iXwGVWB+gz/u/lVNfGyxLVEerdxK8U738fjCVvTZ1UylSAjgX3lX8izxulPzRcKEMPxNldT1tUBP5fnIzrPV/+Fpg/yys1ng3vMdZo/jxgWLhb5vYCxYv/9DjenjC5PYEY6+a2Dm/W9SR+ZDqFy7+q/9V3VkEn7WrKC5wl/IymTeza8NNCd1anWcDH7gheKX+PFIczV9HvFq4cuLX3/r1/j+4cuKKmLohB7TFBDa6fzMnnUE65Bif7WRHM90gKgBD6hyLPxd2VpdIDtkt1vlDwE+IobbbrIu2lSuYHNor34WgNDwvdwKm04RdMqSFME6GFr2Wu82S8gsnyWmbp+1fR3ypmrwLdGMVYwD8D7F5baJI0GUIfWgz4flcxHSV6FaTL/I83nIIngJweWMjVabxWw3qobIdVu0j9E/ZZO/UtQ+QkUldd+TKnXeU+Wyt7MDkyuyuljynNtBbnHHb7MMoAg1/zydj+f9SJjr8pMbXmr/F2H+rURZm2KZzOyrn3RbqEU4yvEzGFC+SdtZI+I8d7gIQ1UC7gqKWL5LrHgcB17BSSMA15o6FiVpIrA62MngplMBTpH8y+79qIBawj9Xg3hjaENxllNNlnI372Z9D6o/3pNPZHv6U86c3/6Ohw9b/xOl0l6tgMqJnLtFvlhc8dp/R4qVuANmtr5tht/pbx3pBwAuueBDBd729rCc4s4fKFsiEM/nww+vpzy9w04dl8lwbycEfycEO3c09mUM1Tdl5Of2bPbs7JuNDGjHz
ECuK/SuSJ3MSv6ZSylmrrvhsVUKvrhQP5kQAsNeEy3esi26E8YfpeyOAxq6uXl3r6tVRi4wTjMrFOJPW1RFN//k9rq/uJn2VKAL4nq0N34eXPVL+PWqArxdLlDJ0qNqeSMrXKutbkUN4SfnPwYxiBamqUzGKdfZjAvm8VleJbgiMY9ihRVQcVSpyXLYcOoSPKgONnAach4mTzMUwY8iNTqgp1mgS77+cJ4rS2kAKCSkjhnkDdfWH+bBjBy1DplFiboeM5hvyQyD06hoLM2N55wh/72IYXxfxjUDY8jSMCJkLniaLgLpJCE9gGosyXcMnmyABc1F+hKb38QT5hiTMsokHDQOQPkTH9pEkHGm4Mj62GM6HZKOZrcpIzV8fO35W955/wKIr4KoYyYdlO2j25I1GfKnAUKN4w66wD0Lh32h3WHYF9QGVur6WD6vTzsrjRWE6UtNgGcH+PjM1QhbLGVLtfEhbFk4rxgiBlK2+fTLZeGrVPppr5yPjjRGF87WDu8rEMuQZWkOtTMG5RC15HHfFnmxw2D5ZLwaakjgDQeloDddQqLfSCmKhfa/0qgyH03pkkO3fthnmCefQ9aeQpOaIfNHFBYojTefhxfR+9ns37vfu1HRnmFRBnafhz+bOkfnQHrwuk5aG86dtdTgGuJCGn+IeJKdy40Oh6cZHqWWbogkMDAqLagzTXl20p1ixozOWcyBbrI3zRB1zZsw9SNbeEb09RRdYjXNGO+PyXot6ezpdNq6bj5/H5VdXC2QEWJm5O5iAoC1ZOFOO9PNEOqmbH1kVWMQDXetwh+0dLd0rIhyXgBTkyH6BRRwdy+tjUfNFvOWY+5FlFcOM/vvA/ryuMRUZjYvzIVYVbXHNPlFP/Ghiuu6KOfRIBJZGHOVSVUZQ
s6a21H/cFbNIW4O1TK8dQUW8ZZ6wOocH0DhyZCev6oPyKtAytVXJdE6vrisBBV1AR5rmdzFUrtSs3SHWBqT6tpL5kNpeaczn6yoFFTDx/WDLqDoX+1U3ZIJer8azvbFWiT8xtxN8D+GgrDZadfqOlL+in2oE9fYel415UtQZ+DDsLN4OlXJqsmtixyxNMjkLcijs+0arF8ZanMyIQFQlLEZ1SrdAjdOWjP12mGBQoLPte5pT2aBrHAvodjNfrXDulVS98qOpmLn9tZk/G2pbhnIFfAyyG82G4BxG6qD92HeFiMzQnnDxgyaXqWhZjItI18ymf1yBX2sHq+vtvnpXI3iAnvPwjNiV8ktZMGVualRtppPZr8StbpuAmgHATZyUX39DSLtZrh52ZnB5zw0sjBpC68U7ywi70paxSpG6HYcQD+3Xm0AQ1aakix1Ru1qbTKOHvhWnoQvTnqOZoveJHn0KLevyB/8zKO/+XsCbyhzdDSvp+38HK2m3WknnEekkQirmXqKb/Q+V5NY5iuD7/DgUMa8KqAXzGKgg1AWDTHYs6boW3XhcrX37tSaJXrPY3ZPwJvt3MIEjPQRbd1VAH+CdvOkjxv6MZJB49g+N8u7KKXFGFhf7cLgU8TjRHewVdZl57JEy1rSwEMeSspZjMkdLyzARIczKDixaBdNHmjMqZxHzq4hu58yBBlP3yfLlg9eHyk6RKE8f7L1xxeUCZ1nVPaWvEY2cgSXZACPLE6F6R+dfuw6dpzhx9Wwuz59ld7e0JijU10tB9oYuXgjQ9JXsymgqO5uZ5+xjmKdrZAFv72OF+zUiB2BQRvEiWntUnR46lLsixgng1eHfJ0PWRoQDsG7PVzfM46HGAn/qMg6eCDWFbMmq4OwNwTXRoM8tDhY6
mmXkdyoru+LH7m8mzhul/ZS+KPEO3Pm+A3de5+ElDBqo/14G4JkgPXsG0Hfd3l5wR8FErrFasGMN8Kj/Jtm71NNZ002HL21YzcMlNtiKbhHi4yglasQAhhuZns9gVU2jPSRSETlQ3v69CHnWCyNeDOI0XUkoF+wihyMcFcvAO1c7KLwV/7fCW6FyG6uXFdFr3I+ytFxWqlwaxaRcpGTFDHJdvDDGRVYl6d7HTdW9jxv6x2suzFVbFRxFtB0pP+mu8YBdY7cnrn8SvdNNagOwb2ns16p42MXp7MJAIZGdnPf8Z+4F2UXAjU2YywuCx7rbst9PLzrENduyaQBpX5Jd6M5HTOvCKqhKyH3oo2BVjg0vZcgL18Y7JuZ8kKmfdCHtCfDzOaP2L+RWE3MaXcrNaIJn9A71AtKO30c7AMVN2ZRXJZqCJJs6RtS5cDIVWmktT5MDsLyDGGd8DxX0ige4lxx4QwjssWg+Bn3zhfh4Tbwt+z38GoxFm3H01f7oBemrab4WGrpt6nGPGb4mxs/40un2w2m8d96V3+f5O8Nfm3lgM97Mdati4ozPPtHJ6WJc44oKWpB18HsuM0yBoiAb4dL1Tt1OO9eYfuiCjkZpLaiuj+RtKDK4BzO4CvoYbjWnuMyqFAgVj1C2M+ptI4Vgo1c2L8bHlDJCpNCkRk2aPTCgEdCpgJM9diMkBpjjbsKzI7Uj2q4mAuV5uTt3cFUyUeRakAZv1R6UHONapHWzkqacq2sT6dZg0eKn81W8BORGW1mViG3qp4vggGfcZwkrvrKBqJDqQQ+0Fr0U0xQjrferMW9tkALMVpvNSrW8SeUO+096ta1RTuX2esTxuzzk6GVlCnShP9UY+VwXnaI/y5cLAfvhl8dgISGZXFPr4CDqav7s
Y4bcbWh0ujY8l3kiLZ3bzFrLFYCspRpaWsw21HJbhXo+qpFT8jyoqOSFdDwKi9eCsshVFL8oX6zAswuQsvJFVGvE3nBqlYio021w3Wb9aZLZe5vZq5IKftHScF6sDg6GUpYpIY7xkDyZZEsd1CO099A0JmlQTblilVi5jQncJuqPHiWVM4xY2k81+zomGFt87MjO110ovC1fPtlEhQ1VJuwnCBUMfHkX7li1CaY81fy5yg1GHnrRxZcyVMo8q5h2hhIbDZawDuleH/TCq8QBzH6ubNZgrJ2XvarEnSuqRpI5OV7o4JTsglx7LGF35V17dzP93QPyEELX3S6GAZzKUlQ4cuBd8EuDQsHFDJvSp1xsq1EFMXIv4UAJgRaE7Kp3qllwD1X3gf14c1AlkqZsT38HuuP56fmJT5Y7MJtBJ4HBJLhAnzKwF+BdfnuBwKdLKHM6P5jpnM5P90BC06rTqqKiscbeQtr/W8AHxhk5rI1pj0W5vEjiAGdxvqwE8b/G0RKNmGOJvw8lABOe83CED9ApG9Apb5FfJh7FzrnvY3+9cV20G2dmXNA/dGH3R6N+rH1XTPAIs06BV5YT9yKqksn6Rxg+058SFBf6VlQMrQ1vjfMh2nzeXZA4R0ExdJZzJRL27KFJQx6ZlCh3SaP8z59AH4x04ssZiYYRRK3Je/YEAArlj/1oU5XNJyJ4FboXge6t18l8OaNEDCjnseoj54aq2s1D1MAHwPjFMDweW0f76q7G1N3DyzUIkpgpVkQypKai+vqIcc387v349IgoQbuMq1zL6zZP2xPYRzzrx/8TkmYXsE/IKUicFexgHDsA43BNlOX9w6iQjUckwpl0dBB6c2cMbxPnqms7oQKyNHfwzSGbp2bd+1fPxVF57j+E6qxE
RQQ0/snI/yx/fxj20Ab9J7D7a0uhxdwZi8RIxBQY6BS0GrpFDoQdeptQWbRUGv1otFXsR1Be5Ap2DzlvtJjAIyR05vJBDP4v5RxWZJa2ZmyU9OyDvkff9kuip9ijeaiXi1bOG8DA83fYMvi2uMM+f4eboMiV+3gHj+nTjvWoXDWg7LoIc79siELLgiZdd+KtsX2Le7I9Wqwdgj/Un/QMe3eojttn2L8wiRPIUYfoNsd6nGQu/sItc3rP5ZrcUOtjESoYCcRNzR6dThwUyxPB1HNVeuwHGd/+LbWOGZ0dYcjf3kXYAhbdemXzqhGDrbFcwrxruVYjSHLvbw80Un9T5GMDYFAdSX/rEC0YGWxBrGBzpx9RNtMqdqoH+O9Uf51U5pIlCBnwyf6UJXhybP88ThY++pXu+8KHNwcebj9hFl7yisQZvvbPkCp2klfnfe48ow68peMTTu01sb/Fa2Y0AmfyJZTM9t31fqSE9z8YS0UYQVPtV4ifeQjLJQfYsf0HFpWzdHxteE3kw3U+mHwPJug/PRAwKsHr4XEqP/lfBCfIxN2gxSEa6tui4+mjRp8M6xp/nwxZWCBWkS3d9DWoug3wmeThaFFXc5mO3CveWkc0lzgHu1pdXEizFjvreeq0EjO9sSU7X/tVbIDzZdFsCM6vXDSMZRJF8FioOMQYfPG0E1x8k9pcyFkk6yEmiaZPjm/qCmu6EfV+HWkyOz7ElZgbOA2NdAFTtmOa7YDWIxOqPjuZPUd77Na+DXqr8Ritx0N7tL7Lb6UvTzwyh5adf5MDfHBO22IWzV54jl6ZN04MgREM0vMOAaALNfuCoHuX/W/sA00514Plmsr9E9j7GAg7F51a4Sfd05v+6VHVBDld0UiAVGRrwD0Ga1IsO+jVwBOq
ub+mD//VpM4uMzrXVFQCbfVV0E9XwYpYlqwMgVMkDOXlbsXEVZOQSj2ANu3H58rAO3geitTrO57Hp8q02vm/K5AAq2fzhVUaA/1EWRzYD5lC/T51rWv1UGRfmGqV60VE9ce6C9lrIxW1PwyLVk6PG8/GTGb/vDHK6/aFbirUs0jFsLsjcifkvEdD2RjdQ2n3YGsKi2ESI6OJV2OpD8v5+Jkv9ShXMHIHeJ0ucV71FA8O81bSGYysiJoj5lbdlT9GPeTpTotZ+C3sVK2pjOyFsoXb3bH2l76Z6T/A+AdgmYpKz6SZtqaa1bOXKYJvMnuxDpcbKTEYSE3shnJQO6cS3OZuwQQSrK0l3MZrzP456FxQMeq5NZy7kudCQezkADc1DrkSulQ9aTShs1DZ15QrTh3dEPwby9xvNI9F9Kn0wYMP0zO7vDD21ohEFjKRHr6e8il9mUPmXRNV8LAGTNZ5X0oLCLLQ/itC1S9ll6i4k/9C/roJd02E9Wmv1jJkaNK05geYmVGUDn4hoEuHAsZGk9nZMhD7sKMcd4hTYvthCIhzmcg1qdTa+iJ+gfymhmuzz9PGFmYl08wDzanTBXC/Warzv59uG51KZmu+ZtHeqsUYEN8rMtygpjfIdOb7GzyKCh0yzo0p1DOeLv/4VGiGbaB7yvk3azg/652lDny07Oqo/OfP1TgEL4Wi0M6z6R4NUZig74kgiR6KxADxp2t/vkkp0l03pVVPQklE/sl8uNGEgxQq0UAJtFzBWU0Ohopo+q3WHZDRt/ZQYwUZ7BzHXS5YGkuYgrIXXeWm3s5q6jV16sleHS4wrq/CiLwkdIKG9lcZ2w9hkM/zdDrE/0FRvwL1aK6cMC/IgvI6kSLyn/L6N9fL+x4M7Hfi9FxHtz2Snnhw
iwd9dlmV+Z5p5vtLEv866kVYGchRLZKictPNEsQ4dQDcOD+ulVj8SJvpsrlV68Jjezq5BALtZEpnJqjXyuSUwZ9D/3OIXjuZVnnK6k9Fe68Mdm2PfUNEf/iezpiDo9JSjQnNxOeVuNsasdFWbAOqZw9DqS9SUuZwLBovVsjBc6QHV+A0RKzKh74QaxQL5vYHq1DMelbiisYT5UIfz8e2IxNLgYinaN0pMBK651JuQQB1XMxovewZbaSuhaCOHGL54U4bb9eW1udDGj/uTpirClAAqELcRatiaaQ0+0Wj+EFjzkUXBMXtSc6NGDm8cyBzMDoQ+liXTYGHxiyAHObd54ab4JyCl07L9CTMIKmVw66eyHqkgbHqyqQK2rw9DUwwiAnshXApnqPMqV2GEzNPkIlBUaeJ8ewdmZbowKIG+uDYA7JxDsZ1a/CjpkrbYJqCbsULyBherNQHNdpma8J0XeTjNE4FXiDSudCwtjeaayIPtydOu7zWzLBkuaasLEMc2N5ZDfpIuuopVrf9TKyq76F//XGk2+ghf4UPafNgeBG7oC6cDzQZhXYhRKORPqL1E/oHu3lS+gSaleoZTuzOeqKl9aBQaLNNJdIUrQhM+AsSL+o2BGHeUZ8P3ZRKekaSYbga9UoapnImLkpPcWlfexQBvucQr6aOHKorFH9W47nOnTKlVAGbWbo4t2xttLRScGz5QNCT/3Z79v1ND1r8IDrjLP2NQKgjXCXb4ahPccf42hG49/Nlw8iPzI8oHwxEii2iqJKlNWE7XXiysLqUWwMF2TstWWvxVQ5V4bVfU9rTiQc0C8Tw+zAhKII7WVpDN4oqVjZKa39dK7JRVI5CfiYz+Y4C6lOepc/Ph1CSN6vli0rkpg1No7NLe+ZodX/sq+9r
MkzI6qWLdId1T769ybJUyMZFKY5afhSI2zJN1s1bZ2m9X82xJmr44tK+plwv7z8CbCvr8rCV9QFrbZGogSMA892usw2nYilJwy5W9zrK2RI+PlDfSt/f+C7XB7qnESjISWf/sgkWEdOr+SqVMDfVQdNpJ6LDij44pE6OYftNBvSPlE+3oYttPszomuLbyUsrpyR+lshq8E/PFFqW8ecj8KAj9J7WaRqfaGlYkCFSzPgIcfgzVPtICj+xVSKJ0bIlN9nJ6ZanAkPr6vwEoMRbJ+agaHCFUiC9t2n3yUTrJi5o9qJsTD/Zl2RHpmNPZaLF1fo35RvVU4Ho+TKm309mU0nu7a5f1XT6MYFE5ZJuiSxIi8Vcz05b8DaT8jZHpJMDjy7CPoGAr4NSRkgFEVtuiy71WDsMJY4euT92eSEsojW7Iaj1eeYoFrius5O1fPu+OD25gpGEh07q0rxvZEHJqWG4AzcAm66YiOuduRUorYwZ6HNnBHAgxg9IctF3phGqc4/a76n5wqd1K7t3uf1czMDn8wf43g413iFUf6b5XLY1OxFc03JzasdbfDen2URFqzaJz/azIrAn8G4OKX+IG7vxvLXZGSBTcGZbaN8boTsXEFgxS0wTW0PPlBW7WnDqOzhAt1XpXzrnfNsrtAdbClARjNoHyMhS534MUH9cMFVctvqTFR6wBDt3m9t2u5qT8g5J7pOM4CL8u+iAYloDKc14U+/mhHTps2OkhyX6Im2KEyaF2L+Nsuekm5OnprTU+Fz6vENuQroGlMIPKQy/NIoQjZXnmv6EJzRrht4w0WZdyk4n9v01yFS3KnA15twMEtPBpRziLFHGIWioWMuUfH6+FK/J7Du+4XMXaDL67ALu8MlZ+S30VU+eS75fU7ZcGT+u
iry26OlB+lx9y8K9mdPXzQLtXRlR4h0D8R64xztdl7e3BAjasztcWNZ+KwznsAWjNML+QLFcsa9i5hBWe+0uWeK9BGRy3fC1hEKKCrgLZEFQG7GDF3FuV5vxApkxOHAJNNtFW6W3P/5Tdbw8P9HnDOVmC+5zSdFebYaKLDdnUNFn5j6mnSqNw/BI9IDNPVu0znNRBMHLSOv4pY/wjh4EbIrwVEDdQLElCtvevL636F6OWbRGWlfG03uvyLvb7wDMNM9OI5gRRW14+xwVE1DwuA7Y66lFfVQeiK0bu/Sp1AFQZgxepK+6lzkZ0/wEbGLoBCRPjnYyuWQR8OhgPiLLChRJpj2HW0cJQML71X31xjrwMXX2IcQKizfJH82PhqHgaqvDjzOp9fTUf/R+pYvyL98QlaftHAoh8hYUUer8WApCe8iREMR4pkHLXS+ia1zIRHYKmYxDk7OzFd6N7qZh3UZVPyHE8vqQ986cA6yOrJl6P2umXmXN1F3WTJAPI/iRL1I0+rBeWMbQjLwUAWHqInUsPRoW8LYtgqUkvYrrMzSd44UWF2D8wlhxIL0rSoZhSAYC5pK7ETsrXfqUsmGBbeBQNE9g1UA4hPAQebGRBUuV6pHiYqmPvR8oNkSvQdQs9OnXNGZZM3Ng4dfKnAebcCJ0GeeirUI3fUhTaVfk1NtW3q9buIw2WmX+ELVd7y8LQtZ2RyqPBm2alloxCzQgmRglwQAqa44sF7u478wo/G8QJE5CidxJnCRLn9FXj/3sq/CiB+8rUBc0Fh5XWc2iwMjWWXo3BkOGZp3btRs8UeRqhWbqB/teoFRuvCdUED1fu/RxovoTx5QGyOv/DaTUrhBKZYauUbzTwNPQO9p++dR13u2x8wgsw0OLMT5WVuwYqtaH
m/3pWkgSRknZdDP7IYRNeIfqCc+7EvfQt2TndEsXBrVXRhoZeSgq2rMMl30vONXtmJnCvjVHuq11ZXVUYx3VmucMCNJN0NgzALfr2ED74KYD9E94MGyhHWnVrbXBQ0zSPnWp6SMels9kgc+QxR4DgTbAw9hYbeYj0mKe2FfI+ki15FBJ5YYpI17GPxK6/ngkRH8MzF3vrQs2GucwfyQEtGYZtw8saZebd2JSfuUN6qjdxNjR2nSjZr0e9PDVpn56duKhjdgFYEcXQCMKgi47pWHYH7n12VXPqnPqqYwcWIymXAYvnktQ7S9jUK6qGtGFxiWq4zqtR9gA7T9w7ynR/0ALR6rsH6H3Dfv3ZJh0Neyakw5Y6KaCw2+Bqk7K0KR8Go2MyayejmBGEeKTJ+XS6aHQBEcpBpjPxzutlnfVImd5MpUdxaHsxBXTRd5X4oIkrXvI60ZTT488NGvZcdTLs+PSE1RFLg5lJ8i4FLEWtg5xrxNYQ4XazenZ8f7o8f0njAzOJlgkx+URsEGxZ5H2PlgNAyz3w0X3fzjo/s+9+9/n8no7QEMAr/+8+p9PeuoQAOwEXSJttRbWP5X7P8zbcFK70kYR3lEE8Wgnpl/Ssdzpt5qyr7nxVVrk3PmYlOWMLp4t2TrHftaJ0mP5MR0/lOlZmY+ymtSHLwpuvJDThpy4FcunknkmpKHtKtknHYNildC3u1wrdDeVpRjFu015xNbZ7DiqU+EB28BJoKjqooJtYB9k77o65nIh4gaOWhBO5S0zhGqp1h4eKDHho1PRwGS+dahJr49DqaNIvaAOn4n4A6qEkAbQrdXMOeBrff98TefGtTonapVTvn6wU36tiH3s9JcC70yExyq5jtJZHSVwfBx5lpKknsmw08iWvDY7qsB/
P3qR988hjICh5pmH80wHt4KrsX/qFhFqWl9KyfBIltWJXYDAkeqlx7jU5HIJooqjKDOwatCMGHAHxPQGxPYbkWeYxGkdx6rka8+lKz2DhE4T7zlY5b0BDpLW9xw4hwJE4jJpzyHWOnbggU1oW3Z0umLwKc3S4CkisI7JQ1cPAB5QDhWy8gmrq8v9ZBbtAf5rY8FqBdKuldTSHI+8NOZGsMZhy6iLcKBazqnSdZo56RS4xN5nqCEZkFS/2ySaCbqAt2i5IrE2BM+vjHUovhuDEk9CiQKCWUc0IeXFrKwop3x9NxWs8KIidhn/hPiEE/OX5SGSybTB6ZpwWwHG5tF8bEcxlo/pWeeN3lFg0dVOG0XAe/f1cBJpsA3gXUPvvHxcCb8k9/8EnXOrKdOtGZOj9viCf/Kc5paswc3nTnW6zOCUMkK0pZ5UlR1O60Pj5etDj2sWCLGeSb/yzMHuJTWaXel1atzmWLPmdK3IFzr73M2fld7FZKDfsVodVG7mh6pyWpst392038WaW+2yD11a9KRPQrJ4864rMw9ZoRiHctzdIpxV4IQZgHSTChGL614NeIMAURMlx/1TYi1QpKckaiPHiW/wL80Mz+ATmltG2f66gxY1kXq1YMbrKlrdd6JBpbYDDXLghGO92z1NqrXgb1RVNwylP6suHKsccr4niwRtMS5MA3gpZLxbjgT8jOsxsXBnRAF43Yy7JFTyC9nx1eWngdCmxuNq/thAH1Jl8X2UpEcfasNxSNlxvoEjgqHH0CQOwwQmpCnANTAUxyQDgI+2Vsr1AoFe6RoZL/89UK9Oq19VRCYclf1VwenQLcDSeaq6OjfIx6SMZzuAKCp2N80Hycfp/PH9HZKtDxUvfqWuI7noCbBcqgUIFHozdQVnEh0G
ecmj4W/EMMjeDkJ6Er+N+66L2XXASNb0/dFfLjSWh2pxyjM4wULvW5KOgTKXiMLWOAD8Vpgqp4rAIMA2wqowC+q5OHJ4n9KQspOmNaV+AEd2EKrN9vqJCyHz7xjIWBUcQzE2PgjNwGznXFhm/ybyzmMeyKsDuWY+GM/fWDVoQ3C6SxwxjsfAfvpgjjDq8TXMrINwUX2+JeT8exTVGgeN6vuOXJ8UVaScaTr7QFaWBaVMdXKX7Quu3IayLowxLOxrZqQbVUrdA0X+JABSkoaltiVD4fPEVcqpasnAdJZpKG+Tkzhd6wSZg/IUNYo4rvjNpnLgsPYikbCBo8YJeWA8Ybk7wDbt16MicdSz4y4bv+gjsBNuN/bf6x1KEibCIPkh0LSZddG2RKZW5EEEkfPlolenXHzH9bKdyoiIhAPOHsNc1Z/OG9SGDfo9VZiK5sKlQG5x2LN/ifokMY/5qivyeZH0dliB2YOK5Jn9w4tRtY8Avp2x/deQuY4e9d0kBSXIi8pap16+pWAxTtEY/l46JXt6bkSgnTNYv4eSoD82gCzmgO6dkz4NCMNfRAur+zwNO0K9/MfvB+VdTIUuP/F3YHVJNCFjua83RezZ0+m7ixR6oCO7z22gQXlnh5egmemz4ULEWDXLYJDxqIexrGfPgkVXdpjvp0lDObDlRcI4OqcEEco1FwIYyHmF7HmFQh3PST3H1RMRo7VAois0MnK40rXyMTd+TjT1I+aEdSBZt7xjR1Rrj6UXf0RJDn1IkKm6unir0ZAX/tbACz8LqlXbSSbkPuHkVcErAAxCyczaJG8xywurwdM85t88enzRp3PlLCedhz+mogKvLuI+VhNGBd5M0Zok1B5AZNDLiDqlAL9LXHIfA5aY0sz32hnnQ/bbLSUL
GQNN7SS9ceXcH2qS6n/vPnDp2yvreptu4tIJnLwjtnVQIsuidIF/vs8rYNWoGf50snHpqqox1+oxYFFrsiSr0Z7GaFdcEnEFAO2fDnxtOzMHXkJ6NMNyQ/OxfrTIqYOzKdySt1k8gcEnnarLKdreacATjoUjS2YpM4zTQk2QZYnaVruBgv38RuRbEwTLdUXJeHB8zC+j1MVVGZ1Xbkv5/lF4nUUWBRMBsTL1rKM1DfulNi+Bs6o5qUSsI8CWozIZcDS1vRP790dXbvflS8ITzMh23ka2tpOJnLBP1qAzTxV1dyu5RVE7S5E4KOq80UwlADX4s2r0A02pmbYez2r1RG91JUXXk+Y1p2IqV1/ieLCbl7BRszO9xJ5gvxFqpWj3elkOVidmIA1CzkYW5O2E/fxZZ7KLfavlIRx5O17c5ZPU9tFBh8lQ1PD8LwZYsK5mU1wVY/oWBHOufJT9EkzM5oUuhNJQaARYmaFiSxvH0E7UtxrCOggJ7cdda56jt1Yefkn5jD8q2zOMavNuCvYi8bYeUDfsionnXZ2veEOxcmJ/cC7xDCsmzIsrrvX4VLZyxR1kX1qmrNX0AMJ61No3cul+cy7FVKi/hAO/7I/0p0h/igZ/2t/Q32L9LV7w2/79z9Bfa/pr3f3anWhu76hbnz836I/MV9x7kqZSlP+ADm2ySARz6upoON++OXCFu81g55hL6UKB+tuSaTOLvLY2HS2s1+Q4V+S8S4DUaovhPOlwUdj2IK4RXWIRoLy2Z3tnLNHET3lY3tqLp7X3AjeHsBDHmg4lpekLgZGJy18HpyOHjSiOGLHAN0QI8sXE25nT5NJEvhQrtgORtr1YmWdrwpGXEOeZie4Hk6F7h0avxBBfE152TiZTR44VNUS5R4HbtSwV
BQmR5mN8hazc3dSDY89FEkjGODqJGfYHpx8qSrnCBylpqfSAioEVWDjnZ+MMZiuGuMjJZM39YNbdgkKZYYU7hWY1VK/FkejPDNlJq9tYtW0X7Lp0dmMAult7DZbpoX+PB3/fJDq8jHP/a7jwq1n4NaBz1eH3XHz2gJcoh05VO9NV2jNUk5zdG/pYI373syoPGdCt9dR5mDqz7KmvclKgol1ZKINcIiolig/0V4KmpoLuUIIGsnMwTz7f7j7sC84WS0uEUKdV5jq4XSyl8t95qImWtWYWiKfQdQbEU4gWHpkcVKvOKgtcVqXXtY81xZnZkRxz5KmlWqKpXYCBjm2MZUWrrp6yizylM4y1lUHNv6QWcGPx8oFpJP0h73opKhRND9WiIAhNDTtoPJPFKTO4wpkMmy2RcbELBjxFj7xUNtZcNEzpFfLHlF13l9D1TVN+/M/9EWP07J+85uVNjDpOrKkUXlLuenvsYhttX0pT/Vm7XLLgNS7HZyf+xoOFT3D19a5E5zx28gfHwVjBnbx824hsXk9PXB8lC+g4EHG+NUKNEJkBzjoBPkC2KnUbsFoIiM7yGoghyGdx2qgWqDhlFFVFUJxEyzGRSK6N/kdVBzG5lBmVXvFTuDza9n7DykPU+YKNZq1etpKvXDD9/PStnkj/dP1zsv5oyivn61uzlqbhnnKGaF8t5p2f3Mkw8EPSi9joT9WCKCtlA9abAm+I04qsHxvz7LEM8LWJ1NBYwIh2PluyEtRvLGLicwSeCDsZRu3rQa8zDPCsBlkyzOO2e77IfNGUTgxV+5GBQ3dY4rBbjG8M5zyjWIQ8dNhTViMJLQq342SpjnHV6GxWZ7Z0m1XM4UMRbqM1Gs4S8d8q02nZjGrucpkNyV7cILcicNEqSCPM
9Et6ObeB7nNhKih6oqV7ytZMzQT5qDCT8FRqY/GJ4SkvzIwLBciXc2GIooOU1qvF+iSRjkJW77PY+tD3Q1wSqJ3uKsqc7Y/FqL7F0c+zaUwA3iKobuE6fnBYD2BxoTPmv6g5uwJBshhB+jCsFQKGBjOzDyrliYkmncNmMU/pLDWmT+aacwnyDyGzJHGSXa57T8SbVzUMteth76da1AyFBqDEn+ZduJedlkWe9EXrrf0izFi9uKkin/tDDmezCE8V9N5sHKyceFAZRbZO5JroF+W/vSnsrTYs1jpUNU/DG55GmO7PfTIF267mHLDG0n6MM2vLycF9yPwNdTfbqh/cjEK84q6fGd8HQ+CKq3GG6+pnAZMlnaREbR6dlqGfltVNkqINZ4f0SLAU2vziznAlkNvle59xqpJydJkTwIg9wRVyaFsn0WJwyURuN8LM3gbrK/agA0vco4ZJueI1ryCBz2OI6b0w/lru00i+lJ/EiFJMw582eVmn9gJwgzE2VLP/EiJDuF1GYuX/slYRIcQOEnAHFpa9qi4yBZH9dg9gGLgV5c9GGa0kXwphmCjVRALGPpsn/nliy1PDnC4StCNgbCXImS0RVnq5rLnhsmU/YlhhZbBSJsENNYTZ3O/snqphxt7clIY5P7oOmtYI4kgPO0uev7b99Bp8QEV/v39/qLVf8YSykRTS7Vku40xKr4IJkouxJoLy77+rJBjlYtltFiX54oHwhKtgrZQZaVL+/D81SAu/bOfwtA1j83BKcyVaaLjKi8BgAI7SLxav5frKHwfTQ3EtMGHkUo/yrn1PczJrpExkAZcO6l0OoEby7vw5IqHEGhrg/pGDl5+XUVyhRKa805he2V142tj85S/V08b0tAUEQi74477NZjVW7xx4Nth9
Lp9/cVZj2cgdtEu2ZVA+D7xYtA7kjszR+N2GLxOQwzhx9IqEWJyBN/6LeBLLNLZbO8fJbNzaOV66aPsBdeW1r2Ltq+Pz494LaX5cfvxtuNNxJwfun9+W9sivt1M2M4Isg2BP0jE4uC33do7DmXKfW5PiuPy432EeTn4czKpQK9QSFKuWVUMpMcge50EwC07TaV3DPJKVtlzmA2bDgdUFw4MOJc6zAJz9MfmqFytB+U9DdcsdkzdPDJ8U+/IYOlFkIbDyRJBMzHWOQTcQghCpJtS0osqU17Y4icnTiynfInYtUdSQn4KK0Tfq1nsJaAtlol/7eSjS5XW3AdmieRdgPbh2ZEoxe7IKf0BuXZ9sbOlm8aXb4fG5oXZQ8fOman7xYPFz6GA/Xp837OuNc+7QeQYX3FLu4mWiaN5rR5CGKS9GT+Oq4BxlnkcS2ryvIoKll+Q51ROju3ruvEzwXf8LedLYtWG/a8NDd21GrxGcYug3drKvQ3S3yVfd0dM09fKuGKyGyTChLOz9RyOTkIoy18B2sxPRRqSLZ/mZGe/RdZSEStxEVkrqTYHqeU2LwJHYGUs0SSigk3sJ3eurgsMne0Rv1mTQl/Niu7LDjPjpoqH19kRJZYmX8tuBVtiRrbgHRaVnu0thZk9zyyZA6AilbO5Jr2/RcJd7Moht8bhkUokUGgfdVTQLuStuGZWfZIIznvBsJNnIExp8AiL9mzE/b4PK3VI6KoZk6j22huiEuPwfdp66z0VF7DAqqEqllToXT+dN0MLJXY7WJ4PKFg/CBWKT/PT+WPE3MoleIi2X7zW9QYIbJMo/hcc3LctGlu83C1uSt6Wr0fnMx3r2wmaF8EOH9Mip8yz5RsMMzWk4uqtD2uw0NR7HvsnZY4yrDdNT6yDw
Szopty/Z7Bu6O0I5H0jaWzYpixJbmhJ6xg7EmVSVscahAycuLPMgdjs0183NTUyDRXwedNFZae2fMBtyYILVqulUILGhTm87J1We+uJq8n3JaC93H48Y7ZGzxs5iaEpjryGLbdBp6IV0Lf+ad8ZEa/gZ0Os0ErVQlxCd6fLTEAiVk4DD0Xs14FVqkCfvCMi6eh5rC8hn3xogrQHuuZUvgsLXLD+BDCjbO+CJLtXKMTSqFAAlfqwpVC7HpzPEdgTulQffjJH3dJKUgwWmPGVeVvV/1cXwcSBC0MhRvqluf912yZj93m6W/xzQYJBL6sRiy7O6YE291mh3Ib2hbo9fmjrgB6x5+vdA9tFpeHiu5tF7+huXTcagV2A/Zpjla3tuwdVdgI5zso4GJSptlrlCMJUkWzCV/j5Aoh8L9Oywa5biEFcsESgjWp59WFdsUxkSuTSaWLEOUtXEgqv7Fdvmim13higD8iFZeHnG2EBmNYO5CyUVS6s2QIaM9k56VAV9Z51EW894QClrX8SdBq2XsIdautKW5S2Gv9ArsbZXhNGr/YO0h/z0UC4uqouxgqRje3ctSW6KTGPumUGZTxc1Fk/wQmJ5Tx1YAwu+aJZfCRSxkRbA4oGiaRodpNI/6gt9Ezoeq+AUnycM2V9EKueQrUiwSnn7EbJpj2leVlMHKiIY/uemg0c0y58F7k5AgpSX2TWOVJPiItddOSiv/jI8wrIv/04ysL1w8+hEVVGYVDqEsp5iiPtL1IMq4raFhQfZs0uwJvII7YkVynd4v1dYLU7jFmBWcW21nKfoHfi6pMVLB9sbsL0/+JK0l41dIGq5isHOsDxILkc6okrtcn6eRREiTnTZAxXQJ59z3OAiwkCkX5fYWx2W0yGs9BCrtDS8cRKp
ALafrS1IPnRP2r//j0GNk7zQhHNKih8u5/sGnUAz41KWapSN52xgk0EKZx+NGIVJi4DKzEl3yPpgD9o3YzMhYXWUXBdXc63BuRZOekbs+X3zllgmlEAQk78p0mBVkIq8d94/FpRjQjcpjuLKGRiU1xhRkk0AX7JSO9fgjmCFgTX0kCcONKT0HFCB6srnLxKn7WKMLW4Lup7ajDP2VNYoCAGuiOEtWd1HHvWueIAbMwMnlbLtKQQhoWIhhzdlvpxsuXKLSlXjqgDKGvxcQz3GISlIHfEYesHYtzYmPeu8dJDOgFifH0WurF8kTYkoWzg4dp2IJtFj7D6IabL+IezpEyGXwJ2DFcM/qQJ3l8HYhYr7CYZLGoCF1e1PQ053vlZdUy1iJUu/PtH5Dz3nOMaJtIXNmZ7fYJfLT19RnCC6SPVE9AfsH8ztvJasMMbNL7PcMe1yYmE6fdZhWAxnjpwaUsFcSUZ91qZbrVcQ27Y6yMpfAssSZMnNRs6NvK6vDSVFejzj6/aG5copek7WbnE1azyRuS1odN3JeLt2qf203iVnHqj9RTvRkRw4J6rOwcDxnGGaBqQnbugTtAv+xpi2U6ICDYGOi0QkKINqGCIjIlLtB0KdSv1MP5klsHeaIgFl0mIDkCGdopiFNxYQmsiTiCvnEhr/MaN+9YiNY0bbapNCZr87VihMncgQiszA3h05ZrC4X3ZRdZweBEiTm4eG0VROJUvltbF3HV5ed6TMvteL3YF3t1cnyY+isDUX7pAh3ixt43IXkWFdryHHFI+u+UySNVUmSa4GwjJ55wDqpQXpfo6Yv27/e2qco9IXycT9wZWdVP7GVyq/NgMQDXbEma6EEvum5Wphhlzoyl6BGhatMiKyOldqoDn7/lABMOk2pQT3
Iw0uAKQuQWgda3LEhGDZxP3P5bf+K3CunBhC8SLNWwrzZJtL1WHyI3oV9M+x44um/nHL8SBL7tkNZQ0tCBP3S+hbpN8Rp+Oiz5UiAJd+UQzJyG7AOaJw2ZclvMWCKrba0VqGE4umi/mApR4hZplraOlMXyFVzlnW8x2H/r65xlYMcOgFnkIvKjdPy/q80bhiBEHRn7ExAab6XFfBLJ5yMAI8aJxhdha/COjqcozXgVNmYnsBPSQyCJmLbYXcuNwkb7oEMMwY+0AjM4PvLPsAUFfJu42pzznd0ELm14Cu49pcrxg8SDk2j2sSlbl1fTYxKUd0kW4qGm4OxEU0yV2KVQ6O5dSpo4q7NKntWtss32mUbA89BbnRYDpAHpHPg6DFXAlRkzey5wJmnISXgML2shm4ofEqlxTgQIdfutbTX3pgaSjqPTAPB7qRbDQgCQv4QwOoHcZupzea4ymwGyTIbXLpK6l5rNtPT8dfZlCPaz5ITgg84Biz/j+C6aFaEIahUeSc7Ow4/F/BFlXbNoG0M3k2Hv3mH0hPQAjAL2HgGOAnkK/f/q/y02iyIlD1W3axK+Zz/JprF/OexdQoN7bAvjNMbg9Nbc71nEaamQUTFA0ltPwOMKlwQ/xMg2f1GZet5YL7GvXjwt0wXf7R1iyoCvuUm2SbrZebsM/Erkg69jRsODe3lkIUptihXH0N2SInWaBGJO8mmbi0OEWlKyAFI27CpeZNRNrKooF21hRG1UMZOXdeDYkL8p6oZlODCVWr7hL2kk400Hp38eBD3GOdo5cS+iS3x3GoZMkVJDTV6oC9Yb8OiNXjZO/HDF/F5bDarNH6oinR+25tKjtGpAsQ8693LOoGqiKNnhORtiqod6Kkn6EUeeUxYCLDXrtPZuR48gdh
NGd26IOopaaqsTi8nnsAYpLuKSDBkjs8d+usxoUhQRE4wjNXmzbjxRPywL1X5fFO58mR+T0x94Z10ebkH41DDK3Jw1Mc80LrIq4SuvuGCdRfgyyGSJcN9ObIBWryQNcN4fUdhtOPR2RGFl51dnPB2U3ldpC7ufPX4EvsTxajYOBkFkr15/XvuKx/xxCL2KhIpjqzDnwEAZKNknHRkhzHP0xEHdxpdKp0GwYLrHPUPFgC0iSvodFAc8COFw5fJHpPWwPhwKTYcczAsOfg2CjzDrs42JvHe7fbdxs2UqdaHrhroD749hqMCIMN7ST5NhasrjHaj66+iIzxk0aFpUzSR4yi5ILyqi7MPQftlu3wWFMQICCza7rTIIwrnl5tkHcRUhY7vqmy7tDW5cd/6Yqb1K0s/XJfkMZJ+Q8Pu4MNO8ldQ3UFNbau/ReYWsDodLi3RtCCllNKLi/zhMZXOF3QlhMrMQ/lzQItML9MvjhklepUDfvFmpa6oieEucyauUzdMhZREeNYUO7FcgzsiXRn6881kfgMgTxAKQbEW2Najm8IsHkl9ks1r8nb42jMyt76XXhXtX8TVaLYs97SWIYM+xlFrFYvfFM7T7STsWxjvIEvA65utryGfof3lJ3flJfyVRA5dVJ5g1RZk3UXHy7nOg2KnJbSJw/7knuB/WBYtO1XGnkbQm7TFmbRNviEBQW/2+SwZlQ9myK9TAPGQ1sbpA2pc1elgDf07kBa1qV1eb3TlLPVxyVzSUl2BjxfJK3Jm5OzBGTOKgQ2Ll87IxNkCz0Qpj8Xw1OpOcDM1kySD4b2FoXwbAhWYO5sNOCyr3GZltElsz4TliaE3RB8W53/9sMxHVlc1eX3dxs/uWHh01Oipd1yLQr8V+TvcGNs7HPzRMf4
20YWbbWGVD+OB5ZRfXAZaaTVwqF6l+nXaV8VjBApkzsTzMoDXlJQy0RJAc1Ak3Z9PYCB8TUsBLVKPdq42lJxF/wWFZTRNIkW/FaVIsHrTavZFpOeTO9sFJpyXOLncLc/bwP3Kseo2jfuDoBiZyRJvlUPh2TjUBdB4rsira5uL+wIH88xYgsAdVS4RM7IZQKol4l1mqQpMsFEyKganqganqgaHpS3vN1wMGT0Qqe4NXNV9TBWTWqp5esfD/wAM1+mKVOjVz6rt7dzGAJ2/nQ0A4mGMu0RsUjVXqtpAd/DZAXV/dKB3N27vXPYAu9Pmh+mlSUCrQrBEMk4S0/WyuW9ItPnQt3DGNS5xei8PktllMiP70Nf0aJgDGDRcK4S8Vp6JHZqRUM0L35nHUdUiVD7WSHU+FdeZVir61p6pIenspAJfez2vtK/KHe1OJ0zcNFUFmv/151FpK64xVzl/fBCnslleKkQ7xMsfJ8wX8zlOejozvhkIqu5+CNlAB+Cm7jf5iHt/mE0le0ZwhAM6wAUFi1pMFcgk0PyeD6iaB7Uo03poltIqRbAb8+ECXSh7ohh3gRIh125wI0HLOVRWu1mhOy4zUs3BPAFtuFVX8+6OwCXf1DWBURiak/PayL2oHJT53I+kRrLt7XxdxzClRzzrtYb5uV1f4si9mO4FtOnYY9BUqHIl1RMQ0gZuhOvhq2hSytcXknEUDOKQLwInlj8AcHNczQnTRMyweFi7G8v1b0A+q4aQGeS4zxiZ9bUmOYeU+ouw0FTJdYVH9KGfLFl2mjIgwH1cu8PcfHYwH7VYCFpns6q4GVkoX5Z4qykZs9eq64pcnUiiu5yMXjqtJyaxypSUBb+S6Ii2Q/FeorIyU32DNmcYlZMn3JpuW8M1aZplV9+
IAAjN7afqSIaLV3uTcOt16JmfzcLmDEzVw6Xi/JotNa/V/n0TkS3+scd7zeKYmZlwruNip6PEGaLegPTVFs5b4cH8wB6jfdnAVEtXFIrf/VmQ6WGyQ9izkXlO5aVMbQcUVDKXxRl2046t8My+XGesZSm3c86tPJ9PpxJaCLVMX0wON97EtN087QKMjS/EznS+giZtEZPHYfmtE7OHHdSMWIRU/0RrX7keNmadbezz5/U7BKZezcbrRwKQVT+zcNagcU+1tBBbq0KOsrnFfDRHPDn00sAb+jfKqUujHQYDJSmERy2sguNaCg2lp/guinoAVBDwEepIlbZKY+DF0NjhHAgvd8wEIrN+QoZBPvVGqYoj/v7sHeP03l7kajGCK8F5dtEL5SNe076+/NwJ6hIjlwwhzVALXRweYF29fYDk6tdfsjYc5YmnEAwAmqcb19q6MupsWd/QuqLvBOpTwB0VYSv19R9UGcHwpdah0oulkr585ugOuY9+5rkwLOW6FnY0z7+sKEta19TDTKHeS6PsC1BD+X2GGtNmVhRYLS7ERjDyp2WzSY5a1TuXxvIWKRJQALWFFpynp46irSFrTgvhJdSTUL3fs5VzKVnf9zwL3mMasKG/oR2uYfk7GXgVgJCJnLdTrDZMzNMhvFwnPfOQ5wn3f6hEH69aqXSW3GmYxcLEAcLKg9P7N07GCZyXbdkv3xYPfoH3AQW7JmuRuWZypx/ufTpgwHEGGtwbtb0cGqG9g5Re4YrFf7j8i15fuXldjK3758t/72yhZTpz35GTa7y7qPl8rHEBU6SGUfy6YIlOan6NBNMLjvcOccClzO8BgrtL0PnYAFaICRaQAdiAC2AClLugtiBcqgWNZNkgv48Cnu4BOgfCyuRjyo2hMhDbVTd
j9rMp+HBxQSC5+2rxjTo6nZtk3WMPEy83rJpeH959zyiz9a5Axrl+EV0euV1zRPYEKTAhM+S6SHcmjc6dBJz9S4hg5PcnWYJlFXY/sSwGGclR3QzivVaLoeZxdMZ6RJzr3ou/JCBaAnY8VMRTbOa/xCc5ixtZOUkW4PqVfgy3PJ4mvw7t2W0UBhEOTelp6wODDJ9iPYM9Zghv5LcrCdTwse+XCgIkfh7akXkA9ky/Jc7LTNAn5CEBwoDqil5Jjd34uqcTNxL8J+TIVpn0TcRPAXJc6rZF/V3fOavqEt03pxOb2ao8+5XJ4g4Gkvoi5Z5d1to6nMDdbGdj5dQnKaq5g2+iEjGWWrjtBWuM67mKGzpyO4WY3XK7xsgZov1YX835rcPFu9pOU+acvMVtTOVc5W7peyLexuqEdORKYaNgzuZCobLISnjaYZDHC6Y6hGLXwWDLkK446BpmEnfYIVU5q4gQ7NgzfBl0G3WIpLsnHD2hw3q1v9sqhq8yUYX3I79NC//g94Y+7rKslEdTt2f9wfq6uTo7DSBN8ph8OMJxxGijJCQUTGusTVNubhmp2zmvJ6kPKYnRnuCPW+kCqVWzJbeiT5wEf3Z8pBTeKJyEYvN9Raj4iV0cw+rZpKBJdZviV3sQlWkldLS95mlw4mKsoajYUNsDlRFdxg31+0+zTsu32oYzGdvYBum2WW8YqudooFNBM3gi3p76CXrAhXc2L+sVZbz38sonuDEry6R3PSQJ8cH5LoCMwAYg6wvkJ+bvKxaD7SzqRK8RDMikSQ7NzXjRnFV8FHDzT4cC4OJ/I3APAblr7/vHElq2MPYdSaujOab+kZ8tJxajeLLIEZOp7z/ypvpH0jK3YbFMUIgJ3SXo1dYdzkfrchDT5kZargo1T9N
KN+cBH7ZfuZKqDuvUeCZX7zXu+Zs7hXx8qC6acXDqXTHzLrboilKmOojLBhUfur1UAtEdbjTaKCOy9fu4IkRHejqAojV/Iy9TviXAP9DLRkIP8UaJNrtzA/vKEQPOc+GYimcf4WZfWnPfjgEROkU589hUE5FJrd/xLq/EHl5TP9lRJ2Vi+/V8OIjrw5aIONi3zIHu9bOVEHMwbRfrnHBugLoAagA6NFTX8KAA4TozJw1yxx4grZNkNxvKk+o7/GCAIAlYnMwwoxSTeoqGiotq3UV9VGVx3Qz1AaHvYjEGDALzJL6KJEov5upzq3u1QUXkTXKsxNUo/Kzb3FUKGdEU4rKm7xfyngtiulM6JSdoc6bcWI0VCK0OFo0y9xYsbRvV//k+mdE/1jFHYA1IhVTWp776zrhRjX/oa4fIgpwDU1FGlua0lB4EzsMxYZ/U54G71VsZ6VfXp1TDwciEh/rDKTIx6abH/DZYXsOEVqIptXJLbe7CS6bD8AvOzJlVy5FnfZYpgMMMfy3Lv8VFYSrJzzYIxf1e8E4M9fem2i4OHS8kVnfu3epFuDi5nw2s0duCJ3BeW9C6MdqdUbH4JfjJFww8bkx10A8cqkS/kSqK8TaSTZ3JB0OOGB3eJopedI9CZEIqzX2j+l9HSs2MTM9dCY6dfhU9fKbKZvLOXt/Td2Xu56gq6ty4b35N3aId8T5CDyQSGeSUQ3sLpTen0oWJK+5XVNfy34y8a+M7vlU4mmEF/aK0VNCrTsbLRBngDgN9lZIH4Xc7Lqw0G4nPi60n0icf5a/viN0IDfOj08krt+IlzpfbVO3j8u8oSlXW6iT09ZjcNgFXXKEXSJL14qYfJqn+R3maQblzogO53Foy2/0zlBaJViH3Jnl08v1B0iXPFhk
+HJxsmlQl+vvAUaX+Fu+q3tAqDPzfd/DVvOaSpW7YHBvKn/wk6DcN1TSfDgGKW9To4AVTY0yehk5AdLUItVw8Fz1TdllvgdDTJ/20R/gaWMgdPKPkBZ+ODYtt+WEA6GKyL8lzF/784bWfN3F5NGVasbUsN865Vd2Qwx87HZD04+qecX1q2a6h1qBsJuC8qvQY8al/Q+/HVJtvGc3dGKVikREy/QuvMO1Q1ObHNq40QXQFRiPX6alRUb0zxKN2cOIfmSn4tcgPUUOGcYjPoSZzfmgt2voTWK9DDMLxAWPQsraDTIOvw7h/bPHDGxWgRJEqeC31yFAVH4Y1wWyY7nwmCsNuomJ6Zg6UX/qcOOs98nAqvkjn17uHdF2XF94EwtELaAU0vqo6oCRP08rib6jz6mpm1HDqku12YNnzs/hJiZlncrEyzUhQ6sBLivnc/IGEOklRoo03X6QZUs0hYGD/iS1faoDa3QByX12hYVHaj1pquXoxGgerAl3h/ZTxj4aJlwDVSinfLYs1feZ6uLupMdE3hg6zMNa+ciwnzw2+YWpzBmIsErfjTVkWTlEic3Sgoppr9OsvJ1FAyINjKCRQ1wS9qAueLTnns8Fqh4O+jx9b9NxHLPoxchF5fLeXvtuGi/xxHK7MaEsjWGc0wKyb1X2K3WAubIhcKXgwdjYxkK7TiYtPzXhuOUn+m6jDuMvZC2tlNOLQrOdcRV5+YDaaVSEmj+0+frNtz9ZLyKquJBZEz9s7Lj3vdWPtz3J3mTHNssfNi7eA87lAGdtn5i//6v/ceX/Xr1d9WM8TDajzy3QhNWQiJ35puEXVqyxdyccbXg7y9t/pHH2LFiqW0PqpjX+lg/9MHDkrodlpvzXrxNXxVGJF2jCuzZCLDl6dYcatpes
VXSRglMN9QgeTV0uPlYm0YSVMEtmRZXT2UnavVMrH4YPhq2Uv0SAhUwt8cq0q/wM/IdudgecDy5JhTjrkBJ1gOo/SXIMdVmG8XqIF+i+gDzru0MVHHdp7e27wmSMi6e85i1csNCk7hNZp1k8mPd32DtbOul3Yiz0MRezfu9Z7AXXalV2RXidWRWsuLRHeFBBejYwYOwrG5eWyHvvlcMzSnMbDRyOxOhmCV9ClQbQIHInhkSgGq+Tdatc3U2mS9J7ENuTy0cZCOeXt7NShFbeCew/oRZGsoON74anw+V1pyouLZbmxHlWu2UJe2VJohPtp9WOjuxWZxcs08nyZPhanVRPhHnopNdvuGHynZA4lj7UBlb+BOS92ChnwPMEV/U0HZmtrVqnt70jj/dO7DdXbp8YvxwQRulHzHhCcRy8F93aEwELsEzFOBEo8Cqf8ucBphCsKz8zN1PUNwbr+LOCn/FAekeicv8XpNPsB+vxXHnt/fpR3eTYGqOe/QV207gMTx912BwEJf7TXQRXPzxeihJI+BhEfrUhs9IW9Li6ZSiFOrH2Q01+Ah1EVOu/GKRdovBIzNsvOHUuVCiRzHI5fhr1vXo5HxLfAiN1gWsTVKl0MsV0MkXq0Ii15rfKQKdYadUrJTOTM1y0kqcHmkVAT6aKhng4yZ1DlOpSdWqcaPwr9udfwQbNKeItUmXIfk9r2b9WdFSEKBGC0B2NoQg4MhNFx0cO8KfIMnid1DcJ1fjR++NO4MpVITh3LDdp9VIquF5XTvINE8ZVDJyeBOTV1j0cYKWjGK3fgZjc2yKqJDglN3tZA5T2CI32bhHuuaKoE8kq5xfhdNlyKubyPHzKy70JTCgosP21IkYERiRjAa/v8MwsUwxAjRDrwqcjWDV4LT//
tmgpNXgI1Fy1w6vDMJT36ost0TVLhPJKZEI42WW0nJxiu+kK07LJoUiOoq40ahqEUK9XXUdK7jeyJrzTnFNlGXptSEHiRKDRRGDh4mBPUb8C8TjlMV3uoND2QnKxBI7Pcy2o05XpFZduy2OXeD0CjFAe3VHUeqTzKhzRfXT5HTBM4YWSMd2zPa+fM+qCfTL1FrWcIq/CUMtlGqVjcFi8ZawGVwcdObmXAs5fxJTtNVFymYk9dlwHMa5Ua1sonA8M3k705Rgr7EPS1mmMsOi20iSXDCeN4e2N/iJKltU9HJL4aNW9AsezkZwXmh0G8QDHu2FAphujVB3zESY91RK9moqm07KOOc3fPL5Cuga1Www6LVC3Jilur+prCrQY/NSIMTWWygh9WVa+mxqqEdLh/u5cs06+1CzojIIfiJUDnRAJfA0muG51qS5WA627KAo0U4VJPz4x5c/6vikaV5qMwD9NhRDEGgNhqEzhwkTiK4muEvgpxgLrblE7QI1Ro141aRTLoOhkcxUT6hQ/qadeUavWPxH1LXA+OXewnlQ1Iaun6iffiUyGBj8SqDJrdNMms8tpo50UzVhfUNigTkuR9ZAAuCpo5+SUa/V6RHUNJkbnoKQksi1WwJLcR3WaEOmHio8U+xYIamW1JkITRiJxHfE0v9sf1ZYucIwpO3G/LMLwqagwctYsSLrzRC8qWvp23CpWm0DU7gNa0nYxqPYUefXYlrq2hTgO1r4jJ0taZTVBM1dMGfkj0OlNnBAl7ubtM+PNEWrJxATt1fxLtvsvqXUIyBJBL+jBL4mia7EWPw4J2W5q1GG8BxnbUjbY7AyFxUElfyQgvHjYhyQSnzo66B/5cmQs/TzrpTVtqF2tHjjXa6DBkr/1WUUZ4ZQ1RQNj3DxD
7Pdeh9VjZNwfMYC/dMPNyJSGVGrQVhnqob6MiyCBVGg4bzIdlZt8Uzd5OVYVQTpdI25iQS7iJOsszhtUQ/SkQibqYTKJF9G+th5KPzDksdvy3NgWwEMpdWKenQqM+lkuyb51lnTSnkdju2IYrjl7hvxoZaKY8qPu4BCLZbLP0OOpTH75jkSuS0ChU3GDIbNTloOcg0pJn3JXp+yAOE//D2PvAmZXWZ4Nr/Nee6+9Z9aEAcbsgay9msLkI5F8EEPKQVjTzCQkgUQOir3av/iV9ufag5YZIp9f/0lmOEgpoiCK0tbWiLbQNmnR2gqt1iBYsdLWtlapR7RQ0Wqlnlsp+Z/7fp537T2JflUvMnuvvQ7veg/P+xzu534MyArl0C9WIaR5HF91B16VXZCqBgYFFm734BwfVR49BPQSDMYLQBoMTEKPAMezvQbSVc/2EvwhzCfG3nS2J7M3e6+FQgOV3Mw9UONFnes6frpkU12eWuRF3irSoZZ3pDIS9zVzvWkDeLq/Cv9MkPuQWF1RqQm69Ge7kP0OtEtVnD7ot4YlW5E/EPBDAxWEYKPmf532iGbi1pBdTtVMR3MvfOHkfETj4TYiC2N+JuO/vjTgHH+W7uVPKn2DmTk+mzYnPyrw0c+eTGojHE5yckS1jR6OkR6K+Y0XIX/u3z6HolChU5pYe9ZCPtvhaAMXAqyJQjMeeSRXqntTAfM3pmoN+xaskCvzn8OmETmWDXWjbMHVYpXnZxIyLTrexF6gZ1zppbAuvRRa6aW1ahNMONo1M6CIpmAN8R53flSpC0n0wWbbw3HIQu9rdRNHv8In+xxjCVoVndKIEjBCGSdmFpWhhkJi3d3orUX7gQY5s6SiuhFz/rc+r30HKBllU9vKsIdKqNXGnNuCG59Z
0hqbqoLrEaKfw9X3D65mxtncbi13xfZr7dQtXCg/RkdF7mymlOH0YHB6UJ8e2OnpEFQXnat9s53JrQCZtTvkgwfuWeEdotFcbWbFvx6xUn6TmSpKF5SDEFH+ZIi+55BXDX05OrpQ4IyKQqAByC8GOuf+70OqyqrrEC6LGC8XD14url8udvW6CHPSsUbPJKQw/W/7RNn6GJwycIMa1qgXj7HML3HhmwLJGapeYom/OaRqy7wBqrb5rUl2koHjovzFltyQX6MfvPy07O3MpQhmtJJ8aYENpnEwK48XMedqX2E88/9TP0y5n9a7IxvdkXPlSMDhMMzTH2s6+/b6wFfjTPFFW9Xsyv81tuChaM0aOc5/nkQUb0eYrYoh9s5AlaUq3t014pEyNHPghf4ppV99iYyWUfXP3jn+KfIvJVDVmlNf1toujG+mcSi8IuhX778jMHQFlQ0+wt+tKXfKDU1b9kS5Uq21Dd5ml4+H+gMgAMjO8c2AhIpVo6b8mTp/Y1xhM5CYU8hglX8AQED2xo2+Zl0/6zEtVmXMKpYvNIe6JsVWy3dBUR7zROZXhzZTDam+8GJLcYSNMhIEyIf+ysOepoB6+Q1N5Es88mLSCNJEAMUfPd/5jeyaZ4lr+oXAR/IOc4wYCN1ASsCz56rrIaD9Qx8qwunWfvg3ypBkNPlLuYJkfsIjYHpRAH+AKPxMkICZvW2+9Lqk2fayOUxSXw2fa8sY9ZlCl6ojd7gPpoKYQXQOyGofN2p4lAXg1vDVPxIBZWwBRZTfoinQ11JDzk8ftSoY8stNITJUGmY47UVS37lqG4cY3o2iMe12eDayCa/q78YDHvp31RlizRVCwo5syuQh5nAjTvWeaDQb+JNJgRBqPTlgtfm4SNnlqAJN8TI8VK6E
ag+Z1YcKgHZw6k5hS2W1tk1lakUEsQ4BNo5rEQ4y5iWl3WjD1tmOwkqKZmVZW2n+b/279g9NZOTv7NS+3lIGeIJmi4ZzmgW2pReoyw4wX/bae6JMl9T2/Hd8ZpbhHtLGZLtCvILatxxkb/DNS7cXjdmK1yGs4QJdFQyjQ5XxlZK59OucJMTHpclG0kejWuyz0QxrFZt9RBeDRv3iqrG3Wj7izYsZDpXydH9kJ4MPyHmzK5H7n2TrKQDzz/AFxl+EggHUYF4URNP+vv02FPLacwcXs1fj5NBx/AX9Q7yojF4UbARp4tr9mNpP3xVzMqgQyN8RKgW9Ridh34BMTjNzh1n/QkXjhOTh5doP81+HOpJ92+xeIKCjepmzhIhRXae61h2or210cDDdG15d93wc8X6oUBdosP9cmBTn+Fvq6nU4OK4HETCeggcH6Zl+/k8B+04/MiUXT8+/EZaecqDYN581kgwF0ZDXMlwa0dTIPWWRan/QNLKo9lF6K5J/8I1wSRmYz/ghPED+4iDtn+shF7G6gdXh40H2WKrbdps9k/+pTJqdNcgRNvfgt/fLoMCxCFcMd+5g/zD/m3daKJNoq9K5feGRX+h4q4ep5epffvoqZHFFzyXMyJShOtSUHddRkpwVelVEhTuvDl81v5BVX/8eUKG54yiYAS7cH+aDYxV2uNZKH8RzWBRywuDRN+GemBXgmPP35X8RZdk2BLiW8F4X6IIdL+t5AKwUqo4TYqt7sE2DqZJOSJXq1N7nA39/yPvIBjHtjWa1/FM9fnpJNQmv+r5HJ+Z6byvqPZ3pT/RgqBIuS14xBAc6fp1KyjWghp2cu99R0frZn4ZBqun+MrQpXRJ0rB6VFZ7QpEDStCryKAGGl2ogF8hhzaDstUFb0VT3
WZTfm4rUk8+bghwFkoP9tGwVirwu3I5XaTIbvWzmt6HURQh30HYRXVGhuf/TXlZmcCDS37IRue9FtohzGvnTMe6+gtqDETtu3lVADjBGTMJgyQL9VfDKMtDCcsEcsz8rf8Hy51LmjLGmjlVVgzjVfbkNWiS+McoLMIgrt96iuW8TyhoV2H0i2QpSdUUxtCxf2swZKfDPOLTHAv+MQ8NWp9MuFm61NtQcDqELy0wF+QbvRJySOul9q8+Y6lA0CQG3pzyGk+oEEV3104e9HDWu6K9SR7ynjnhfo9/UvljaqUlnFCsPvLL0lXAYzvdc3c3bC/8gOl81ovzTQdXIPuAHyZILUgJwCtJm1NeWE56PkZXj0R+bdhlP2ahpVWKM7JItwaFFUy1Yww4Gf1R+S1oCZZJgPjBdCnbra1GCKQavREq2SoakcFosc2HgkcFvaa+liijTKj4dqI+OdnILDsfEoR8+aWjZ5aCGyLQ5YdDrul0goZSlKAG1a5AofbWFGuSX0/0EswV7x4mwOlgVXOehvO5PVGurnyTGt4wI2AAurgtXdYyE+0AMx5CJKUqVEtGHSusFuesaDY1c3YSIMG2LfXA9crbQV0Y/ES5s5K9LmRvLMbaYNmlvOKswp5i2YfGCsDrszeow2O3o/OE0GZrXbBLvnA3f07cQrs5QUfNhSAUQrN8NlDTIJoWn62JYKpYpxpurmH58o5JBv8awUhfwM3IYwNoGExFfI7WRxLILXmkL3ds1Y7RCka5NV+tpQpEQYArATwVzJZi0QaSTW37wyG3XFJEiumjBsGCwSigyC/PRx3PVlldqPF+EynWuKmroGo7eY4PpHXZSQmvC6Q0ju2F41A2pQw1uqe9Jb+j1NcdTPLyX4OabtZaQEwyJEwzbDR3p
6Pm8/Lam7gv5xsLrI8OC2AaPcBZZo6/37SduFfQaggwie/o4l9R5QZ8rIy4UqglTuu0oJ3zj/YuLttVjw5MeDqBCbypgAmqwQzYqpVu57ZvwUWiJM2iY4W5NmUORD72m+uV5dZbQyKB+1hZtkyX3VD+V5Q1WZ/LOsg1Wjx5yQaRUcUmHCsoZyEBytpoZA9voE/fzXwcXNDIeyJ9i1wZVyAoT8AKj8LC9g3HxoOz9gqbhxMpbMEGjN1Z4L+mYI00bLPXPyeizc/xJPYUpgdCBePtb1EGmQYhjn35PmtWPx7axkexN1I5RpmsVL7nEwq+sSML4V1yserFozrGiovR5+q46q/dCVowrNTy7H8676rXf0jFhAn4CD6MbvYzDikDdZb3MlYPwrXYnz5kKriibVYiqGBkr7FaR7P+4Cmnz5qRsFoko/hcxRy3TTpB27BlT8Ow4DMQJRAg4h5pFhoyA/MwqxFno0k10pIEYjOhMDFyywWsxn1A+mHcx740WmcrRyZImXQFGMq0TEcldC1AhVb4RW8vXg/ntAdSlDGZSpGFBFINwRSbYuaNamiEtV91XhsN3W3XuirutenTobsyRSfUX2Qzx+mWzSC/mtcw7DXcxVdLIoNFrmnvVKkYdx4RoA3MOjtoiK51sF+Y63FR2wMY5glvn5JnyYEhkJDdtwPScK0akG68FP7p06o5u2cA79ohA1cSNEca5U71ATpA279LkTJ/NIB8GJ78xnZbH/sSdomVtY7am6JF18d45KuWjCFdEWpOlgRMaHZuxWzCo55Yo09qh97RavoOUS2DQ7BRRiR29jPK/JAsRpPkYip+sfdWshtgi47fsQB/Fyjq3TyTtHZzCcEritjOqaeAssgJVkUytVpeEcambWqm+nHzakl+C
aFSkXHTnIsSD7LKJvajv4Nx9jdrd13BewmIkv4TXlyP4J4ez0ENz6RBoFCPqujXNZATuPwKFzoCwmiWWLKY+ze1QlkQRylyr/shWZ5Q5R3jUCdUHmcBmT6YIKYHNHpnNHqnNLr2aWAAAW5KH9mRKWyrvXTbcIiSgOx4sRTDe4KxG/r0YiI7NtBgpaX/gz5/tKX2ZnLm6ZNnKwYUdMpVG6gjnqs93d8zXjbY0+1VLRgjO6r+y14r567kk/YVL968Hx5u60ixsApciO6FgbS8IhQejlUIhUnAX+s7o3+js1igH2/8fbD8QOKJR9MKsDqQ2EXnqUC/H3E3Q2jbMgz5iSYlxq2Wa0BkRCQTRbquxHhV5xZ46iFHCjXHhgIO5iq3iKLW5FgDPZKwoZayogT559/tAD9zoILsG6lKicWB8m2VNiOq9eob7ZUfHvQJuo1USucGLkQkHS+MirYOsX3ZqQnFTp/13Y7XcEIqLivaujm4AXAngTU9Z6rnT347ZUEVqsnRIuFJFF3fz7wBgErP5hb3LglhbSgCE+kiybppyOifkUJSPZV/S6/F6dk9eMgeXh464TBE36EOzW+aoLgoabkw0x1ulA2kZYWil2czot/7uIwbY0rlXMvgXcU6g5muo+bTbKHWHzgg56qHKWW5hlo+W4ra2g+VPhK6zQp2bQVZ9+H21dsMP3KfamkM1PP+8/Nux6rJ7NVjpGSMzVBkgVnDKGwl1MUXIstKwQbGccU71vGrUG1VaGshKE1NcqDjEbT2rX7eFRVsgeGLCeWWH/pKlv2w0wlC0w3w5rzGIy2VTRNp93+uLkV76mlL2mNdnIDr/HRyigv8aAi3UJXoZFf114bKf/5r5hPYQC7YH6u+6cGP+Zbq0fFPppzS3urStPKKZ
k8Ia9DcFHk6OB6CN/F+oDq9n+PNUtZFV/2GiZZTfyvhhwKSQws++1PDbRqFgKT4p/LSDwrBKyEV3QXgh+/6ZEL4FZQxCNY7Q1KcQWh9DDLNlE9L5T76DgWaNAHpjWuriIIGv8iuw7iHghDF84qt7rJCyhSaIKmKhaFydQIP+DZwzAY0+w7qJF4r2PHqhYcxaFJHvr59ZaS4nNGDUibBkTiTUVL6CyEFaSLjBrjHPA30UJvUUiLLCV+3QoNyEpXMDwPnxFJNrklxAdK6EtoF4qLXOI6b1RwbjMn0/oCTiVFUWn0zpivUM0VlVY0dLICz5wrR8wnoPChST3gahU449iCfUexDQoE38tkrkxySFP9kTAuUZ0FZW3/Y0hxT+DOtfxswDFGr1sV/6tCGcMAaQ1xUfFOklHxfm5SB33rd+V/s5Qgp7sBc20nMeQvk0Z/y5orWjS9CG1VJnLALZU752d4+MtZf1kkEYuY33aM9oRh5o3pH7Shc+MvW+hfxV4+pCBJ5RzBWvavMQ7xZeQ0+jjiYJ2kSo6CkttnC7Lt+9+RsCFT9oM7Kzt5oDkQS3h8ukaO2qgcRz+BkAUzVGRaPBhTVAePDLZnRI/UR6HyqWYuMSEZ3/Ih5aMu7CGk/A7vSAkyOQmQtHjD+xYUijJ1LPpFZmedr5ti7jUtVBm/aI8+jHjHmPtHtPUIAkIikWsfPyD6aEQxjgSpZ+dduIkjlU336jBeJmHOFyVMnyUrcYJqFa+qBsogOrx11LMUBx9tYBI3Jozg0N4ns1REFZjseYSfFx5M0DJjbBesyhMlRC19vZCZzG21AHK1WOMoHGm5A0SkuSmcYbImlhQpc03BrAlRFoqArvOJRWDR4BXdjYxgipbDCZ+r9onlZYr1qFoI1IdAdh
r4T8oRqoGhzJ+mTuyD8dGrGVrLMMaCMFT/tYJH/+vcGWR8aSkCSwqDxCuTMJu0dp4xoo9AFvWfNHPlfp20oDLegrQbmLLa2iDf6kSWVI85kyOE4FnjgDaGAhuzrJ74xch4RqvsfKkIpBwJVDPRZak+E/7FQtluzp5neFCp1AAQYOmc4DbvOvG7xzA7tpjZb9VDScLau+EnVZlcbTfRip5BOVpuEFKqjDFQB2hNheZsvRy28MLVWR7z7jWNlzKECWul8m1RdkNB5hpg9LdOHr32uRQdCNAbEK5egBpXFtyKI66Pfzt6YqICbUWD7o7yYjQFC98Y6IFajwqvp5RjMUguovvokmmePvvaS53uC9x6+eh17zHp/+yVgdYsqWXS1VSsbJMOjbm6shQrQplMTqatSb+JbHLTuA8kHCa+Lq9TbmRkKxPKDsaGpSxDmYzDq8ev54oE2r7rw7YuOYWHi3v7odZY4FtkgW1J/jWGG1brYmGgySM5F/6IAk1e+23SjYOMgj1qP7XA49ADgXdow0ZWJnx/Ai+d1yRjToTXXf1j0aruhRw7zySjfydbQ2zN4S1BPLVJg6ixKVLvNh4h0LaJbKhFf98rzWV1UipzJcSQkT2JnIWTjyPNi4z1LHuTJmRiseRQB3W6mBsYc8hFS5/UZ6ZllpLqnnsw8hU/Ps0tRU37zI1RoHzPkHX9Ep+enZMU0PNkhzAJ/AA96ssD6/amjNnV01bMbPVrEvJiy0GOW/5mfvCf3UNFrrKtSuCRUAXKejw7uvMyf/Ukz93p9TXF9UMjFQhriii/Wz/ljiaYKX8vj8ySi3nfx2H7gJrYsi1poFQX3yIAKhJQZLWtMnjUVLDhmWf0pB0XHRzBTBBfwWkabBEAtaU/myFdPS3EYjng5k
uXNsdAeKN4vtrgSNyesMg1yBnp1zXPP0hSQzNC9Ecp1ZIeHsU0b9Z5WS7smVQ+B2uGiCORq4qOHTIGwQbysi0WAisdbtYNpdiz29jXVCv/eUV/3mkygKj7lA7oGUCk8yR3WgekoeIk/IyBm11st+zUVhfDVDFCpVPfmhSCHczr1vkYmIU3mwiWv+wNpq+UkxMpeXfW1FWH223uW5MYmwAEL9DJDva7CjOvBm9dVpSEPfygMrRTDHiiZkM65SPi9/wlfUqEXXcksXQVktUXCZHyUt//rtmLT3+zD9sEG1di50auphb0WbgLcU+U/os5hC1C0qwyFZUrZxZRj7bn66IwfX8I5Xl0RlNiEy+dPsZ3iH/E9SM2kUnF74Z4UOjKQLjekjL9d6MaIYM8hyDggIiYBIh/Nx+LedZa+wPBuqeEwgkFXD2Zybhzma/n4j3z2Em3LBbU3s9KoX95QPLtPVD/OcWl6fCQbZL9Vyzh/aQBkGxE5JuHOgiUDyG/aZQIkLAiZ+ijH1hVjh/+hvZfGX6WJ5Ohr1L7zsZ+syGSIjNFOM4WtH0E3oZf6+VA2S0LrDiJyVzd9XUcWQiaU2GRnDn5tNfcBmM0gbDvgI9V1QOCIr8rpzFFNlaWIkz2XYMCKynPQMauutIOZg9NZlpTEHqSYFmbJQXjDAcWv8RYtOWI5VyFuvYPsIpIHaMzc5XNA4BhZlQYPpwo1oQxGJ+V0BWZrIXOZz1tU5X669yosMCMtqEqMXOsDSd08eOb9fRddz5KuT4VHzqjsLgDI4RaRrsj/zmcJnmjvTUasnH0HvqAaE9TS0+vEb0APrwit6seZzRW6T85QVR7UwbiAMH7/EmHHq3EdpIEm3w3leSwPSK1kVm/kjlusRKUe8m9WWeIUpocZB
kJ1pWZNTwXJYau7nMjWDe1xEUbNLODf5czv7OVv0yyDEin/ZWTB2lX9wOrhlepwkz/Uw+Ho+pw35HwdSSQdEE6lBX/hzRs6+SesCbw42hTX3xURgLAue4uQ4jJu0upoCaqWX3xaSoUR+eRuLLMsKm3B0cTJhFLVi5YVUk+oTPRBu7zLnQHTC2ZoYSmvDapFolrtHFlYRLGqgObIi8PlPDR1aNa/p4mj+f60B9+rKMHSQ7ZZJ6zBIa8neIB3J2GIAX47StwBc1Va2f6BKVddSyJWvGi68X7i1sxvzGs+J5DuZOVsqq3VyU0gsIF5aBuTwn8bONNW4v2fZqXQj+i44+xlLnCR6KjyqRDb9OA+TwD+S6a9ZzcbM+SHoKZ/y9UKNdyYUmyzlmNelHOWSjz9FgBOt7Py3U7WvX6+Q8vxDda2mUJSO+SJc4LIb3F+hUo8YSCpwRCDExe6f11i2nPphWGvwk72vaQmDkQKUvXznT4UOIDZUjzJ7UMUKjm6Q0US+aLyig4P9BNCTFnsaN/qcD/b+Hw4rk84jszoxQ53wRwLMdjEuoKfByxX8iDMB9YeLNCNgTCt225hl7xxC/VGaY3lt1cW2S7+dq87KyKXaBRB7EypEQ92gtugeMak6w0YF32wq6Lq67GzS6G+kd3N8LDKd1rHujxP1q3QzeI48o6XV+9AKZTX8FSxxSovBXL8nDC0xYzk0XrYBDAxbTVrzkUPlqQkUxLYe8z1yC1HAR/l7gmGNEhvI6fqI5TDLjvPcphYBaOPlp2ZZT/O4NSdxrf7ZmP9lyuzELYgUPuKKj4zjIreVwK2slQ02eD9dhDtVvcWs9q4hMivPT6v46hP5zQnB6hrEyO8IM8WqD32tMGgcD6VzGwauiB5LFYXphXIvg+df
wO0s3KgtmtI/W/RPaiUIHO9AkV1iICxkYkbAWMVq7Ng+67PpR8Q21u1nYqzhlVbH22OwRfpKfUuBkT5le+t00QNDHCwlMYUDPJ6qXAr2R6Kfr8Q517PYsG9U6pEz26KasiZyTqoVWWvZVpnhmjIkkpA1ypgUhwNX9p1hhmH/JJfalcTKaiZqrUJkb/Kd5lr6+ccc9cRmsFUyXWpzcI1+am8OrtBPW4xWjl62K/XT+s1ayA5Jhx7V6inNd92OTzy256zwau4FXxNFfUlMnw9Geu3U5uBrvosFYMplT/s1DClwMCR2wibYg+b6d1pyW0k9PSRbccJorAMO+aQmSUpMIrL9x6CmQ/Mlh4aaDpnyWjYQLfLMSQ0u2jPJc9bI3+uvrPlTn6J3rzO2KgUJtfu8gpmwfp0J62ff81e4B4byszyNX9VeRqvEJquqBOl1GcPTaEyPxGfVsXXmJJm2BbwySqiiLZ8Oy0TpZ8TM3ab0MzLaqCDwtEeGf2oPiaul5rRpcOkXQReevoQuEpLfthFvP7NH/x6XAMv9eY6cq3AoRm8oW0brEzztbetC+Kg14Bmtt6g7/4cZ63hzK4aZPxydhZ1bVar8QHgIvClbinB6bDG/eqBSwVHFfveBDA9qYpotqmGp3YfKVvxmGlZuYMhTZa8AUWH1phN6vgZJQJgc1bV5tGIw7ceaWYeb9MdT8zUN+74tXvjvjBcCqdvzFWG8inZDlP+xY8jy888GYI3PvhgMITFjh08nvVj+90Di+sxLw7EuuTHXhQ/4Csr7mhEGXmDeSqfDPKPcZYgWHIJ8szrMCnVVT4+PuNQ5PhZppKQPia70xlkhHEc3iIkHziR5rdNoCMi9SjoE4uqW5UJNN7iB5QvdhJTukJQcAOSOOfo+Uc5e
mDlHQGCOAJmlYyxFs6yKIzp4Iw1qRabxwP+0os/P0MliyVj5XYkGTj1LXldYPDLXV5uBzYEdSprY7LF0iHRhp+OtrjjOET5x4lxQc4KBMpdyQTTpbVn2ynqf0Ew4+eEZBk3zT2C5VyPKdrnVbA5n3mpLfGuJl/8Do686h8ZQt/tssMhpcRn1TnOmPJ+qM8UxxtfqJR/LMTTBoOzf+Z2J3DdyDVxFv75xxcE7gb3fUJ5bVUkguEe+vp/VzgipHEtE7HdYj8DTAmC0AF1CH4yoSY3eiogZg3rOvLQFY3Gb6Oe/hlZg0ibqzpkAg9CjHGu6GsaUfw4VOf44UKqsSc0Bq5vigycgs0Hhq2FpoF+qzz7qYNIyFccyR7ihGPEbcq3uxvvwPeUQSbHp+cdk9CsWIfDt1UDWqyPG0yp/2rOXA2NEGVe3RYroSXS4t5YD1i/OOh1bRelmmhLeBcEZihATzA7ZaSPaaRSxPLe6NVHJMtJJnAjwO8lgcLcqLYW6FshYjSYrA9Kxw6UlnrZiH0SWoo2cNxg41x9xdWOuw1d3hiY1orWTyiVbPfAV0Q58u6dGYB3xuntZR+mrT1UOdDW78m+nnDxcWe2Z/A1Jz01zA4oOjyeMtUALudwUycYJ3Q2AFbe4NngT0dC0y6cnhodG3Va3yc4VK/tEaiQUEMnPekh2zfOXUGh+PrCbGj2k5sR/TXsxskkf1YVyLVwwyakc6VqYdNzQJVGJEetvEHmKONw/phpP8pShJ67ibW59xypi3fMi5ElFWb2ESa1hPpb8TYke7/kG+1e1kIE1Mda+kZYRKa4zlZeTC9QG8XpDIknFQaQSBnTfeA1120echTZUjyuWFMJ4Qv+M6TTVMhEif74NnUu9MC0toKg+7GRXCUxRdvG8
A2ynhPRl283nlhjXgCMxgFO5sfIY0WR2JgBBrhSJO1OOOVoGr0jBW+AoEXqAaBOUwRrtrjg1mkVc6g9rQHvWFToxxsZImSFwG6Mliy1XnzlAmnya0wvCQBFYTA3DRSgm45On+yM7uqVHA9uSxkQyzlVR/xx/Fei7nf9oExwZx5/tZeYcaJFTGV2e6iRp1X6DFmrpBgGcF151ImA2XjUB+9TDBuz5OuNeoD+slh+OOUAsomgcyw9pCiUfgOdEw88J5DmelRd0V3fr203qgZP0dj6e6x91onvMPe4xyN48+Rx/RD8VLudOT9ODq+ufJ/lzttmSpe/31RLaRIR7UD0Gh6smBFi9RFG8+jVH046aORgp1r5hxotp/yX0OP2lQqnyL6VDut8TvtjjOPoxrah4Zf602J3ZDSGVzKEEB1ka/xGVovTsgRocM87qvSh4m79YBJfXXKs4uC684iUmUrB/ILWlSrWob71/qDKNXBcvnf6nP3jrY3e865l3v+wSd1nRmE4XwdIelLFtMHKovSjdtql/1NF8UexhPaRQnD1lsMfE0tt85o3F7cF9xxcRPcfpvjs0sQgAYN8dTTR06gBA9/skR8i0wWF1wzI4ZW5avLCjOEuxG8J5I73UH9++vHjhAhVH+c2f13AUnlAt5b8ZqsmwOXgbrb49luWqRFd76kyHOPtfjr5hg3dajfnApCVh5wv9KRCp3R3Wp4ya1DrNVCZ1r9Rnfi5wP7MYBK7I7nYm7SanEDF26uKUUz1uprK9ANoe5r+RWGF46nbrwnxPzXZf2Xa7CdiD6tY76boOvbpWe8F9KTCqJDhI4NNXJiAaiNWb9ZpYRA35l0KboFdfbGN5lVZFgI/kfcFRhWS3a1ab73Q8ZBk98Vp14svfWUWJ+hoQ
N4Y27tnBYM++Cm4cdYcw0HRVdnsqBkcwWASO6iy0CDjX5tVldLG5bv1tYm+u5C5Es4OhZrvqFHJdXS8ypg/BUqVxQczqD9hQZ3SS6uspgDviC9F29F8EJ+y68H5/Olrcn9+daEUAn2COLTbnn3EMtltNHdEkbRuX+mEIJ8dqT0zO8XFgpmioPRQSiqeyrkBRNhK1s9yC1XuaNN3mbO84h9eNnEKuWclw5EENwJRvKgGIJvtPKsco3FXmjt/K/OFNmtVEIn06BPlLEDp+lECJcmIm4CIDsioBdzuy5iLN1yzo9sNWV93s9+3WoOhqXV89d+SIP691v+SCeZwEsrz8MymmjPkBGfveSpBS/uaEnfmUSM9ER3imCBc6sVZMN48drq6J11e8b20RaeoeEOrrQjKDNWVnb+3psgQhPL0RggWtl3e0gons9aIUokyK3jVSTY61H+qO4CXNl7t0LOUabwLKC3/KZ1PV0ymfTK+FiDbhXbbYRKTaSFP22XRKF5fu69WceyQ8vGhB2uQeFQyXWTmqkZkpPkSATZTBocEUrSO0quNh1GLLX7p2VmsLMXmYmnShLAfXbgYdc0bqLQDjUfp9t9bF2BwAygf0GDZefprCTizbnz68x2qCyIHiktuyu+MPGp6wZM9w7zawQtmjRZNZ0FhPiYOojHs6A1TuyXb4rTTLfmvYJxE6OIalY7a17igmh72wirQJZTC8J6FRwLBsZBy/OE8RK67gtGw/CfCS07JG872Fv1AtP9eYZ/gp2dEFafzCIQD25w7tn97imPSwyRoKCEaC3gujUDbuUzfYBK9YYTgw9COGQzdTWT6hFOIU3NNLZ4XX6p/XtB3tXVR667yJs7xr6bb0irO816iqHDq/3cfMb/esV/snC2OjRD5L
aCvbyx+LLMSAY309rDV+eGYJgbAxf4lWP99KWJnMkik6jJ/x+vmfUNO8Gv9caUWxr8E/V20zWQ3FAQVUcBcVc6bwxq4NUFynSw+d7Gknbw7WQu0n/4hMgH3mul4H4nzRWy6hZDhTa0CL8KtmUFiggk75OFC6RYxmpWpnImmN38EbqwiUM7epDN4jX8ftq69U3YGyK50Jr4ev/BHvyoLxpXC/BWqscj0RgnKrj0SGhbi1pRZWQDUB+/0ZjrSx5pMGdtI8a/+cGkJMmn+GvsUL6/pUnmgXRB/j4+fk3oGixc+Y6cRtBUqvL3OrOSAL6U+BQg5MC1mvjqThBtJlpA9VSr/KQFNyow3qrR2rxF6ZK1fxXnrnTXCsbhSNwRVAhy8N6Hyl+56AryVQf2ugaffTvUuNk6EMCF0sm1Ux7Sg4OdcDjShs8H5CdgzEL0IUgMvp1y6qCTBGsQTb3oWF6sbXP/fnoUEP/4ccKsl7t87OnsLZZQMfT1tYYPKIPzcv/9ZqorqAIuIAiL0ERLnSvOv15X/LzhRci1PXhRvPCi7DrtOsJtixj+us53QiId9/R9hUzzZQr/9YZ4eMNf83J1b3PPo+RFGrd9wawUMSaKLSPctB/1A+XbadRxUg6iq/vmgt9I4r2tVEvxxHHmFHh6zYJ9fIseMPlScu3VeOVL1+1b6elCwoDKobEWEOWvSUBGCTmFeqo06Wo8TjI65D2Vn0iw5JDqu2jFj1+TUYpBHU4rywe6g3UbSq3pzIkFS+nMA7n1BMvLRsDSZOuzi+OGHa31ecuH+6WFw5eTT1aqJPeG4xXrTzp9yc1hl9wn0lsxMm8rcmpTnzxl3Fh83BdsDTsHt5xXHn+NMcxB4VjD1Ik5THLvZOsLvxcAGKvVFIg+VlhP1u
RcvLmj1xFKD9Tt8RKLZmjBLfCAPbcN53LHrfRPuaNFiR7iUGa/6WxAnmkpGVKzWct3VzsOxrrOUq+fMUQpcijQLjHI23mUMo7EsHc/knejDpWFE/3UBoBzbUnS1vfbVWgGagFvB5BgNwgy/72YowrOi9pqVuJa86qsYNeNWr3wyqD28WqwQkUYlaUWPFKt7F+YuzwoknEUgmpeT3GTMzN3HuynyqfvUunbuZybegoEixOAYc6bzHGRVcIAGcn91MYwgiZzPGb9WB/k4F9qghmmISvAztPbhYNC5dMEU8Kkm4X4T7ZDcu45qLF/S3hB0ERexQZ1U4T/JpXpYoVyBUDJF6LLAi2ybhjo1Hi3CRzNRx3+yqqDQmIKuy1K6pfneyervKU1TnTHaCVHlv9UVvfmbBKSn5blcITjrtky2L1TLGn6kZBGRY1lbgQv5XoJS8O6LBpGbRIJobmikeqSaoIZknfeqW8uBtK+y7EiryHo0RMhSarowgqh8iPQsabCF/9mBWSTdeOJzt1NC9LK6YVauu0to9TmAbgirVcjRvnsalzR78pLUn4ixjFKrDYvJ7ZreEsIvUE/GEU4U2ifokctIfyEm/lpO+JdC29dTixzg111Pf5v8Y547ruff/OOdOaEFTQCC6stbF0qN2p55UmuVFdKjX0GCwmRe+tmS3W8mwe9WuoQ/UJlaoDCp7igbcGAiWuRELs1PNL4VJU5sgLkRURfmdiQZ2ckNasDTQl1MWgRsuEGPREmo6Llridvm0byJ6SCEgYk4shpcNpLpvZ+VjbcDaXNiEoIoxFgN2AZdrqIdVd59vIsYojr/uMyoHatUI5cFDxq1BrZrwU06S1YibI3IwI47C2Z7yWuFX8i/zV7bqak2W8tYFlzHmSj0yGNIj
kQQI9dbpkfY9sgoEP8Zc4ql7RLWVU73BqV59quem0qiamNIO/smJAFmRWajuBU3DjNDO/OusglWJUZP/S1pnFSiwJ5yeWJSjZDt17vO3NYOGKrJGvGH1RKz4BNNh44tljY0SuPzP3k4X5EnI/Z4yRfea6tRr8OWiLtOrZdBXZyuwZoE5xs4wZ2n+dKrDjCBEs1rSSHBBp0iTUbe7Q2u9fP5c0G5l1WsDRnTj2W4vajfrzYF5p1SOpZW6I/AU5jg0atwdgsZWqsP27Tr+C4mBQJOM8iyMfurtCWWKa5UzS3TeMv1/aIIzu2hduGV6zcs0dIz9bknDtFvR2kY2uDTvH63/4nLaMTHoRPAW9SVroYYFB8u2KG+hpeDai1HnQSD9RVBd9NRD0I6c7pKqJgMCJNE6FssO23h5J3YEMSTXHqKe14Y42hBmCYbQpTrM7Yhcw0S56WVWzEFdUK26m540Wu6odk/Vv8niqH/FfL2SvaM1rzB+mAKwPGVK0Muj7SyUZV7sjo0aJ5NzxfpBQxILZXFsAUhMSTWhKgohNLBZa+YhgkKR3DAgHkJSeANU442dopB2yewfFg2ERgfoLbeLwRSzBCoxi3ZDRHc7vt2aTmVWlGuo8hVZycRO6h5oFYDgoBG1B0oSyvBobgDR+jF7TanSOpg/t7bYGV3lJyBcGMl6dxN1Vy25jPLhU1LWie1DR0RnBvrCDp7NetNa+qDuU0u2Slyv6pOkR40BgQcDw116cPPsUZV1F6gKTyUlhxWE1oyki622iEG6CmY4nap6syG5hrFxqspJa9+U1AUN6nzx1zuXeGEwEab88gWvVfcwsks/4SFLJVRH/hWOiEG2g5ex0yDwX6qwf/l0OT9B4F+mynagSjb/LFtM82oqIXBa4M+1
+mdv9gpF1x8mzG+Y3rE68rw3r+sdIWvFrdcwzI0Kw0RexxOvVWK0gnw2QfUcNq4InGzMUM02OWJe7s5Y8MvFaCaqEVgZ8DSgTzzSM0a7u1hh27vZ/Qr0HShcYyON0EdpJkT7j0Y1yFt/OHFbLckbcLgdWOTb1+KZ+c3RaouGxwq8qp3W/LjeJRSsV5gQ1O/l9BwiRfz8DQmcC7Ivr9JBWa+x3Gyr6R6iEzo/OADG5vgaJ1JjKFglSobnYBwQtKqYHB6UGWyo40Wd1Zq247CHKI9g/rdJ3JcRJg3eWOhFl5SVCoXez/e+o8lTGxjxtt7JsPksHJ0onKfF0pVkNAYKBD8ge6tNG4toM0Rkpj36Pqa9/GupQS+x0u5KrM7Mj8bfWJ7TDxm8OrofuKDhNWg/sShDo+oNzi+w+gAsarhg1tV1B/prLXuivQIvNDnjFHVvkNVRjVvSi740CmJTn69uNaxqWyZkdwWc+b7A0jvEvoiO0Rjxw51+XeeexRpFpAwLhoiOK7zPai1F2KvSef2C7eK7aTdTg+YZWBLgiVXtW+7znXR1DSsD/EBfcJTO4scdRdVWh6QAKiS/KQKeB67kuieHO36rBn78yAqdHxO0uuD/ekKUvzFQpzWNXY2wAX4tY7PL+ilChx8eYuSWr4+FAKBf7KDxjzLez6WipuhjIcs8L2Wb5SMWyN1Q1BW/h3QBowNvgGkAOCEY+zvJIujP0m4GWq4JtZEheFWnFXoGL2GFsJ12epCByqTFdVPMz+ABx8Nht8CSxCr0ZVYUQVfF7XwXrvci6soJWfaLTpa7ibsWIHQPXrvn7hiEKOvEHy//mIg9F4hUu47zZNB3BrQr1JGzCXjMU02CtsEpPKUJbZusLEx1u16I0gVXMEiOx+ez6oGe
dZIhdz0/Ud3/Jl4g1inIHarbP6yzolqvOz7qQFa35S4WnKMBP6NswUeONObrLFBovI83RRxQhwodx2FcPXaXe3EMcSewJ1Td2Y4ym+t3zQPL/pIDe4Gx803VZR0nO6rSPqutzT1ynsuRXd1q9PpaBwoQuRjfrYg85gNxVqkJUdfygJ/jiTdZttNq43sZnABBgppBjiwQbrVTNR0ncLM0qI58PMj/EFHYJWZxaAlhQtwB2P9rYzDf6HIcfBRoCKaXfVQAIgAw12S6kPp8XpsiMreqe1yfIb3yZE1kjnvm5ELKhz83EgTEsW7wTnBYzhNFnbJaB5VYaAiSfT50vPzt6TC/qQmBe9ta6a7b1lb//mWlva8+/HdB/gF/tTmf3IVaGWijhiJO1x1RdxaATNdbOQHW3hDrDujQBYzHgigDGVkTLdkM6ShmKKQzBvIkfeBwwtlqAEeu4Dng4cNiZvqXoYDUXCP5SKDVPkQn9LZpraVwxqVcrsJoXHd4/hx/lUKTeWgBKKDT6ILimr1dO7dNPt7BlHcTMsiOt9wYc2YhVvJfaXa2ya8UErAYTia1vcGr3vqgTgkR8C4LkGkN/2jJ5g5AaouyjC82R4FylZE8UJHvDClNPx8C8qvCtXDEFlXQP6ipsUH+pJUCd0tIVuoqRcPJXOZF04HeQq7dFHiD64glkTkzaQUeQuXP8edI4gCUKgcNWFyF8+U1uE/vbI93hBiTznk5aIqiV/CbiQ4RI1kv0kchHAiYy4QNX/5aMXdjh0OkgHIW1tDL5crjaeQQJ9NfiNxJTqk71QEJOYjFlJ0B8PgnXhtocr1sPEQTy/5oOSDVg2923roHfdW7bnL5ZMCXO6Z/L/9P3xUP2MgUkRBWtCZBhtW77wqBimL8ovo9/VLd
KX9ZxHmmUFaN1yxU+3Z2NXH5IT2JJCwriqQq2+GLbKqCIX6uJFsScQVz7lNYf4r0U2aJ+/WOKr3y8SjbYPtEVLr0Sq3zxhQdlGeD8Cgp5Hd0s+83h/hJm1CaUDd32MVhsMyyZUD86g3GvBAgQX+nYl4aVXwhMYXV7/2JX8UMoSLv/lBvPATAqUEbFVkqCXvqlNlDi73xAfAwK8bzaXjvgwLPWeiNIGwO4j+QAPQgBxtacTquTjdGjoSfqkYv0YwSlmpozMgVp88uKBduffdEWQ8Ssv9XYHpMqhxp7E+OQYPoV00zGJv8upkEmnLRnIVGq18/vWjm2+Vy5vygEJR6H/rlKJK3j4OrncObaDTeygclpBHvzBSd6idmAeQgrLIFRsXqJzUS22K7cxZKZdrLvBLuruLxsaOP0xQvxoaKkI6xNmk+dCRnWdKSD+/Eq5UomrdLZqRJ0pIixYfzZ+cXOtAfU1USEhkX+ec8aSlXYVoF24j3OGWW7ESEhOqkTcl2JW9x3qz8cwo7XDoqRf8cp/RBRQtsPDjIx5et4QZwoEkUhZsHw/fOxG6SW8rtV9PgGFUWA9wHib69NivzoEul/TNsJM9fmO/4hAtVJOJvZTLKGCEQpXjuUkwGvu2S3Zc/xIXs5VlfZ1yWbwTdKGZVYiyAjBrLygBGAgy/ZUNWSctGGiskkeU5Enoi8bPqb9ZhtcoSCAvksIVZ9R//7kmr5N9C1wZUmIleW1Sp/7fXqe58k1bcmZKX/Prn3/gHCTp2pPpVf15O+f5+OeNbpVz+wJvCjDBDBiB0ypNpHRXgEJeEaBqVtrdmCZAcLVo2p4fWQa41+DjRG4gVN+H4KDjFv/AhQHKLPqe5dCAIWo7sn99ODsoGzHqevLEK5eTPPoKTN9Yn
y1QoRuZl3co0AUVpYlgXyABZ2ckMy62yf1kOULmucJ1FExt1/7eqDy7N40YhTBaWOFXLEzCWJhwMOdv72nOlBbm2QBZ1g0lTRazQhiw/AE8ZK86OKAQjo7LZVBdMkk0S/6CkNUixzl/CjQRY4252w6iDQdwp0ri9FtMExmQFWBV8ZnS59VYRHeGrZyzrGPHfhtozLC1YpfHQVVqshbHBD0WlCLTZQYXGTG/WrlEN+AaB3gaA5+kUr5G5GjhbS7CPKIwkATwgMazOuC7Cp34brEqZZmaM1U7K46aCKy/SQn/HMcg6ytBnr4tekv4EMqxF3x4vGyVXWx8crLJoL9KgHEglIX/y4ZcQoTpWv0gnkpm7JNfL4t7WVY0hp19QB6NF8Wf4TjSpGEPE5zjnNcWt98oVjMuXx1fj1/SryX6ZHBJNs8jlh+Vid1dOObQok6qjfmN0b0dZ/GSug6AWiW2MMnWK4+lTi+RY2u+9QPqt0+9NVCVuzxUOZpfjd2rMVD62MaE+Kq8GWwL0rcdrbUUUZChbpHFhbYYW/vDw+FwVvDqT3uwgKXJEVg3esTwJSs4LpDPkDXBkb5+h9hakDv7b0e1NoseLSe6MJ+g5RQuY+kEn8QG9E3khJ+Dtvv69FX8LYFaegc9OWYiLEbtbG4YGTpX7juC+uAA34Tmt6zUT7ETeAiMq47wa2K3VROtXt/p9+fd2+Xci/1S6ojlDF6Btt7L0AT/eTqDTCM4dwbmcTj5i9m0gJUf1sRADK547gueO/LDn8oEyYujBsuUeId1bnAQrqlWcCM9jqziB+X9DMg6rqZOfylnhiiRVoU1Zm2y944vjijH4RZVjDuxB4Xw5MuNieLF0VDxw3hHrMH6odzJngHwqTy66h/bDujOf3KmVZxdo
mVVjs8OEsuOMqLS4jNvrwrxcgz9FWQBSWRRrNN5xMurKL0eLl8vU/tgbsJJb7cAC7fEgt7yKtRMTexwmf0uUKMD0emvkC6ubFi2+MGdmjj+eTMIlZq7mCtx+AVbnnKw6dHJGNa/ItFBHUrS2d3sncpKeiC36BPyS4p9IZyvyQiZcyCG5kMF0ERUhTsmLCYiYREmCMpsLmoXKTR400lordEklYWYWOSqdV42qSQK3Lg/rwimOv0j+Gdu5II/p7lzQcB2AWg1RLKGFHSrWEJyYDAI/mXOa6lknk6Dq0H47hVAI4jSyIYdoTMv6J3U8tXelK1X+1vJU3nCbu7cv95XB2+5wjoj6ypNlE58ZnDIy7AvOsANzAl6pctHjBAWoBFlsIli3dbMyK1YRKFFLR7CWxtpRq6pge91tVcTZAGYlne3yf5vtFIqrqpA+ICyiIn82NS9tnWzHMDVbgQvRig68IWgGWtMFzoc06wrXwS46QyRv3RlX8mibNB7DaDpYT29MCL2L3Fb5ZcvN2oA6pvIMeYDsxKtmu5jBbdlwYee1slsD8q1U7VlE+rBIqRajCy/mWDStCiR0CDCvVqJhOJ8DmMYtaR9w89WM8ylbpIdiKlFFaupx/ETMckxQbKJkBrFLIlstuuJ3VqkrPf8H6KOFOxGsGmAFgx8nIsD4MCqCMB/vUR+34Mf7iRd+UiuL3dHMRFLEs2XYRRxPsxWRnhgpCNiUYKLCq5jwiSLuZi+CXhHsrZ76kChOnoPUeDUdQeEqqnvV2kGazrwfLlWRuY98JGiAm4YG5H6suMR6qjtqjN+MKsrHfTv1pCKa294ZAuGKgJzVCNiCZhzNV6RKgM8MeYjZiZ4LGyn2A3z4+ZubLDOmUP3pdn512VTTfxdQdmMRWZcg
4poaSqKOKdaXcz6vvCFjGs38HyIx/nUOallZvZX8cqrawe/0sxb641Ev/3CanQcHrS+zEk4BVnYMh1iJJkBCpeWrtyk7aKA8lUWQvyfIsgfU189G/xOCY9V/vinL32j5Lf8PmXaqVLOcXPL7J8B2R5/7M74LII4bewinZ1izDmqyaD5ULVHbxVD2BiTSbFNoZ/6WphWVHg4y3h72j6UiBAwwVL7sEJfx1PxG0GHd3XSZNfmnmjpp4uohkXb5R8U4Gc2UwOLNEZ39KiA2y1dN8Q6MV7oILJ3L0UbfJ1rrK+SW98TwFH8xUUdgXdn8CbqnZ+TE8y+allYdukU2uZvTm6a9S+aptP7j69GjqxXz7Rvrwn/3f8iruZGu549FY8HY2Fi6aqzZShrZWHss7oyEY6P5WKa5gW2ZvREooqr77zAiUW8dHGNedfgOomIm8PlB/Zzj8wP6OZXP7bEM12lacP6J5tE3tRviHKRbMAZ92D4jufNB+wyKoAfsc9rOj2nbrXdENSHW6DG/3mm/gvhg5JhfD99ZX1s9qp+NVM8TGwJnPKZHWQS880NfobofOly7fczNv2aPrjaxXoVY6N+uu+P9P7w7cI2d3jrmfm8bvCgbmPLogTvqZrd/+E17/tDp3x+8ZfXtO7XYfDs95llvGOq2xjG/3jH0a5JVD9ypqS/Vg/bBzoeH6DXzdNe3WWJ95V0+Meh8kqSu/PVdQ8MaZivuWLqXWX4jsW54JKm1fkiHamFqIyvJfnJ4hemaYcTyI5Ba69xZ2y0yFVFEGIEuFJ+LLMZfteeMVPB0H1GNqJ/fn9SUeCKjGX+Ksrf6QUw2EK3q5rkajWUwV4ZV+5UAmF9TPdbsH1L3BGumFwE1uyLJn29oQB4JKQ4dSWd76AqgBPVZ
vsW+2kp5UgRzfWsisOpiD76/2Se93Shqxn6dWdLkmlRv0gPfVHcZeL03sIKmOxLsva7wr6uOeL9cHfjtAMAUxV0Fu7ogUQHdL5yModEBR/SocO+MquUjvnP3Nli3ovr4cz5znB/4nq/89PBFIhUQJPXKOiI3lIMU/8ksU61CZFazkLnKcFBbpmibnIrMcuzEhw8ENSGbfD3wdqbfKotGNurAslBIPhUxvBoa834I+bqkrk/WpfJ78DsfRqEhbnosY+iD1NyrLtje0dlUA6GD7OMNjV4dDghAkN2WFua7gNiUL8/6+PY4MSLUw26VqfEUOVDFRhcTE1X6mKQX0QElK/NOHJJN7B5fDayzvR+4PJCXkeB1sl/dJlt9vk7seCARG5uDC7RUDk3UBrwhmxQJ9V5DyTygZIAPwOuMAO+L9H4/T10XfvrIdETf7bWRUwVJNYySBYQTQc1IqZG+LtGfGivON7rNtPrko6B5/ajVRkGygCXfgdKPasGNcTbsLtdKaAaAsIk5U6tSizu0elYRHMrf5xMtiI6QDf7pcDUSmAG4eLOMPSb+m5n8lp9OJztvh2OkzCYTCK5Rr0eilxnIQnrk3b7WLV+rOobe1EfZ2wD99hbRSQ9rYJOxpqd8kztcdgelaZuDx/waJabjBbVd/sgwTbENGqwtkGY9y5pvDdH0WTCMzw9wxiS9ljoyPkcmJBV1hBwKshwSvWik3Bu8lMRIOsXvDRSjEVa3TWxDDdZt850Y1NWuESR9Barl/QFZ4eV57w+UhTruW3FBjwTuG7yL3aQSu2sKrkexdZB6h6flz8arV45uzL4b0MNee1Z4AUv8gFQsMIBRfqU67VZVz3/Row6FL6J+9lKOGHqf8cL8XaDcQH+BW8FlKjcKqwqZVk99
2COOhbfgGflp6r5I8zt8qGUNRV9DejLLXdbX/QzjyOwwZ+tkP39A+kBWMGyolKRyiI4qFAj9GWWn1DuH7wqVetXx1a0f9VgK25V0nWYYyTz5poXnn45E6EZaTQViy2ckDdSQUccbOksTAP4QaXnQvIEagpb37d9JRMury/dGUP2J5AsXdMl4m4ChOyQrY9GSq3Ilg4t67rI2WO0JMYpMOY3wq67dSCQst5J7m8SEsG6A9LziZXJLCYHfOyBYWN74DgKlYTBk7wZ9slYrc8UFibjUmLLIsA8C03zYWzhHvhBUrSil8Wv6rDvQQHVaEZ267Rz2dq7kpcSkH2n6vhcEQRQmnLntOYc8c48ge/A9flYfWfb5PMUvDrXDHY/q+wChjs5ELoRGg9fOKd8KkDXR9q4G99tzludNo4+0UVG1dF1dkEINyMRy9WG+bs1/XpNlt2auQppx+C6QvwHvNn0mRu/aMpz2bynCPV1Xjl6BQ5uC2/3LuQ521YwsVxfh9Ph+srHCem+MDuRPflcAjvRNqglcTeTF+Ks2B9eKcXG/YUWUXMJwa/nGslG9oH9IzMvYzEvGRGOFErP+WYNCsg44xEqWyOpnuZZlbOvsIHejlnnwlbe5ujnU0iK/57ti7Eairuuvjr++nwwo+UMo25Bd5cdL1cMuyQFVYAfLBJU3SxiB1Z1vDgg/uUoT40MULGFdNzmbXEbUFYqoq/s048p2mRzMTpJ1mn/eV8++Z8U+vB3dQ/nDcvZvhXVdIqukkEMiXlFNYe9YRASLREaEwuPGwByF+Z83bLXl+dasRFIWNLm//YwVUjrdZ37kVHAlIRqn+5sv5NWf8FgOrebGrDLwsR/6nCjoHwN4vzHbxU3wLkrCY93vVXduls49W5ddjmIDtmJF
QkSaxS97/Qv9TUXSr+dpxIQA1FFcAjPeXOVfj/zd5TdQYcp092ZyoZZEVaUsX2DlKCBgRLfIrIarg83lCka3cEYoLVEgNqU0ZJbBY2PwgLN18uunvuMR/o4XUBHj5Y8byz3Eegzf3NlcfEpwHSvAJsr+Mw7i/U0Tx23yn4j4edYnYJfwxWfl7wv9z/oaroEzT07Y2GOC+vpep2Bt9Gs2a430Tcr4MEKx5MJH72qKgDJzozkn//ZaRWemSItOnyUG54u0T4oFf4M3LtOoUDzi8V16s1Tg/Pz8QtlQqYffvuArRI/466o9X4odcd05/p2Aj6ayl7VEowaD0HXzhb+ACmbVcybWjDRgBPkmrYMliPqnrjlUJvvK8D5K7kvLRpdY58p5fhpdOW2Up4X7yoinhZeWzS6x4HZaVDRxGhyQ0qRD043F6e8fOXJkzU1ltK+MeU10aTki1/xsfU1cjOCaDsB9reFL4n28IL60BPP+lS6feVpa3kUtZWnSIjJX5PrFIoYXtbvoyGBQXSDfjfIqn/CLTNQmp4ZeMaD7KpLLqGzKh31lcJ9m0hHiradeNXRq6E4NV556lZ76s0OnRpfaqdHKU39WT71y6NTYnYpXrU+kLoM2G4szuZVIUjKumsiosot3yMqMVLrRQmyw/PcTxc+Ty+0KmQEZKtEkmiCKJ0uHt8wZfChjSGSt+ifVJA2mn/VBjU6/+zNen5mnsDKMG1GLjBCu5NNejkibSOM40p0odWW4/cIWu79ZGYoZcT0FdGfZr/mhv+jv94e4owuSaO0fqlxfeKehaP1WrVP/hUd+oeOtHqpbX9S//PRVBLA9l2TyAoMTFqf3vRSte+h/KSFPoJxoMMRA4xyRxjk7F+g4+XmrZ/97hdEffqDwH/rAJYXv
WrR46QIf475Hl2bZGk8Z5bH+lMTYN/ptECbn2aVcnJYF2othlYaONZz0+KBASJj+9k5SnCh2RjlIsZNFqknJFh7TTBRBcDLVQZZDtq1mijJK7vFHzYw4JF2vB6FE53+UZFNKwEU4k59/xVeuI8vAnLpGVlj+EIq1ErGl4KVACc2DavmwN6/WU3XkgwGLUbDf5L3/VgYaBRT2Ty8hR1i2PpnVjz0Crxogv0Sm43v1cR5ToBP+u7RbeHuI3532Lu+WdPM88Qjk9/LD0YsC5FTID/Na3pyNYlG2dwcoDAMLAug54+X38u/Hw4SRcNlkb4G6K+3hi7IUgvl2P/6wgtCwh8pn+nYcH+sMHQTkkYa/hwi7bWXcJXmso+ZsK9ZUbFV3q65jdW3rHZl7MmoGZltXAGtNSP++a5gu3a9ufNSfV1yPslRuq9MW1QLzAeqMjALeV6hMUL33DsMLm1YnKsluq8HA5Bc40LQ8ylrZG7OqaWRICljW/Bm6fezkzJGbL9uK2IJefW/CSZoWYVcLGjwr5x4H9rVNg8IG1AafkI0xAMAAOA4vB+ux/wo6PlI786dk3WUv0JoPxFgyywRu6yB/Jsh+DjjBBqtnkJY9FDs9/89AJncjHvi3tLFHffeP+h6sfBdZLdna2sjyWA7y5ndi469WwUXepHNMJOA7/ZrQVKf9qnlDGYOEdUnJ28l0l4temlUBaeb96nsgd+DoWW58/mGlePcNJAb+YyWURPk2LXeH9t0YceSRNvDnzdXGri2y+g2h0n2u0pu7GcEC5q+xFBzXxsA9YRXqXZHMU83AUOsfkiIptwnUJnXkMlqlBM9w1OG2ZKhwTB0faCrevw2NI1OEejvb5fuLDr1OZ+SllSndLx819+TOXgM4UVuTqOd6bxG/
M/8ZecIjf+ZXD9wO2y7MPaBCA8dZd6Ety7rWJ2IkX9WAS/4Gy5NKsyz2cjGr/z8KpyoUhfuvor76hAdSO++sDi6o7v8rRRJXq6sReN5mkb8UzHbhcJtTsEV1/8ci/McsNpwzt3fBiQDoUHfeFvVdAMfT6EpGKqDqC948iSS/6M1Vqy/sZp/2A2xieJlfL/0PyN6DbeGB/3rq2fN/hhQ6+Hrn8vJvHPbku2vpcuG/0z4/e/4BBtzqr+4cyFv/QP7NsD5w4J3vULtb7/rs3W95hg+x85AzPHTu8KnyvxSaS/374Xt5wW8cdYVItd+AeP6AyO1u9vYwDPBu0uMfKGO9ETfVm6ZvwPNvfvqb51/GIO3WiQ1bL/tB7yvnSy+8Y2vjZ8fPPOV3b4BVKrcTjezlokW+40BvMFCq4/D/95bRvWW49Rcux//+8fx7WVEpKnCwsP9vve7SKz/zsVd/6y/u3fq7d5114Nb94+cfuHer/4vf/OYTW38aH6fCl360fOUr8fGsTyY3f/uqt+Djrzyfj42NPXz+gSIqBvf6xK98cO+1/+MHL75361fue/aM0QdX4dSr89ev/t4pG/Hx+JuefP6xz7wMH99086u+8s+n3IiPz1d/3P2zd/yBfDxwr/Q2/jtQhjJyJNutyJewd+594FIlgM2/F/4sGbADyKI78A78+xuiqGKpRIturD8o0wBpzR9Qj9ZNH6RvwB98laF4xzvQJf69g+kiT48OQKpnN/tHF/T4wHRx630VBolpOD945F1HUPSTWRrL39QysPUoiKj5cFNp/fH74SMNFcveO2qu//xB5I/6p6Go0mnEnfvzvGio6tCRFWmBPmoOXVeF8+o03EYTFQVoZkhaof53nz4ZiPIIWb9W1iiolOlyGxJ36THH
ZfCJqC+eLj6tMgd180LcrFq+8eZUmfWjuSJaqJZvuPHm18zrn22sxxppJmjEykn4Q2UVTwp3qtcdCvax7QrqckvqqNfmqQLGUi3YuWTAGdq+GrpCN3ur7ycI8wco+xWolS9W2cUW3oG61yDQRh2IhoFfDph+shzs7pZR/uVotSW6Og0xUd5YrfvtEmh4olabli99rb4TbtPCTZG1FCRDcD6ydoW0P3+sWXoQ7/Da4nNVLGjLUTOZm4V0f1gHdOthA/jUtyJCCJNEs0oHZwMWaojDWzFgGlki5Jp1ArxZDtuC5ivIAKXX4DV1CLkbhdf9iFFE6A3Fio4dN2uYljHgQ9DXSouplwxGjWmvQ3UT6J4BA1l+Uv6dECeDqM+3cN30Eu7Yzb7qWxkeTmS8TWDlSMJ5hnI0sDWDbieovO4KPrV+uzKYK4KjX82veyJyPSG3ua4M5+CFPaYbGDtkb5Rsr10xt/JUxK60NI4I5D76gsyBRVhqTWhCEWzN6SttY4d6ZDvj/nZe/tfN0p/VXAbdqguUm1XLpFr+6FACqCOuN6sG9BDvDDUJXtqJukTVebMdhZNFvaBehFoqToNeKMqcTQx84YX3U1p5TqTOvdnUYOs6vHSviLDXfW718b9UvOXwgfwDyb2DX7J3hywZU6UX0bv5NV8av1TlME2qnC+WXwRfKNx684PyYeQ/lR7Zq2mKF3Lg5F3mClaDhVKzkaYF0W8VtL4MHhz8vZC+1T58O1/z2Q9IxUznrJwk6h3Pq2/UJK1MYYUO4gaeRqSwBufmwXJBfiEMy1w1elG3DxC0HESYKMHissp5VJQjq0LMKJRJbA3Ci5ReqJAFRqccKPBYC9jnkRiOBmo+dpLeYuVJsCT/JTKylcgkMRbMa+bJvJL3HQjZ
X/GwEK4kOQFx6NCOyb0Drbjg7h3i3oQOZNlPWaaNoxQ3z4I8/++bman265D5JOZCafg9DxjB7Cw1Cn1aRsqzyAwwdBgdFTo5U02RjTRR6fRjrYGn7qU1EK2wBloqm/O/SLIRx4GibfoZMgJaz6huPl7Wjl76L1UahbO6ZPNByZpIWUpzlmYa1KqpfLVZP62iRkV/v16rAaT0DzytT/w0CxkMV/2RZj3S1JwM5UsTCblDR6dvoXO4Zo9489Wzj9khC4ayVKXWfkTkeRjMhDKamK27uuShllNmZ1wIdePgEldCW00zWuG3P4x9FDw4fnXrw0ik2Cw6/x/5WsF0QJm5pU4KUxPmeEQuA6XOAy8B8XcIQ9+PMGDoqvzCgaExfllCn/G2ycJ44bZ5wnBpHUZabDT/Jni0Y003Cap9u9V8VxbOX8K7Y27N6kgE8quRE9c0lj3z/25BHO9Mq+5lpAmTGTIsv+HXFbN9V5lkvMpmXeJxocm9QEmkcwonqU6W95nqV0fuAKPP85ZdJy9YcxXhab/k2J36wEV892m/F4tSkehkn9QBZVEel41EM7BOv0WkrXr2hfQ1JQpgQSCO4zV8VcIdSl1241rqBLxBSZ9thFcdbvTnmWOFdL9st0t6nn7Sz88ZJFF7LG+DJ6DYFHMUt8ifp1h0CrPoQ8gGXK8+krXmSJT9+KU1K7zVDLT1DrQKUj7BUdQnbT9JXhynGWC7LW9QjtPLH04s1ML6Ob+LUpWiHmheNLw6vnHy1Cl4rH5YA/VCo+6PXa1pLWLHPkYeEcvn5X9Hp4zP6iF07HZ7DUQuGRVBZbv8cKSc+khJjOhWCVH+hgw6XCmICjPgQnbPZSsQq5VtVAjqihivreJJfhoqQc2wd2Ih/IRl/2SlIDueej55
bmUMZ8BD3EC5YcPhAwqPyX8NdMior8XLVW9kMihYTL1tfTpvFSChdyO5y3rPd7m/EfmM8lf3uIu0XYwF8ToTY2ABI8XNDtUqmMabf6Gp5b08A9RSym41bgETmRqqJTXnAlmb0PyBAl5EQEgMCR1K+exlvqX3cf+IjaOwTh7Ov9gkB2zANLehNqjqQpaDkGRBtn30lUYhW3DlOvOaelXT6lzwOy1JTdXP4ftcIu9YGU0Hlx1FdMra3/eh+q5VECeZtpWKZUSzljmvDevKXhGeyMGmc6nokMHZqoiFYHDSWd1WmCkoVptK3Dp4Q5arSAyCg0j9ZBlacCpSrsG1XLZr+lXxyoLW1YR04H/IIoLKVJhDJriG7N+QsPJTD7VdWUn2ySZzpomP2Fqy22PYIxMEKqemrExagVAWoGDEjcE8xylQ/+qjEbR3lBsMnhm6ZegBb5cKcdhW6654MualciYQaJ9iXpLBO1VtSwt+azXiiFAvC0dIB8CXXr0uqAtc1pW4guyusC42FGmxIfr1/pJl6QZZ4FpZTBpjGcwo+1Wtlc0C0wSFA9pG8x9JD5PqFHXGYgWyKQH6GvCbzY0Enh9k1e8/hgwT0uyGjFagQeQJJh/jHahUwBoteX6J43bAKYjv+CyvQBuwCy6/KsCHVFfFRt6rbfcCDhz3Ml1E7hVqF+eX4M94GV9Y/1R9fqhNvH18Ib3hjE7kqPSADxOs//arCeD/cpfYlUkL6yJt1lcy932r70fTrBdYvXLrW6vKvFEz746rGeTibJ3TwugBLoI90VJl+zEC8kE+L38yRKN+LwgiXbggTU7WGkX6BIKFyKFPHBGNr/U2ZQ40jIOImrdSqP8Na0K0y4arHgQNHHuQvOFHEnQxVwKUEiTlym4/o3/P7fHK
LUyRhtqrFTI05+CZZtmU+VqkRXOGNSICAgCLZF24sWzlTzelI1uMUQUkIeeFCSpWyD/b8y83pT3MIS36+dcjy05wD/mR90Jz8lPxJwckPzHm0kb2h4ECEnIHMfRq8dBUkjLtioDuijahYKGKoJZBz1F4OSrFcknq3iQIBHp8Cz8rvoNKRmR5ImrIDuSjqvX9Ij2Yz+tHpJlG9a8yvsmhFT8NADEY+yKVE/Q5VhEy0dO0IJ8heuzseOVDinjoTvJtxW1iDW8ao1GSbVGTI5iRrWBB1WHLVwWHK99ybtQW5ooM1oMDVx0npOZQ5N+JEJtuM/uWj7wzUKSb15+rxucA2cwso1lWr8j/e2R+HiyCgyywkn+TKQOWjkH/fn5LVCiBe34qSPxY6Z65C64P+ISEwsrr90Ue4CFKu2as91H2iB8E+y0MeHOAokBm1KCTVPHeqNZIcyeZLKdb+2WEpkdvWjTfnePeKCKZgNOuPKNeLOYMA3jVBtFTp5cgM3hFNq1KzeC8Yx8S/JCH8P1RZiAertyZ7bAgQ51ESHvuX5vDGqFVVqa+yzYxY8WKvOanyibC7LivBsRb647gWNh/kmTUInsvY2Ea8lGLiVv40/5ivmO1SK4AgeJ0abp1y/SRxs04FkyH+6eDJbPTGpic+dbqKSWuUOmEy8hsSgr1rzY5hUNkKKbT3svIDAjlM325Mvfk56GgjkKViIsJtaora+VUp/AudRu96lTeuz7A9qJhIZUGTWfH9m6t4l5bJPk9hABht/Hyh3z7GjK27L7mW1db2qd8Po/oKTaPga0IR7STUjha9KG8xsMbZKRsp5zfYCD5tZVIj/wjonfC7WRiH8QZ4VyVUd5LF2evWJnawnrHe6wWLU2rMRYY5Qt7qlG3tQFyItuA
URK9akV7vLoKKchv0B6ltd+h+WEewbNK9Aj3BjHpori8SOaXiJY+K9wTuqrTk3DxX4StQ3mPqkw+XTy0aKaq+FWl2Gfhq/pzNACPUi7KcCfE6IXzc1aox+e+6e7jz9LVsKAMJP8Y1JoLWVahAKbYoS+QcaFmNKkSh4n5KWw81m/GeU39NkGYHvKv+8ZZB4VfNpT7wtVFrPU9EsXqJazMruXDeEO5L802EcioCYQNQC8jWMtCl3W52QTxSqMBnewraOt7zdWqNbFIt/0ox5/0yQ5JTgF3hRyEhyqm8cLCidXSdX0qhIqeKEqZjNtZlgSagHrh+3U+OrXDgpf2XKqTp8zcF5BpJCNYDLHhYMgWUAGuxga3y146kNFxtB9KEtfrS/B65mszB326Ly7SLL8hAucJzCfpNpyFtV/InyUwUymcTQW/GNNAasZQ/YOXdFQ5mfblDoqg5D3aFN4gCjzqzmF9ZyBfJozd+lJVIcCxRy7YfdPB4rFNKkK5EGpcI1MOd9tC41mHboytk3TfyJ5aWa+XfsrYOc41vos3sXpMoVZ6kV04uVDpuH0rIssIYL4EX2I8VPH3G47pSTdalGRhaZpF6av2ykP70H0YBpnblWfGCuAONCSowEzK5loo3XWR7DZ/Ssdb6VhTKJMhJNQ6yG701SAgrH39rMGxo/xbTdWMJimEWVNb62+iVWeFqVWXhTeIQDG7sBb1LCuQf6fZI1N5DkWfPVIgszFUxlJXDPVLwwVoGmahsItJLvY1r/q6p13W7bVUXUuVQYUOlD3Y/lLO33XhFeSbICGvkk2CJCT/XmTOE+R5Ni+mrpMOsKQxbxJg9lxRZJcYJ4vehZkCuF4NfcAdaGejOFEr//1QdcmU+qImgMAXqP5bKJm81aH8QEt2
jFCx9bljdyvEOmWORMwsA9fa32rxlvSqaCY9Uw/amtGWASUQkReXZeHCWOdmYsnvjiSLpmZNXvkTtc7IDcLbp1qjZwuZQLI3xqIXsFbYRvVqhuZgWu+05ARkdKHVy1ob/rC0yQS6DmHSRMcqm1OsQVxuIaQfjhUalMDijdTiRT9x38xfzQ28IM4fi8sujgO7JzDwI0EIN1YDN4j1Bg29waS7wSQTh1GUVZT4WImPaTjHjKSqfhIqA1mo4AsMUFitR7rM40kJd9Ja6mNJny8ONyL1mN+FF2xtX90l+KIKTfDy6AL1mzSn/cvhi0V7wU+G1IwkU9eUuoJZEgrCyUBA/EUHIzH5yjXT18w+UoSth4hjFnPRvLSbfxdrVB7nTQf7tCyVHH8J3emuof8WDTX035R3Sa496hxNihqclrkXGiAPL3HvNXQIm7RKuFhdFmghyhxJ51mXxXxO/jYmFdkJsBTkhAZ7V9snJ2TWSapkKIY5zr4Yyk7lpiRtOgzUlP4p9M+EZrqMY+w2MzlfVUZF7mg9MUi4g0V0cBHlxKfLVMldaLI1gC4VmwU7PSNHIDlvoNVf8Ll+MAPgZdScNTlqFEkNRkrwJy+jBSb04Zx14ZRYkw2wb2SXi8qQXTpXNufAZ9AtxQqdkTm9QAGEBV9qhtuErnwRKN9gXQ1pSxnx4WVTdAgWfI2obLmGYejrBlGXICW/tw3J7dvnuz/GA3zdRIbuqmRrx1yUuYvy+qLhh5P1ipQoEEippW6JXsrCEyrkY3Qy9YwinTPJtFGdhP8W+dnQPuvpPjtMYCuifxMyH78BmYEDLAnmVdGOjlYB35ERb/GYEaUjI8yzQQot3V22px3KMoEtC87D8V4oqnCDrBKVr54mX2OiPv154Cfm7rUeBcIN
FGCuSDStIovkVkTxqEZe3CVbUAN8Ry5qhiQ1Pv5ipUJDr8rj6cAMtXT6N3xRVeG+pkqrIrc0DuVOfn8Lg297YLPLMkKc1NwausY54BEsp/JR+RyUNkVWlFazbhed/N6WckjVLA6MDxH1qFaAXc99z7+YhaGT+mb529ES1wk0fcxgZQpT0ZS9UO6WgZxSx3yIdc0NCrvE11qDF2gSpRsRJO/N1LU4tWRPW/9Qr2dfO7efSKkfYFV4DP9SOU7V5/efzZ7v0BLGgFi0IIki55T+lyhIa5ES08wKXSAanKyao21ZG76Ka+4vvoaoNTlp6ARPSSdCLgF3UONbMvo76MlqzInmEopKGtkCKQIcaUJJRdauTIEIGwS1nJ7puVMDRdpTRbqphkqDSUXaNQ2d6uqBTg9OtyDfPFIXRpYvUhsyovsAoA2tRqVIrD65lMkamkryBU0ogolDMiCRbozYQDmaKkeoYZedy8HIdrkYD3Nw/nS13nxMpYXKfa+j4ZRMra029GPIExo7I5AnoLLSCnjjZhPdpwp10dF3zdSuSxhS4Fl0eQ+3nOnOtQjEitiuFCsQbwkkVTJ8UTuIK02mcT+uvAERRlDZvDkruMBObcB7ArOhiemhDCJa407nRxHo7AjI2F6n3xyOVa4d8A04BZGjSWNkxGUOgvYYSXu1pCHN1kDHF8kyjW6VVaLTdxeqiNZrc3t3QWeBJiimZnjoID8hIrDNRBH0dP7aCHryQDej1yzL/yAUdfUpD2U7cMiqgVb5LIQUI+7B3jJlU2UDYs0HdERL1eZ2X4WEsqjIBGyZu/kbSJS032Xjk5lQ3QMPZfU2v59/v1kmsvSbuspa8p9dH7OuEtlz7vHB0jMUiZfTXAFPbZ7OogGrsjtZK4tipUOJM91Y
1lOW/02iuHrpMRkK+j3FAsng2Cbd1BatzKZTHkXpm0y3tMexJxLrCXBclSPohI4akAkIIFOjXhh0wAh/KEdpXuLltSPYBXSeN2c7EaYVDF35BtdAA666EXmhTt0r94CUUntHxEU1Ojt48Cifmq14e1n7max9ogRSZDlxHk2AupDYMrIsgeMwVZ8w3Mxl4PZoVnQ4x0tVQVeCxf9dO3lJA6ES2atOqH1QPS2h3vOszJKs52nPXE+W1md1ZPLvIGNWq9OfJ1v36wKQ3gNcQme6sRFbldKdhlx3ZDqp5iXT7ILpsYvOIV0l9HKkFj7SPtFky1CDkT/h1U5TU7Q3eL4CNBirAbH2XqKs8vPBvBD2D4r81EKUJbEWmmEJrxlNeA3qlixTQghnpYV5fZxOaiYGX6ugn4kaRfTlsBFeleeAYzvI9jC5VaEohC/A5lL/8EXOPRwemj7i37RYRtS6Gy8FD/po7EZdBZY848WMG/9dEDRqry40KbKW5EzK4jY6KfopMgZZuHO70lE1tK54kp8vcw2pumI9/W1SYuOPu2WDziTUnmTXNfJDIWmcGSSVr9JjfTj9W0x+RaafMbdn98mUbRI4WKRahK2+tZrG2bS/WGbTwS3Tz8mrjd6U3+SXpP2FXokIqvK3rWxALA0oVEHIFD6D3R1wqFCZ1cLq4GOYbY/5VjnWo0hQMiHsEAwjxC6z1/xAYfX754nR8hg74tShIN0fB3VAP3DIMY/loZkFYZiG9yskVn0We8jzpCIHJcT80/0JplSf4yOF6nGRz6zcMEQR5aOAAJaU42xmsDAl+AjnD+M61E5UzgFcERgexrwDIWFps6x0fuqgDA8bRhyPNQvpnQGapRZ5IF+O4IvqOyHzODJrfRGx7QFAjWT4Jh5tveLR
0B3jxuOfSi/flmRvCOqgf+x42jd4X/eZFgSXK5RfCOhGdcukDOl2sg6uVtSNxfvDGoakTZ4EOJlOZsyityesx039CsWW9huNA/isEHVFTEFJ9ifJOSZGUWNBI4phfprbDnz192IEfvUMxQadDTzBJAAw5i5TG1wWDRKju/J+H/XVUzYp9yEy1CcClPMlgZ4govZsvKxXg0L+YV3wgqV4v1UQ5sLU0AZJgGTFTN8aD0zSRq38TtQ6MGVuRL0hvwxNvJIaqzKq0X8tchchCGzxTvJCG8p/4JOM2ssfgZHR0NrrooGJtgkyfESFIyRvxpaWHDBynsoiLZoaEQQ2qKkbRgT1s21elCQ/TxnmQlAePxaBjzGtHpS/x1eK/wbzzQly7GsyhU+Uv5jK4/L3grneBDJzUTc1rbb0eyMmNEJGsA0vd3Ogr4+Xn2QlYbz8aoI6UWatOAFxmmoJtlP9yrKf5G/xeydhluYPyStnVWvvwd7JTNQ5Dz1HCnlXcxxGKtJIp73epI7GhIItbASuhOMIDj4yTM6VjT7IbeiBzxC0QOr/mlcXrmIFHA87lCtFT4Rnr6EeugbOb5jIFsV3R4dsjGIENCp61WHM8Z6hUYbSJebgSI0+uSXLsBdbExgtU5jS62Rnlu0JtlxmuAx6m7FbrWd0k+ZLbGP+apV8Cd4PBmC/aG1DfcsIavuk3XUcoW19g5OKk28oJuWfS5Vkpon/dnTLWKcOjNZkOwxTv3ccwWSTvZP0ES20jrOlSecooQnFSdPepbjpdHHL5YAwIYn21hjacAq38KORDo/GunUheFU6NP9nFM4xwWlwkoUnQwS7QsbzEGDMz8PEdK9CxwwbKsJxvktlYHTojkTBZcM3DfSmMpXxgOnl7zun103Ty6l74NCs
+w5qyfZ0TGymgdQTCetT8koEFD8aKRDGXmq0rok1Kv0jamYILmtuSA2VBaEDHgBlF2qOc9UebrenbcYcOkkaZXwDme7BNF0Y+JSZ0bxYCwVoJbW3wJsT6J9Q/0QiLPjnETrTH4s0WyN/V6uX6Ws8rt7Ix6NhhSYqUHP+vCLr6kujL1nkHueLakvHFV7xeDFG6lP0GOyQhg0QtnM0lSbPjLrEr4Po2qXO+qngOdDMyt/vR70x7cPLAKOUj5/wXH9EuoyvRLdcVmZD8wO878AmlasgN9A99fhl7BCREhm7pFcUGYPBsliKTv5VeFs7SPadRCWa/UVn2ism9xEHIHM923O2t1EuQL+JQZ+xH8u2vGKWn7da9jjRdFugTKExIrMSVCuy1K4kkW44mOHlYFzjeoYjLrAGzY+1tfAMaIA5goIEHT+cWeiYrNyjf3axd9ExH/cgD1Bl++sBgk9XVNgG9PawoyIWbp8KdgECFNc8qHi0gqwnCMuJbaT5xLEixwlgq5c/m/JnmnJLbH2YW036pJpcSntEAwlX7mVXynueNDx/w6E15xZcuklmjk7mo2U7RbouMHqiWjpKwze7shxcktqGUE5CsqcixJpVtPfg4rS/D7HAwY2KdF1YMNDzoYBHUtUNUo0Fp8VJiBE0sZOkkJJrsGOIwJ+cRnVF7pwxOJ0n76tiUV1FWO4v1iwioDCJMtiTrkDhaP5vAWtQymugrzHNVRONYU+jz9uQ2FCyaAqMIoWNEwk7EWt70CSQ/Sot1sA1lBYn68ut0gazpfJbcfK++4BBzF9ZqiZ9sLeGLR59CYZ/hC0r6wav2V+cjAZzpEdQnBGJWsXJ8I9cc5CvksAF09KqYSX4Y1vbu/TKwOlgmsQVOndbGsodh5NHdYcEm8GE
HmzJnbUmMTn7cwLZUJo41qAeRm37AuVIohXV20b4G1xQt60JDyo5IEDa3UQ9JZ3DOnuLeMHN8mNmcBMaEOZu2Tq68XBD0NGBPVolT9NcixvdqzS5r6GRu5QiuPLMmlixBptQYFtY6lOYf8xlKSaPWpTanPYcF2GZDHVu8iM7N9FylOO6eg0n1sKEndDjyY/qX12U6GZ+3shFKzpH6DjJZKYVSXdo51wyVSllwTfIaKaIydebY5XGy3HvBSadmyadzWt7JVQIHOL5W2WcmoDWxTBzHbRO1ZuD+Ud86CGyAX7E7xc5v+f9cnWfoMMUhX9DDa9qzbpQFCL4p2UxbiknuSYhNrzFl3dcP8tFu2SBYz1D7nADi4yuH5fJCqp16BjbmYq/UAu3eOrTMtkVD1YEJgOhaavkfWK8TzYH/7C9D6/KDpYn4w1EaWscKtfgnWTHSsjsDw2dvbpKYXryMq1irL9dIQzA/cmos/IDnPWr7BROY50EE7q0JvRRXE8hTGNmTo4jAjpJ6Cjo0CcyuQNur6uohVvIspU/qvGy7ACC3Vp0IFGC7cSt0uLkfJ6/uZsNflmz4pei4da7/MSiKA236nESI30TlHbsv7ahEkm8HqvrJlkXenYLGTNtzLFvhr18noM4gcO6KfuL9NdnDKq3asyDnO1dYmpyC1NgBCQek1rZONWlmmot1LTQu2wREY+Baxar+30GL0Akj72/aKgMHOfUO8p4sgVCih6qsHs4+wxnMV5MYOqDDB94V7rJqPowSZDaGaZm2Sj87SazYJ627VeCiHU1ykqEsYXYQgPRlaXrdAk+HjGBIrQaDNCZitDVKJrjb7GexyBmWOd1NZgl3KD7UXQ9C9gU8Fs6WIR0/zZ2Itjq1cVPZBXcpw38uQAAdZYk
W2FFaTlYp4zhzxWms8lpa47W20zfuWylItCkprZkOgAq1ivUXlXVUFXVUJW3NarQxCRQhcj8lyYo7kNqpkwXdUbfuvCK8uQ9HW+luKaX5OSjVSZTsP9/5t4+TI6rPhOtU1VdXd3VPXNmpiWNNQOuLvTA2NbHAEKSJYF1Jp4Z2RayHMgNuSEbNvHuw/bYiWaseJ08QjPCsnGAgAEn4cugEBMbkIJJSIAsu5GwcWCBxLAk6yUOEeCAIV4j8hAgxNj3976/U9U9stgbnvvPhcea7ur6OHU+fuf3+b6qI3mNcPARfjSfyXmAf67F5I0qSftMbv3Y6icPyJD0H4pEPj5rUI8/wNe/sHx9mZOv6ls2NGjKdyhv0j3fTaAzTlJndKEms8OHJuf81xDHIu1g8Lyyg6FarqdWSUFovwno+Vj5CfFacNYrR0fIJCn7OF5bay7LsYf++sxBvS48j15X49P6b6PGcGXsRSKpOEnn+LW+WnH0RULYaxtMV33WecygpG8GtSozKLGXFyNUCJexw5FwSFWphmjrsstkwPSC+xGmS524ZHBu8JoJ+tzQDbLFw8fvLuyrnOp9eQXMTWYMhZUNRkUN/Q/+auqtCsyGbQbK34Cb76wiuMusevGSB4eDx0WdoFiE2TwXsuir7D+8Y10/MUVVDd0BbH+64s4aRavHNto1Xn7IlaIwhevVBQTvh2oYHYgyWO9aLkHzTFlKNL+sJ+9FHP7IF53kzZM84L1B8nzYRG3NVIMo1geOu2EPeVynxyIH7Rp2UQRauGUyygiNBOgozymdJN65K6O6zmXl3sc8YZ1UKm6v03Sy1H/ucVf3u8NBtgrzhSlfyg83BNoD3cPH4VAuheTg5tPw6zfRdiXaLh04rxrzFTCMci1FHtWQVDYQ
tMR6ZUTaQqMCAMzT8ZGZoMb+oRztMNJkP53gSat7QAcqY7RGLmSoHBYsL7aPKayOP0mtCWbLyH4AxqPZvF7JGCzJdf01Ui/XSOBdhZr/XIbNvXSoMobr5KOmKEhVDqTqGD/rKy2erIdDyzGcmitmIDzU4dqcAKBmf22GmFWxcnQeDzl3kRVOJx+deIFCiJXSrUwhL+1junQG4ZePhfvbofS91cC9B6kJt0c3abHmwVD5lmJ3RNk1iGgyLRPPnoi8zEYURV6GTom2rwgG49gHQBusueLS7utkoEOgHkbyuBG9+5T+ybkUMBHkwil1uXk+99rVuFp3wogcEN4hh18IyzBejM6Yl8V7yluNHlDCTPBQ+jvhgSpHqhsg3AbzcwR/psD65dNIQ9HzRmTtTZUXhWKmjx72B/gKr8A/1zIejovxLedJM+GripG77aeS3N7StRlFU6A0rTK/StRiMfrHbumO8Vf2PDL1Ywo+FoErJixyvBVHMlT6amReLbs7L81Du5c+e3i1PK0n6wiRQyNPkkH+EeDNY0R0xTLJSnUcGQir5kNNXbwj3Io+nygfH3odIriIPRaYZs6pWqSlyx7qAZaVPRbq0Q30ECz7mXAfnJPy8INghKELznOt6p9x/WPLOGiDw84R4wgxfMkwDqLKrOit6ySaKlrs7gL+7kA6XWHXiqGy02GE6PI4ForJKNvtvgmqcrInIgjdVjx0FN5exz1hGH7ZFqLAcgruV91qFfmnbHGk1wNjEji1tVy3zqri6pQaAFE5Z4iarFsTEqAw5NcseppYBs5Ve3xdOD+RjSjRuf1IqACme7J3xabEGk03eDa5QIsix10ohsKJmaEjJOsj2EjdF04ahxhB7B1f2OoYRan5n6kaN3xYGQZl5dxpaHgj
8w79BoMcRQseAZggspWUznruAc39sq229i8R3zqT3UILXdvMUsA+DSH+ov4uXQeXW700jJv4T7Tmut9PMNn0Oh+t1x2CZ4PaTqOcZOGh27aBgpGnvVyiNHjwn3meICQa1pmjInJw4eoJ6prB3gmf68uno0OvVA9peAhAGnx6UfNwPKhXht7Oqiv5Hun3Beb9xKJmTJQgzMjQaGhHfBvMpOv6A2GqtprBgTBlfN+4UG371O8chjuH/HkhU1h189BoaqphsDv6JWMeMCHwlNpbw/GZJqaGFxBhnz2b6aEt375Ov9gH8fmYEU6twQm1BOatIauSHK9jFT4bF6JxoQissJ8loDXK2RfD0JxTFR2GZKIQa2fGM0l4GrJWETzf2FuLeOb9f+3/v3zzgfhIHtdmmJ0Q6wnZzIPHT7+6djMKd8bkbaiJgJj9Uq3hGeU7KR+GvIrWbm3UhGnm/Y0DCY/JqPpgay+9WzZKlEPLPv+0VoV46Ko2+ezrFiPleoV099NOawe+3U+/AYOoIY1QFuJhB7UnEzZBB9ugPynFZTvJWJcZlQXHj0QVOEaViBDrHySQ1L0GipF9aVngnIR90AINYs4XDV+xhSOfT0Q0JpT+9q8TsQSMrsa2R2cfv7Id+oRq0UiIUZT3KoR5zPW6CH6R9rD+Edj4Isp7cfQ+Q96MsksLhDuykvF5FS+taNvr1YvoKzsSrGtNVGhQ9fL0Qn4C5R49UJHHpV16IaNkeK+BbuCS8zwzZRTWVMLOUAuaVce/9DxpS5lKqc58qmuva6qwDnxtyziABdOeplVAdiPY5GEzp1a1Sb1mLC2ROfmPIZOZHicIDY6P9Y+zlMuXjhxZzRLj04Psd2KSmHMnFCVTWo4LQ59W7CIewBRGQhs+8lkKMuJq
/nRmDPTvkpR3wQrx9DN/ZSq4iSqozq63r44L5vaIIhqX1XJhGfBNVimiyaAiGg2Ez7lk1XZTPwmSwSrlk/kvoTtiP5Mo0hsgIiJsrKqmYIT9/hrRmowmKHzsWVOV5cvZKEYTZRkMdWYi+2BV6N1HaNhiRJF5cQkmxDHbQRNnh5YVtkrfiFqTiR57YR+qgQtmO6IbGTEn9AYy6DvUlxJU89ViCir+V90XNcud1me+rkeGL7bvMQBVyAnaZRRJW55ah1Tlw1l7CIU21GUX279J2h66QaRIWynP2dIM9b+5VlQxw1uzDeTggZ9RdFd+2ftz7f4lmldcwUvcvapCS9+ixYFv9UowngAcAQ8b2vFlSgde+mHNMkZ/UE11n3s/yp72KkR7XVnjBvtb517EYs+H4nP6Euk2ualammpDq5Tj+xKxliKfmpVU2lHRkoXYLvUqeOWsh8qLclvCE6nWRwhfSAL1xRCtgObHKowjVtYgdhHuXSoZfXcXQ5CoHivAp5zkKEua7NknGmUmTYKCwxp1Kp9NQ1UbHjaUIqAmzp6N+zZOfLVaLLGWbvufNB8ctSOjcLElKBkZgx8Ww+nDWDHaOaQzdHQ7La/W1vC7pujkY/no8uG8s/yicDc9UlTnd4OtGfkX3RGELxF+EG1Ow8wU+HHb9LtMGT/KLmOKVkzsFGRllRgRzGrej+GKV/cgJyORPhCR7zYYnsAFbYQOry+A47uQR9fnQ9ft9+6LbqZ5z/UZKypMFC+zlgiYOWVyWeCRgCa7w5ogj9+GFWsY+Ua+bsUFNVfPAHMDl8BfJlrH0qGnCt5ZqGqtK7QCIJY+GJnz1K97ONzGtyPSipdU/0zmTL1mWEjDC5NMnY8ZOKt5Co6Yw6/ujh/yR08bWde02EDZW/28
AEdrr6sQk9nV2vkbqzRHqtzQbfWddOacMaVzOWF6l6eUQTpr3t4LNTed6LazMqc9JVSW33M1uSrOPhuFzUo8NjYEZV4zG9j2VYzY0sKFoTgMIhPofqGeOzohmiwRGSoziqk6NLUSQUuzkCwz3tPUXiorCQYx1vAlDg75Ao6QPYyLL4dnnraTp+obnpLJ3G0TM0d7Ma2ayl0IRAIxwlct3UxLR59IkzZh/aHTZMButODSxUf7M7LnDINXF+FC+qbDdoRZqXjZz+rt1YzVXt6+nomYWW4Rera+E5ERbEsCEq/SRBVOTMVLRApzCC3FaQfAOU3VREnOjVOEpcSj+lfAD7c3NdkyxOiGLp73cO+FB9nvXxp6jLhXx6apMEfM7cXJLAcxHvRoLvY1qR3U+mjJYc+vJy8sQUrNpPpQ1LshZmuLnODoiF0nFxzo0vDeJ+pdCDZyWd7uVGAPqg3KROuXlyl3QVXem8OGxGH4mqEFwzynN0LLPDDfjoV7KYDCjAFEztcGp1RcnrC/HfXzygeMd+TEULn2mZDyw5E8I1cY1NwTEX11+psL/G8Bf3tfE4GfAQOfKRLpOQ+Y03108NaBvzWTAQ0qDzWRon+ncx4IHvDqCukQVja0EWN+ebkD1Wd9cA1SbtiXNsJyjedKSj0qa6x+fhPLdm0Jo+GWccPsMo+VOFvhchqt4BhVG1BBrxTi/81N1en6aFBh9pHRcLTKeEaJBcUHiJ864Lj3q64EO83UZlbtWD06o0jfG13ssug9H9X0A03iI3FeA7HddVfB5X7IvXtlJV6cXWr74U59dI1tGYXUg0bX1c0toTCOgVUA59wC7Xe5TZZ3JtC/EyQn/gcEGOCOmWtHdMEk3RY6X247pg9ZyzkYUGRVhRzy4NgHBQ7J
5becJgiiM1fJCkAd44ocKJqbgrio70V+HaQUUsGuYflEk4ngufyeFG2twpV3jd0W/6nWhykhjcdaD06wIkPug6JMvU4JamLdxVeLGXn0iZWVB88EuT1ZrLvtbkWHJ6r2KTkoR7ojM9P2O4aJ4k1QfMAiq7G6HGAvFK71fExls+z2Mq1HgFoHYipZihm/zbZlzlpXYFDqflBOGwwJyPN836SK5zK1MCSWPbePYo5hfuj9LZDX76MbJ2Se5rxPXEf/FfD5JvJ6zAVEa0g3D7fRXNvLdrKcj/lBQYypqRgjfHRbMVjWqgU6ot12Xwii7Jmgu04jUnlGkAhfkBJUhVytcu9Dr5S1Ur4yijVUWjo15l2LoKFfBwG/DgulIZ/Hj8zcbpRlZvhm+7lEurClG3+zd0K+Fy3m9LbhuFl3N8XkGigqN+X8c5vRvyuklO6wUKWJUD5iFWWWyRr9TcbvMAsd4Qhek4+waKpIrhTdJ5H5gs68eK7GkPwK8hvakBe81hZcXstVp3858CceM3yfYt3dvviE6wND0oDxLu0t2j3Qd5/EuzRUSacAVAUpcD9gLmVDPk/3ChLGNFzNm8IdlCNAfB1EaG0btSm53Q8C9RFneavMWuqnLCHDCPsoMlgKdZxi1xnxqcxw5kKbaOoGT4WsjZ0oRVvrPRYhVaKC/kRsYf7t0HjKiMlC6RXHKh9tS0wJDG+D9YSNTMv+yC+rqASl6B9Sq61fC9rwr9oXFvDwzTELmRlKHpCywj1o2suK9j4Em6R1GI6d6HDQLLUtduV2uQgychOO5kMyr+HC5uNEpudDva6tbJmg2+bCEokzz/Q7qwvrPAs2T7tN3b600lXUnGZ/wVSS+vxrJFzWnmv9+HXSLl3wvi6xo1NHRJAndm9ofWLT
1TUUnHBSYHM8WM4bnUrbNF6nM6iB20Abuknn0WFNfdFFokkvuuG3imY+Ah2v6TvhYohX3n+FSTg+RacFiYaop5Y/8E7WA7Els9i6mRBfr5ZLdRtZMCmuTBWXggqeRlb6Tn6otxMZpjc6xM8vnU5QmWRgwWm8WtuuZpg6EHIauHk+xnnAHa6VekV9kpJSTysUtCCXO3yjrhykayFtF5jcLuP6FuQRj3HgvGDVXBJ0v53V/Cc+G6+TUVRFzJRi/WGLGiEzAjuAqpP+00Ja/aZ6sILYiWaCzPy8A6B3px5QroQmwr26D9UR6odZMEw1bhhJuXXn6dPinqjadfsjGeEutRJ5jfk8ZbAYuTGuxuqYFAnKaNeSKH08LptpnPnXcibDjLGPG68JIJL6OB4Gl7kchSanRfEKygNob93ByjQb5tcAAAPNIbABrUbFDGIjcRraib/qMakrwFvWHaZYS7qdTFep4ertjnJoJ/tFcfYfQs/SYy/1aCwXhuOqVd0bDeDo3cNsh2BTEHXH9chdPBLby7oTGiG+zCMHIXEc4N8NZL/NFG08qDHrKydhwjAmgp/W4iceX1sdn8A0uEBn5bp83G2d7z5Du03mX9QdezrqCMNgY5quGctMVenGZDuxpe9CEFEknWtcgQ9u5R8Cl1rWs24MUuIXck2tnIp8jLBOQ6IB9IO7QM1ojzaxodwTgTm8iZfMn8GwEpWNBkao4V44r+lfPb8i6/yyLZz25KvTqLlrzKpCttBFrsFJWAhpWNY6pi7VIv4Uit0z3f1/HtFg6NDvkz/TnSoP2NlZPwP9057eI0NpYMIoriX1NGPc7DK1yhru0x8VW8yqh3893qgOgQAcyd9+kZLEfgrZFuuhxvClUy1MbUA5w5cWv4j2gy1pmF9k
tonOWz0dT4s8DKg88fhvGhdhjetW/Y7fZAP4Cnw2hMaTL1Q8iU+Z8rlyqievdvcHc91JFMuO8Gmy/eDLKL+I6o2FvDZfwzAeZdsadMwahdeqe9PdfU2esPr2GXJOpuSzdCJG1l4mO17G2/CaDLcR6UR5ZYltgWWcj8xiyaMbhnWvhjJY3Ula1saNuTi2hbcjn2dkW3gHKzN05ZwQyebq7gNvR2tuj/zMILSFYe7PCTl2vEGHC0mbyfi4AteOTqaViD0VZSLuVE8QdYTxD/L/IssBpuoWc7tIaATsL6SGktGpeCEEj31XjeWbJw93LxyctheyA2TpHubKpZqV6hbZ9soOds+IceU5MpI05F7FMO9WUI8SydRSHapN15XvzgatZGqV3WapBaXKtXwPCyQiknNeeDfi2IRluSdi14rqoWQrKOTpDiPAO8f02HbeKkvBr40pqHvdVitEoFTOebGWavMU/kUDz2GiZSEX8BXxIOKoiMzPCcqVqby6Yy2st5Rh+ixTiaIYqKF77+PBoJAIKSbDNkM8ED9DlG9eSoDBXXZdv7s3lHvDbfTsb5jEalpnkCso1BjYmLms4NwoQlQJdXRgxnyisvwZIyN4BxABlKJDusAb+jwo0XBy+dlHHBLMsZWmh1tOeyosZeaEbuXkV+N9uBMLceh6ZbYxNOpxcOv1RzMbEHi6rqRfhraFZxE8OYU1fTakQEGur66QMcW/GOMiZILGmKwmfbd8XT7RkwWHCD0XYs+9L+zJbIRrVSFt6n5WoJCG872hxSF+96C79fZQHa3jCm/SIvLQPbgR3a0YQSC7gCVIzn59qKcB6km2m7nC5OtnF3cGjxMNFdWc8ndyJ6r7+f0xXPqUAaxvxCRCBA0NKeojlGEALQsk4J6jvSMj
wsUQYRkcw9YSsARwgl7ICM4bhhNS7/JPFQ8F1hhIJo+Gu0xMWBJkl/X7G0it6u4y5NVFUTU/d/J1ilYCXX9d+Wyxr/irzS8of43zC/RXoAdlbBGQLS7oVWs8pvnAEnIRp/jvSnVAW/6IXHkuSTWAQMuXr9Xwask3VsdsOYPZcC92lzOh317MKr2zxpG0kDwjhO7ikr6MSTC4rzr2/a2L0ZKiJQ9FZDfnPVxpPtJTfLMmd3dAiFF2s4pfJPKox0Qb6ENLye73a52+JhdDWfaz+Rs8SJOf1e7Ornt3N29NbAsfxOvc9wCW/oN8H52IpWjnmE6hycv5sFobTVAKYt4P26caRTNDMa67J+rpMnQf/z5qj54wfNsIGUwqYPhWaSWx9qpQvFx3zT2rbvHo32B171mQu6yaJJpZUHfv/77c4Hi46pq7uP8cl1d4whBrQ62H/gl/+71/U7vuXX3bT/0dbnsvb3tuW5TZhH196nyNOeUbQwBXg16T6YZ/U33sVNGMl3Gghm8d6di3rJWF/tZQ9/k7Qr337avv/VW4xW7XBkUq5mRSmsFRo4DC7tXiCMHuHrzD6Q+Y8/ZEA4nYgyf+61/iNR4Mej9uIPqn/rm/J7u+365H0K4RFcf3MFkRAJX9lvrMjnKS8c7d0N35JtxtL9KjqU1SLUVL8/TK8w3aD4zOpu8afY2zZXPduzl+Z00Pd1NX6yxDJSHFF89eCd0ffJ+aSEjthbocZDN7sqEAcqJZ8ORHcfGF2yNGgeTNRah95AF8PiPP+LZPVa7zku3Rg/4kYseeOsHe1NPKM04pEMDb/pATRn+LfA5Bec69es5tJzkVeU6Gk5hUoI2I7BcSPFZ3Pb/4Z2uOoQ3sA57ZK8QOkJVdaGUVAejt0Ufw9sfRSUVQ
qkk6cVvEsPAqXOrW0TBom/JBTID3GR3sfgMicL3YrXBEMNzIFnhOqQWpd11+eNYCuzPVsd2oQFwtlVK3G6JI3i5tujvR/CdkX9yd+MHnsK8gy+LO74MkrRu495w1ZNXgUMOk9nEOVi5zmnO1njN1rtVhfUU5YY7zLiiJKScM1yYTc+Aq4ZI8pBcdlI4Sc33Wfe+znGWBduDSbJX/ZL8eQQfC2zfYA02qhyY7pxMgdEehNZbrQpXNItT0Nw7AXyWqdqDfkfFtZj30ZzM3JZB72lNUD3llwIvwXUOF9SlVVtPfqeShHWofoq7RJzLmY5mVYrLW++sjNZuQ3V2aCjBfRqmupwP7qWYf6+7f3z3l1AHxAYtirX1OKRWYLUQV334pYeiASk2hSOCeWCaFv6eiM2Eb7400IeEpUyJ9luRxvKJD+ozlKkmiRSCHForm+pl7BNZpaejOrVGO1viQxyp3x1dCRt4D91id7H1RmUEW9zwYP/FJPdl2S7NAEoVMY85GeIRoCLDlL4rSPDnGV2gTywuJ9su33JwVdSSZyMS+RoF97J+FiskHxQZX4a43zwQ/PZDrtyp56KlwoANqZUbGHqANBbNVuo3zEKhvNe4rT/5euuieuaTog+Mj9QCFElmZYDylqceTBaiXGOvykHLjefzitvHJLPeIVDp5ZDup4Pg4xkiTeDmPXU0dl4DsG4kUDmUSxLyiSHo2x9myQETDpOPK/zOJMI3ZFEw6C9YoPgVpoKK1nzzSJcflvAY8jf27RH9HGFFfV9MW47x+ty54eCFHGnipxGfwXBSMbw8O6qd8e3CTZnnn4RWKFi5qs3cBPmjo73iQ6VWv0OBtbP8xzQZDf7US42lXSYH9I+MpfwP3fc8JBsY6QvjZx0JFbpJN5kcA
t1QP1a+bkHHDwigWoZHz2vS8Kp8mYQaLQGl28AQScVQ/nXudXoUg0XD2Y69URrMLfcSyfwc9BXcASORd8QCyvp9W9lspQpea5VQv03IuL8IqpSJA1A11T4rw358YOt6xQlIySWNa1nQRu5V40XMe631YSTLzvz7wu596412PfuhnMcMY0J1GPsMh0VZXnowWXXpoCVkgN/IbYio3Li2JQcCUGcLSyby0/4JSRCTVyjQgJVZekynQv7fn6ZHnuhO3Iu+WSfPlvGGm32tj0sq0SbgXg6HZ00b7l22q8s67RIpeBOEzApIEeFD19lwPjgLiZQOPQOIDktmi/r2ddeV9XTQ3kYdLAw9AADYefEDE+XpRdAA1iWYWdXlGA8LT8vrfVFYsBW33Z7FFj5gi6kMxab6i2WIm3fefArjTJHjnS9g6yryYGT4gzhrRPAv188osugbs4JP2oE94Hs58hqzClqocA4FjsJ/MF5cBIw01lIoFhNvyW8ezwUpvHO1jLqUlTn6iMPg1rXIllCL2shqpOQMfAxUD72pu8XGfeIsaOrmq6gPA/1qILcMxp6xZCx64II8XWHGuBV1aaq+XNcX+iQfwmREaa3n8mRRJtC2nGVh5s/8MvnyDjS2ChWrXVjGfmycU0bPWx/kr88u3k3yNlFIvUTDyGXNrYVCDo6SFKPHrU7wRPQ4kqm8xqzkXSnR2T+i0Q+nKPA7VSxUe9GWOv+3FP9I8Fo0a1ITKv18MUAUy3LPfiz2Mu5zomvYHMRkbjL+QFaTL/CJC84AC4VUsDUc82Qdh8mc6h4ErHd6tW41VXE++VHg3aiwPuU7vRBHiBeOBF+SrkwVPUWQIXer5YHCx6NgK0cvZH9ic32S2ZK82phRFW1WMcKuZ6rkVkgBuzEOQ
mhr5un8COT729xuanqH0TIaehmlNNDbqywi0C+Ux/JZ6Iie5mWeE32r/NmYTommI2mkenKpI8aZCT0O4uwiI+RrunbDXEKk4XED67EpSyl5b8VwRtw99rJJMPk21lBpBBq6XlVxjbKa0pAfo/hJ9fof+quBvOEUhjnUiTMEmqinPO7PoDEqhmaZkC367fL9iwqLRJ2QqAlJoBmAEhGqtMdtZRg5kp5dn5AtVMMU88IopMYuVh1IREncTT4/whLPtmJeEmr1XXoJJvVdP3qh/9unBKZ13O6iEMfPX2L9NkK2bo/BcTKaXqDJDX7rIdITiqWPRWEehk3EbmXcWtLU3INFQodDRmW3Y1SHQSzyDWaiZ7b9WEZdxuYt2iGRB6FaraM4Uw1fzfmJCN4o5wj09VOSH/iApEGO0IDOgTOpmVcxusITWToiKdRgvtTW8/Gd0zPfgfW4t6hXGoLzgi8LLtYf2sNpJntLs6ZuE6rfDZTVgf4dV55I/abdmmJ77GoTq43tgavkaFrzHPr5HHxBQG49xGph4ebTQu1JfcnpWoSQCPkW0OMSk4CgFklAo1kJLAe1ZSFDvVkwOIjU+rpzXB9CgA3qb4UwRJRoIvIiFdrJCmhvWxLAzzJpIQWwEFJkIWcIpZAdQZAxYT9PcA6g3lDQBcyuFV62G4lvctOCCUD6SWp+5Kjm/fFHxH5YgPLRwsYf9O8+Uo0lzgeK8DS963D6EFPcsnFQh3vZcg0pr1eWOHnlwDz23x0oKSg5j39909WyfqQ3yJ1ll0aKboCtXoSKDWVSoE0dK4yNJjX+/lmSe0XNh0f5xU6mdd3jm0KDQHDWqBL56x69/S9FkKKTIbiPzdSL7bUPiVWI4eNg7EP4y48/4tFCjeXQ+ipnQOkzs7zeL
uB2RravSCkGYKTLmPU1yKLR1ByU/WLIp0L+yzLPBAmbevC77++OBfX+kRFlx9oNmmKk5JHpr22+DkeK/tTUDA8hjbc++JEY18gkQzGHsUxbQSeDrB1vhIDInjhyead56WIvhmwzAawVjMex7/3jIhGwHSK9hZREBi/Zwma4H026pGEPAHcym9DgjMhPt0ZzXAJ586+dkTVF6WvjH5rW9bc1JvQaaXiu3cL8MA74gQ1wKFf+tsuK/yQQz+J2v5kktkOyZhSKT5ZTNGE2Vp1d6lHWFjpSy/NNxcYFIZMg0VAAJ5EMagETmh7wMgw2BHGSuQ7M7IlrNKKi4ZZa38tEeiLObeevFTE4bQqjGY8/rlwjidMiJ1h7NsdhT0QrsnyTyV/Ti0D4Sw9/R0+4lksEIhmKhGPVTB5G2hat58RCStltIk8pH7NdizQWq7gjZYBQJDURH9quxJpLgaz6KrwYea6Imy8pfKoagg7ZA297Km3gn3j6DB1Ue1eRzeO+vxfxFWzbP6wt5vfmlJSVYX8bxff7JcumI/e/Sf3w1UQrLNhRNed2vxmUD6jfg8U1pqJzXQj+O9t9fFJMh//4LPL18c7Mg0xQvzyv7d5PXaeJ+QMrhqUPleUN4ady/2/pxb0FG2AwOSpkxmChd24oxhsiftUisqK3HJGdwjyf4CLUGHqpV1B1WL1Jbpijm7h80i2FMtWFs9Fh1CEpa94jI2hZEeEO1UvVYo7dbWmaqQr5ooSSlobQpfJovF7aKu2PKSGcLBQdNddhyscER25hFpPSGJfoAG/a9zTJTK3LL8PY0/aMrudDuy4WofCP6pjRqCPEQnig6IheKNSoiKB9QqtlA+RWFxpojeedwn1pOuoK1noSjUmmQzLIQixLHXi5zQqv021rm
AOefYamTFmuE/CwvQHzD7hrUb6DSzzD0SpC+EFQcQFawRefA0pKiFJNQwPCNRLI+nBAgCed0O8RKb+cduW1Wwkkhzwg/p/kaf90kIBMhWZBFB6BYdKCObsO+UE6gEYgqb6T/ZhcHJVf8HtTbbgpq3v005bn7oBbTG5r93ybipnMoN/v7WvFNdL+dXGXdUE8+JCqS/EJydGyKMYqV81hhJNUjy030Jtl7T8cDtRVJ5Q9soQIHVsgriY/0Sr0tPQsHUXOLij4jEpc0FPQI8qAoSvvVS3ATKNcP9UBRA7I/b3cdJG+R8c04yBrDlNALNV/viO7QnLjLmW4TAP0s1klfUxCIHfjn5ep2243KuDy+kgaB7FoEyo9F911SrE95yrWY8XXWXYb2A03N3uf7lH2E5pYd5PkqYvKPp4RiVZ6gEPBPidaON87JuYmGIhMGMQug0m7mKy1vKliaHHicKsOiJdPypwEC+yW6J95UKI8QTxSTLSNCBB2M2d0ivtqRiyqYBZyMcYdsHO/lTTEU9QHKCJTyS1rRZfapYWNPRweXmnRDrT+Fequf7wiEEuaNiqAaC+1gaeFrp1Ykm7Xsv7ZLRBDQ1DJtjE4NT6/hPOR2Hfu8L2RnDSurW23PF7bn4YuL5gQLc5s9dQuXrsM6PcSVs5EEQw8axRfg7gX/Jr11Wbft/ZweQE3Uo61EvMm1umTaXhMzhxRiGPnHnGTxFsOora8pegWmW6yMXA+hbFP+b/80LBJXg3srIYopeLrs2dT/+g26PiL7d7B9nnoq2mWmNDqh4fI6t1fNsfo2GMOW57iBoEQyH727S+0NPqsGPDAzH3nybbffdvx13xmHTKvno7sDJHSOzqS37WZW0OiMlU8X8NO4fBrXnKOD8oLjh0Tnq3x+
tcrnV/M+v0nWDRNV94sBXg96eHxR+FJUinqmH5lYTCSV1/+TUONk6b/h1lN6auvf4HncCPRYJYGqKWxp4hG5dooiSr64LSUUUdPlM4EveKMbkP2/KZiGYtZ24Y2iKinqAi9IlBW29Pqxh1nStAE4YmfeCRZonY9wkOxQ4xO5/hkaUkeJwl5ll9qjCS27pZPzW4k0sxIdnslfI3tZ4+SRmfywZuHkSgpbU5REt0MmNF0o9HlGpalugb/kI1YWr828YcyHtybrlUkqydMrSNkjTXqlLHuSAaBjXumrwltq8yMbP6GTf2bHYZaSVR0D/MgaXJN/rq5JpYeKfIaZNmRCdnz7uHQUSBX17FPBEvyYY/kaeacy9FVDLI5JyTXvoYvU/khKrie0U+sqNxCr0x4sscxReBce4QlAJaMee6LbmSFxYwsqgVg5eIHpw5ksVT/SqYMyVvMhrIYyvqf2+TpDAFFRDOMbUdleWUKQvRJpMz3mpWDsG1cteVA5zAVgDnaIoM0RE30xqW6vsRE+QfSf5+dWZ/+I/d9pefmIG8/LS+jlXm1SASEpATTDskxEzkJ2UEolWnnRn+sP+dQnTZf9p/RkMQowWumITj56VP5up2s2zcdQvSTP7Lwk9rMJ3NOjOmC1sqpgFCM1yjaM5Z1rsDviAUMArKzmfob+2xRsmVXwO1uMgjETms4a6Hc97ZExudloPvaSCftYqgtwC0f2ckQ/dWbP5okPQCVgucB8WWTPkeehoaBWv5t0k8H5wuFIKxRnJqz3L2mWl2jdMFvVQIKLTG8VFaLX3yizcsY7MOnfitGw3TT3d+ex/Z1kAJmeBfCv8CEgT4v8Ct1ZfDiq3FJ81Fapw5PsP9Mut3+flI5PgIrQ8RR6flpyiXoSKzl6JUDD
of2QwMOZG4uqkjOaA8oaMYgW4Fy6skD5P53icFRMeGYq2XduyDqV/tdSkmYc/nhskmX6fwBJVCIz5/UrFBcbQFCeh+SUuYKado2gEe74LeQSgeJCQP361fJW9RrZQGUJnjKLbkXpITJ5lx89FZX/oVPdykH5+V5EUOSzuQJ/jiy6J5+SI6I3IMTkLluUg8mhpW48WD3IYgXVYsoSk15pY1feJhz3rxLqq4T6KuHqVwn/Da8Srn6V8Cd/lfDHvIrC8yBAC1ZANkUmBejVgGZwJunDUClmvwfsj5QEOFXnE+t6gXgXcTX4kvlk32z/lAK2WrygmaglDC+liZbnMLJTSplwVa0mZs7wYLsStmy2LNxYVuc9I7u683gmi4ixXtXJ4nI9BRV3TpppbD9WFznXAK+M1DnN0oLQkzL4C+jijNW77GmBszcAmIPFnNEhltx4/a8KW5TAQi0tgLc6NTySVOoeDdw3g9IbN6F86iRG0DwkDePT1SPiTTG7yJ8JM3FRngne4A81K1KobKEKZli1Ib4VuH9c9QDMgAgKMJRTHz6LSvJAdfMxm4qjVM1yqz7hkSSgZTOMlTtPWmxFbnCd6zx5ixtbUFjv39inFC4wizD29mF2aYdM2fNqIBn7i1n2/CDc4z58PwKXaPG995cc2rq+envl4IM8KI996D58yP4QvkUftdGAzQZYCQtX6fAd7JJF76CCLoeQWHyhGoQ0DSpOTIXZK9M32d0pAUgYsGE10LTiZthtWvE9Tqb5f41FsQnt1xPghCKQRVNDEVBqyldjSBC+VVuQZdfTibopaPnYexn9g/Hn3xuJpxp7DexnYnamDgcBT6YYgmew3qepebPYnJx5JDiShyeW73bjV2ro/pe89exvOc07BPZPmz5Gp/kb
5Lbx85khqvGFgrTJROJYcE3NWbGPJpXJLj3nJfdfa/Rfh6BTiFwbceGcBpE2gsZREQoeBf9UiJh/OKfwiAB0IJzIpD3DVLTd0hMqNktYg8vhXw7KC2MFBYKHxO0gkZx76BY6xM3ME69ZWTm4navY3UXudYAYSjdD1NrvgUxL1z6Yi3hr967c3WpBcFMjz439TspEi7bya2+PDihrdEdX/7QefJnc7ZtKzUV4hd0Ag+ufzpcYxkSLdgYj8GDcF+ur7C58pg6hrox9MNZeyHNzdez7TizmAzD/NA4Q2y+lMN2BhzPpUqipKuAuV+bycfs+xXU0mlJAHqN7xESciQ8XyUBeS3VSzuDXPeZwXquuZfRFa3aUffse/nvg8Ex6GC+FEJM+7Suhb719W7LEiAC7gZAxGHTmPwy2Niu/xVSxASkJi1yJx+0Tcdb1vcGOmHxxmyFOsdOQ7vI/jEmX3UqoC1vm+yG4O+TAi2Uv84vGPXR/3M+KHqHg4w58wvN1yaU47eGnnVbTLt+hqtPWEhSa2WhJtZ0pm6nGxSy1Hi6Q+CD3spTbGAJHsOn9ahwgCVEoOdl5tur2uiPLYoR8no9eCu23GZwNtSFch5boZ2UgKQAReniSbons/cbHifyJ7mGldasOYCMRq8O4lfewoKvcA3cGZiZU0ffPAajaBu4xvTMIz/kerWqMi290j38twP0QE1v10/Bi/6fajAIbWTa2lHARR+2Uq9/oGou56cklJKA793B8yJ01/Mk8/QoxorlnIT2p+iXgL61DS0tL2cU+pQr72j+zUJQ5VI9TNRNhQXp7FYY72YcIrUCkalfs10ibKfMP7zCDspXU4YHdkr3GMATuxQ47gaiYHmqNR7Yqj3VARutYRbIzKlhxots8587+XuS5
x6XBz9kZPKe6YGN1k614EoSJ/SemNW4KnoVUq2ct7QyelX0hxL4uavKs2CZqmSD7b56JUYjI2mtmh7M+qfyyRts8x6za4C3Oh1nt10Sm0tyi5nUnBH8RLfNqfadc+dntt5IiWegSka7HUKwqJ6bPqzt49lPx4NkanNPgnSepZgbNrOq05zw+rR4fE2SFjhh9PA4kPU/XhccPMPIMnq2PL8+GD0AdM3TlsJ9Enc2cKWnis+yToY+S2nuTEgmrViaHFuHMuN1VUCmKqvBrS1T3x4B/VvpByxQpnz0Ruzd85T8olaYtXYmQQTMduVdIxj8YZOCflBM1gpt45rWp8DGjjhJ52mOcFR0may0DGEm3nRZ1OqopeTwSM4vmH3zuauS7OLKnmFHMl2prlnYMAun9mnWcYrLD+xm2UHPD9K0O6qkjDd2bXebZeelq7GldUVBGmYkdqMFnJbuqZV83omxoKpHM3Ss8neSPAvvvVKxzF79AAWblhJVQzSMx01OXLlKd+maiKHqbgvE29+rYfgOn4cI2kuZCumpfJWJmOFPcHeaPxF2F3wuo1C67Bm8xYXcr0eC4un/5G47hbmbV3dS5+5qUueO7M69vuf8O3kPdxaxbsbKNiSz+xvnesyTz/Du+7v/P3/PW282/5UV/MwnTZXNYhMmeXpnXqXaHTI55++6w8ELWkOcZvG4Isyk5t8mbV8AtOGNK8Qr68aBIz4XdBFAastA30WiW+fpy2TnvYIiacDQb5tusEhGFSBqH+vABDbBapjI9n1YOXBdr1z34XaNAMQtDcRQaQPDF9jdjpYazv2eUSzi2c5CLiDm5sxdJ7x3A59huQjagnVMawUjdWiMyivQrbQrGpOMIsZazxo6V6B02ECEae2ttloxNn3inwS3V
8UnQ80vgbuIr4Dl8oyZqYO0HjFrfVxWtvPVL9HzwbTGTyt/m2KhNEAGhNikoGm7TPKOin2Z8kFfV5P/3/onBdWBnkP2Vvwblr4n7oP4a+iaQ5QEHzDmP8TeM/O8ZHDGXUIrZl3vS5XeFOmzqJVTYits+iXTQTAFq/B4E3S0bioIwUO5qeBjpEiYITMs+aTTFI8LmSGSIFjZHorzFCu82Bdsf+yQuh1eQW2U37rckdkfounCHr0I+BOI+5Y4urfxuok0l8+kdCHIsM/xWjpP6BlL7Ot5xz4LsEZtXo35qFCdwH7yQGN8BR1eJmbml/PsKopFlBrSLZWf8jzIrGD6EBNeAUDwLvfJqX3VDz9A5p/uTSxApn0n+9aiEzTwTlFCkWzFRNmJZBPbXQ+aFygY7c/SOx+677yPTr5p58oNn/vCUe5mKKzcNRVOafzRUO8eDo6bwB/yqe3C4VzCXN7S/DvkRzDxaX+4S+WzBPTbELIVEjq10E/ma0ZRLZk594bc++aaEfAinPh1z2S0iwEZF5d5Px+7D8t+D8t/ZT8d2wn1cP0FF+6j+gI9yJcsXMz7XHZNT17sTchCn47y7Po2tdEK9SPi9G2kCjXv9m2JyNrnb+QGhEco/6Rrg0I8EAe0VheA+c5bj5pQ1F7GySHoPnRKooYgc1VRF3uXc6lr6ZQ+9NzTqsNz5aQex0mFKYKc+Gu4KLlJSiilV4Ta6J8zizmCjunsmVb9Hpx792OVPvO87X3jxLx247D25+cjxS4laKu05Ax9t9nOcPpcyJ5G3MUu4i7k88P/7j7P6JX/d8kvdL2ulD+E48WA97eDb7nDv8Recuez4Ewlwi7NlYkDrPkY8PdBKRQd8GQgh6DCpdvTsKdSh4GdPhsuAK0LbRrWEKWXE
vbhkrSVc6kb3DSPaO1pLVZg28g7NJKb6dQ/9Bod96NQjv3rsz1wWiX2AXLuYn5HbhMQ7/oEnMd/J+padO4MhVVs2iuHQvL4IXfNX3XQPoKw8PC1amhyulYcbeniraJ1yuF4ebrFQWC6+boHf64rvV31vqpet+t7W26D6JXYX/lphbsiB1uaav4IWHHTTSzCkEKp+JPiV8gDLrd2j9eqAGXzqEuyrCAap0Rcb4a98K1M92PIevtXDeXRJtAdIGtCk97l4UUvCRQ0A1IGO95437hkcedhejwTXl7dYo/cb6Li153TFOrb5erojb//L4Ppu6DbLimcsK5XbSSddT8THxHVgzktHwWMCV7G/45immeqXUQK7s52baL+yAaKrqMgVAbhEdQKHMMKMU2SLtNs2BRerfvDrOr8vLlfEk35h6YpaefizncMzKx9920VH75a3Xfm7vzXX6yqVFf/FSN71tNv9q6QK4ZvKsesWPlL11u/LUsuyT4dhVGk+USnCWVLFiamFRZ9r6liF+qem02LDOXMxqGbLqrkYndPT5pxJF2N4p7uJDu/ugeHFdE1+zPCGg8Pb0K7nDPrVaiZDGysfAjmD4TWu1Y1lZOHDxDDDi5YSxROZrSHfKAPYc17jCuzPwvrg8CYc0LgcPe6cbwxFW646cmCN24E1/ob4aWs82FmW0U2ef3Hn51nc/2+rONICsvCcVRv/pKs2Hli14bkz2mWrZ7RrruqQNVAcxsVu4IT1OSvZm4331MZoH+jT//6paNHljvr13IRo5ONqcYiy856wpJhpIWNfNtrR3Mz5tBkmCIzNKSxzeO7Ze+0vKHUU0pzH9M+o1m0OPBfU51G2vmqpesL7aTLZT9MEqvKKg0GONfB89RgwlN6b06xlZtqIuNwi
KsET8oDcLO0KAo8hrpjhV+gt1UlX5stwHw6QV1XrY8aC6fhaLdQzosG9ndxdfTjX7OdX3SntMYpS3Yl5tjEbJFpsw0Wo00JygSZS1HBznyVde/q9P4MSyqRfQkkHplyMda8eMtwpwdc6PBJ7JxD6PVHAPX9EdPrsVSC+0Eql+gmmIdLJKMp/6+eWSjdNrWRbaS4X7btR+vbGMhQS68N+ZV4BrDW+WiPgO+77sBlJgsLoK7VksA0ri7KjCj0GEF5iC7aPvOpuMNyk6hXPh+7uiUD3BIXGn5pqHUaUN8RIU6T/6nWxt44fQqCxTHWJq1SXWFNdgslMW/FeojU2D/s66VqJEH6VvFF4WHSCFf1f+qry08GX+eHFb+ZoYV71sUtF6zAf8wl0+FapQNmlsoC+a8LwCKLZXDFE6mMWS3NOIdbDilzMzp04rIwJJXtYdELmFPadE0fy2mHwLc6g1m1Gqdfq/ftoFLfy/tq5Qjm+SRVKC1aBzfflNdGPVKmnK60m3RuXdUgiUw+TH7z6KS3Z5hsnpAHd2ipuM56iI8FJ6Yz9b/QpiO1Vej/VEcEJL0ayFqnabzGcgU9vk/u81gwaJSUYOzzb8C9xL/17w0JNRjVLK0QEzrti+9VIswXdP10sj7pI/dotT1li1SMV+G12KryWUups6OqwRY3dR8DgAesFMtD+lA9o/Q5O2bg+y76UmXUoCm70CkZHp6/ki9ht4bSHKh6iL5PXJiyPE0XzEl88UNTjZfdfHiGQwj8b93Bg74yAa6C1tJMECBxCY4cY07AvLkYhBDBwv0xbUQQFOB/qvS7492q97noyQMh6jV3UA9wbzMgRFQd401ECMWtVXGDv9TXoGwu4KEKZIajyuHIC1ivEipztvh7Yj7Ok2yW94gK9
7nVmPYNa9GzIndvSV2silrwHRapzjglM6fyEFstqye8kihVn83RLsL3IkDIfzi/5ci9kZqVbzPMU5DmtDmyVZ8jGvkjcCv4kJ2WAmhKJAuC8fDxvskEo/CiA4lgMD4zEMEcCNfzZRBeJWF9HanCKUp5RO7WeRvNH5f3cX7Crz0b5evvs9fq9no9Un/HYfEK/fhW3aOD0Ay67UexF3oiMUR0Xu7cCQcy+DZb/hrxtN6KVcgum9D97PWEKWZSdgLasVTFA7Eb7hxGNGyLd0El7NWD30LaG/Zn1/nSiSykYsLSoggXepjRGW3ObD8tDsr4MIOUEBUCxDu+dc/p8MupOnvOSXw6I8t7Ay6zN1yF79gVMWa8D52nSHbGMFqAZxTqt+5fPr8zXIXzuRhdkbHeZYJUY4AOa/gHSsJf5tyC6vCzen5Xp/93745reqMUbdRYyuKTS1W9wvvPXVuIRFzKB9jp1x/tXQcPxNoMtklZskw5ea7cwNZZQWaE75YcMSGCYBARtfr70xUYicVt+IrotcRGtyLPndYfP26r6uY15DhDN2AN8dVGOy8v2uCfuV1huXO9zgF+JUg3cg72AagC9Yd27yPs35DLZ8GM6J1vVDCDaMTFY3nfMiXbYn6JfCfILnGyX7jV3AepkK6bCU9SJdVqsGIJnxehIjn19YOzr5dinHHoKrv9Da+pMRUlR56bDEcrKfIpAs4Guq1o+po8dkQ8bu5j8n0Gzx/XoT9zYYKCxwerGnq+dRtuJiE+WvQHkSFpCWVdZnmoCDMLdkf3DGhlOo1noTHNLGvFXCcfp8wakHQd2voi0bc+kOI9U6ER2T7XwpwvZ6u31RUsWdNFkVJtStc+LqQoB5zWCRNSI5JRDvc0msP8CRTPjRB/IdUzcM/g8
YBY9j1wTDwSi5cO//5ffghNpK1EJjhmogHk8AfN0jU7RGB3SrZ23gyLtIPpIla4YHSQqvz0aMRMn3GyKvHalDylBy7uuh0SIT7JcIHH/k1vPhrzWw/452GIMY0oWd7nbIf0IVpztZBj+XC3bVhUa65Yda34TBggOVsWxly1+2BfPMY/wkmwu8LFEFlsHXlWwh/xN8AT9mPaPtvpHrf37pn0gym6JtXJ/mpwWOh+g0PxUt03aVBbgPReGzLhc/GwAxMduQ49VZ0xQ7ewvGa4Ctw3KDjzGYCFBP6V+NGvIRs9O26dQPbbb4yGg1oVoM8gYnZCz0KmQ4jfYF9jPGGyUAwCjaA3TIXk1o8t5k4lV5fykxl6r0OAimXdXEwgYRRebyqYNNquolS3qj+pAA2qroIl5vcywp8DbhVBcF5fegwV7g8Jdasp9rsAAkxqj3Aj59ALaMi/QkM8YiW1ekPEVCR0OvaQBRIUN+mdS/4gMzxl+bORqgwBdumnfYdZ7gi9vGzU9ySiG/zUo3G27d9H0HM/rWKMeaPeDTEFv2ueyaAuy9sPQfMUiF1P4HQmEAoa9MbBtt7ZpxsnGcio0/FRQQY1oU1thk4c8+XdTOXyz/cph83wl7Kop0SCW9a1AA9aNw9M6e2wHqOvqVZrvQhR+PvDX9q+ixGm4NvR6mYo1TgqqCv1J0ZBJCBB1CqQGZGWi86aBdZ6UsvJ23dSxoUK5Vm2w4S7kPqjXSiNfprfowuvVWLW7mYHdDXcmWhjunS9oRALwIZQpxhPtlJIxs0sAjVSFDQ5TUbm97PyowlT20RCNT4WTPdl4adlwDwZAXj63R9O82VvdqewbacewKqNs53WEkh32g2VUCWnI/Dz/MA3rgmnpqmli1WyRVWNP+98tbJx8
bqLqa6v7Evvaln1t2dUDDdOu1YpwoMI6lTvSAx8DzfRWDPIzMEPxo30etVn58BaPjYAJWJgSyEYGpXCK8AK5r+YTrSj3loQbw7KL7SeYrOBFiG4QxHDQDQJNeReSqevUP9C+bXLohwH03PXZTUyjkbWRVE6z2H6tqYF/yN142bek6/LFWRb0hFXCIsvTp2XqTZNnWwtE3GHu8n4v36f6RX8vz0P0WfZw3TQhnFci5ZjThpMGfaIA3vjrsc0wyEuWpJqasSUJC0durh0pXrfuR56ulBZnwnyKVNHWxMh5PVNkWBD/epQPJjOT8jv1tbrCJrY83sSjBm5bBlmBBjezTGxQ5Du0fBKW7BJ5rwDb7RtrChfzcKh/v+j/ftb/vT/U/Ip7oFiIxLnLaD3OqVDz6ID9zY+bgnRn8AmqH1vMcVnAp/h5U3DBzuBSJKiLLdrwZpcydBJkRQZSdFP3rUsJVGB3ut+wn1BrucWzEib4bGfVf7IJZYJy4qkQWbzvMPS0yIC9nFYY6GdiEu7KdLb2N1gAb5+LENZkT4kkgSUWQ7eClzGbByNBf2wiZOHnbZkuYQ2BW5PtDO7ngG3oNxiLXyQBi2eVlMf92SeR/I2Wb10/gLXNJHwQYLPwD4Fl9DlKEWv2TTVPC8DdP1EOAuz+snrux571OdGu3M1GTLDW+a+E3vBFo58n7fFMr9TvObSHv+rfITzvHfhA+9n+aQwnV7dmSUK8M3gk1BKaH/gJcdb/fTQsOzt2j4Q9exsShqS/r8N8nir1qyYphpt2GxbxAwFMSp189svNSrGCQOqCeaTlHgt69q4GLELaELFuwK9UeEmSgsnwHdimxOT7uh7Qs6O/t1Tn+ajRbMMYKaxk+rCvTlS8+ydrf9h7RfeDDwnLDUlD
l+P4SqQVi78APzP8FkU/mx/RHdGuKPhzpRwYJl4MPB/e51pah9yRPT22qOvBZlE9knkwsSGot8igohLRBiQJxYSBey2ZMa9SjlbT9dn3wIXD8VtnZDZOHLHvMgQLihWLj2m06snKa9f1KoxnpVzSrPs8yN7XZ10FCBQh4vrOaFBwjcO1wjduAD+LgivWygXuMOFc28PXkjFrksi6W0yL28y8miKoI/lj2fQjxdWjDVDxNmi2PDjEiH/f6tl/aKo3LNWSQKBUIPNAnc5MjFb6VDwOiAkpn9UNlKsMKmqwy7RKTB7rk72w7v4YtQ/KEU+fV8XQ0lQPVlwSaBvdtXgSLryHKksdOI8NfpIH5gHDBDHz1gdTV0Vx3GWG8ug00LgUz2mLCQkRt8uE2rwhpisx94v5EFMyme5huVvo3u/j93myyxQVGfKcn3qxZjX7fSrxmEk0fjYUxg+5sU81M9ioIJwn9JZIdVii2QeNGA+rgg+h5kv6mdxBCW1Au7jkvJNJTcd/vYxEQKFIK5CrcwIYnCGBxi7AYhPgGrnCE472PBUX+WelP0o7aK/2ZUDFYzCy8T4CSy2jcMqdli4P1isIik9bleafRHZSEEQmAuYdImp/iBoNrbrwj0PqbDccFMShezukcBjrA78nt9aekLGWR90X7F1qx+uxb+Vu+Eamo34iuHLgr6xffJxbHGbi8g1Zdp+8jTp6T37buJp1uDFxQgL3+v8FhmuXVSXi5OPSs79zn/6mtKl53LPH6vbPzQCSGqNAIcqZAvf9h3h2zlIf63Bn2Zkyfv4/3pyIxLhy4L5V+/xdM+LUVPNjs9GaNi3r0DwaRtY7C0TPgw03wcT/09nDRsRXdCTaU7GozlLhk3luoQlYLw1G8GVkvvztIhQFUivb
YjZ70CZ3NF6U/3AB6uCB+Cd/bs6ja0hnPXiwiG8GBzqy4MTgH82N/HOlfungS8d/WYsva6/UScvqqLz204Pn7R08j+sW6Rvl9EHeoqa5lufv0/7R8/e1A6Wj03m5xYzjdcav1jWW0zNB+9e/o/xhUik+QKvFn+gqyLktZmMh0mQBP23EOy7sJ11mrGp6pGWFW5nE2y8fTGZ5EssPQT1pcAqqEAvPBw5DKytXwlTV5dVnZZhGIup/1vHHMADX/zYSs3G9rKTlRZNK18bXAlwZtuNcM1cmNaNgkmUcKyv98zy+IvMx7SW5v3iLvzjLzhpWwqAH5H2IupD2ihQpb6otw1Rn9Sgmpcii/Qr3Kje6OTdE7pGNvzxYNHC4cQ2wIb2ErrFyybukwqtYX1aTvZ7FS3JPhBDyZE4L7mqUdNAk61wF3A0HXER4lKcm5mYGQZb6PSqG/G8Sk2yXQemqQc6PPKKZR/uonfL37MN+ShkMga/qIYkPdiHsOhvn4irij0jg2SZpuZUOlXun2C7KVDlO/YN7Ymu/374omYHq5OBogbWygXsWZn+qTCrIBgjse2t+XLmeSQIRa576dI/xVL62L43Tfcg9HCitLxHJgv1Kc8nJRiBSC5+jZzJXYc722jfXWK62JdtGA00UBZlW80zEl+MTmuw77iGyrlQjbRwNuY6gC9lGGInbRBACBcZtWzgkjXMroSNG9fPnJuTf581NZJwr2fd9arpXQT4kgj1y2xdcdNUSsBzYWx2W7W5C6FYEfwnj29/PsIFZ3QzVA5ogMR3Rpmk6nqA26J5HpY3pnjG2T+oYU7OK3sTTNIjAC0k0zEtJLswYu14fe8VjSvdXz5xMv5jRX6hrcEtFcaq6UgDVUlC5neqxlta+pdYmOzvg4lIc
s39mmG58RGsqEpZ2kEFloJJVW+7jzKanuC1k55XOH85WTQUmYk5qPYYIzlxpNOFVz56NUdp5VenqdC+4Ssv14NSbk39etCijtJQNc9Dta8sSxl/zWRyAfqa001w6BXgri504F9z0ArtGJlATZS+LsM94un0uD4oqk7npRb0HKsa+36RadAm9u/PI4BTZDiiN7FuhhnbvNQpWXTrWiR2CubNbSaWJQS1zbZc5YZQzRMzfaOYRRNxP/dHndm0Pj2P3FrX9rWWeC0eaoNU5+URADfdOXPxW9K37l4cM0/XsjrJk70BhsCNyvcYEhJOOJWIgCyhYcxh6l6dy3H3uvYZKtd3BFSsbiVfadP/h8szFAjtWhzovPysMM5vQV1MUFdYf5S3tjkEtzP/y1ffCDN3hv0rHl7qIsf/NMESCAK0YaeivxzSZAAawnH8v8K5EQ6rC6LUKMigoEs9d5qnltTeUmi+xt3DjIEFeqsRbdfdOdeGyFiSE8yPV/NsY6fe+HBkg/uVZRrXsSYj+LdDy7Au0ohAtjOyDxhfT6eyC3EeKYCCCWSwJLTnulKkX2f/2UKcGojWn5La/0q4cYl8N1bUM3/3w/ADgdwrIPW7kE97SiL3AGddiYlp9sDFkzCbpDoKZYeCvU9upMjGM/RUow6pSE61V5y3WbKTeS9+3/duftP8jwo/j3mnLaiKy8PJKFDOLrr7gq3Rcql7RLNtaKQRBEVbimUDDQe7Vi7h0iREfUy46WhfRKwN91gxgpR8zBZLckgkkS7gQaH6I7yTaOXX11rKaqYqAdRNfZVFXN0+o+XwYpAZr0bRkAr19oGCioKzsxSKlMxEKi3Jajat1ES16QPAa1/FjPlfoUfk7uI7PGPWTPWTUpLxWTjv2buN+705RcSbA
YgDk9bMgl34Yt3hIlsZtv4tPIDTYwZSSleai5yfIu2FJSmirsIeYrMF25h3AiHS//2bsXyuApjbr3f3+m+G3113q7rgUc3FlJV+coAIu09594E0mg82Lp8tKPCpLuS4rkZsaZYOhhQDJgB7YrPQfOUxV6Q8Ft42g/02LisYaBrzG68RMCWlIeMwKGhKiIxwD71bAkoqHBiVHrSQkZCc8YCg9ZB5cMZHX5MkDFl/oCUhkhHLIa16SsznrmWb+5Q8Y+y2wNOp5svdkzi6Wj9QzJ5mBefMJnFm22QshDdWshIuz8md4UZO5ayCkAfBL2U+nnycfwbWyA2g77oVybm0RlGmpm57rXwCt7NadLGCwOxzyEd2L3O4cTZ/INC6KR//x5zDq05C++nRVkfVhoXvDYwZ2nHTzpGIEjEOd4jgAw4h4Vjks0Wn3nmlYyosThPyGiG1sCjpa8aSP+ud3etnLlAWo0In7oUFOZaJniAimJKiBh0XE1AMQUz6AygWW9BdYP8QsSn/llP/Ztk+qCLQisSKaMOoAIIhQyBoYrT58jZn30WAtm3mQeVY1F9LPoftozVehpBUhK4sLvZCu5Yyd1tyTAZ0eIGZV+IaeB1zJvgSg8nJXZmil7rcIJJ0NhWHQD18Daw38ib5a03t3GqRXRiohREbTb2y6UdV7pFg2eWO+NHKhHtXg9kKE1JRpTn9kmPJiPLabewGQnxjf11yIbTlzZuU7vi3nLXfEfkJ3wyIeiP3H5ySpDBTMJggUIdkuha9Gs9Tmua0+g6ToIpQQWmHyQY0cf3DpuNdyd6t+xQOjgQdGq4M6ULVE/KiiNu7dL6wvh74o6k5sbwuzX0D8jCjlojlFlP67++gOOxhkBDRAs2VqHsg68vQiXluTnfAXFesD
T4u8F4NIFdnPaUHQtGcHQVXDuP7J9Y+VVj9MJ2DFxhZq2WREdWqKOo90z/71kAobqFttCGbFelWeB5pP8x4XsYV22Fdnq6jgsRijMrW1tV/zEyPYQPEiVedIMUKM/U9tZqGLVsla/GbGp0F1r/wo2X5RXTmNIp/piPf/yxD+SoA3xxuDwH4vlD17Xmvn8P2bzVndlk7r3O/v78jtlJHIqAhyCYflEvWvRFzF63yaEgu0CQoNJ+MiFh+sI3MjEI6yd8Qmo+fwAPI6kKbewj7QLNcMUr9b2BKyXtFmzkdDsaK45OreIIJf1H4ssj9PkkKPV1XzOYwpob3AeMYUGdQENny+U+425OGEqHEb8a1hf6Y7xFLnNW6cx/V0+zz66xG4Heb7NvL66pwPqgRDGp8FpS31Jzgm5V5fDmjIRmLo4KGDBk0t539XTXCV15TOksPTgouk1s+K5l6P7Uw0C/u2mrxxY444cUat8NTC+6JwXFinILF89nriGIkVC1yUxSoBSrZd2YWaZK0GVYGOsKdrChd9ahLteI1gZRoOjeytoVIpPJ8tYcSL8U2fOxChoIG3LJJVUwrfVA7xUfJvdooTLCgPrcpwiZVeM81uCU2yXBW8y4r/gUi+tI/KiVqkvfSIoKZKtC5p+AHNyNnKykY4tOQP/DAxq1GxH0VU47FLeFuG+vvWKZKqYoaIXJM+9huTazPX4tnr9dsp9s5WlsEYkWjcJmR+qt/b34C18rdkwBDTCvWm/S2dqjJNLzn3Rg3MMMrlQIv05c9WH3CnSj9RgnMTX0Mm55fXymb7apHNWfYK1fbFUFtclafkldgl9dwcgEk/5VbUlRMo8OHHGSi8Ts1o0TbjzaajmQM19erYJ5pZdnosvFBhMO1ARs8Ifd6o0RGz
J7wCQHzMvYEHHHDDnBDrSf1bu0JD6LL/KaPPCGfhS9Q4gZJul3YGjBNwB2RzdnejGdPtUgJ6EuGaN1llQrZcoWW6YI1Or2oTndIsKv2k5xSiFxXO3fAq5Rbb4VfdTNAtkDSZk/2kLCYgoozlA4b1AepXxNTp3nwA3Qh00w15kT/rmC9sHqYzQ/7BGuzK8e6zMB2KfMOxbuGzKSnLd6iHiekl8V6FUpEOcTleXFTp8NzWoC2y6mNFS0iuaNOJ0QHSwekCSRTDojisurd76ikyAYOLD+4lfJ+bOI2yTjW5ZxWtB8i+hb7PFrOxdDEn+2m9JLtMp7opJVR3xtza7Q6WSbhRUNiw9aJsdkcHQI5Sn6aOCSKqHsY5t/koc7JEH8t7yBY5dMJeXQzHgCE3h2Swh/NRVwPJWRGzfpChWtlwY91p4xKmNkYK9yiuCfNhde55pzOYV8fpqkAlvYLbJflYj8Ss6HSrU2JMwSmkhWMIjz6hLqXpfGSzOW5YOjS9f2KXsUSXjkVJsnk6sTNYCy2oudCdYEBloTspm9fuXvcZOHpl95lAIJEGldUEMBjTfM28R8Xoh68uJJ9zF7TOGJ9unicA1e6Oy0Xj+YUQk8/o0/E0uQ80MftacBh3wRKms66JeVjIpPRffZACmNmbjQVj0N4JjmZzi+n0TkufNDeb0SITowbAEZ8H02SGczvyuZvhtLWU9K2NwdpiyOdlabfrsOYteK2m8pxI6LKN/W6tO8REJTQuJXw0FAlkBcvl+VBu99O+GQP2uFjubXjNI68cWGXuc7t67pnXn7Cn0H9DMXp7aME9ElyXWx6VO072epREvQw43CE9snT7q5EqSpZr5kMTLKzebC7GhoDTr6QZOsE8LNnPXHojPj9zIjttf6dGsgpN
ws2j09IDyP9vE5i9aBPmQCZ9Xhzrdk8rL17ed4usy2uKCsLtnTSIXUqIaxTwYW0+dMMphFVZD5FDi+9rTXCPSgtH97JGq31aVvKV7ShfLye1OSP8woUBk53OLzjN26Bqr3aId8IKUCQ7DKd0yGm63fTadnVtiEkQ5R31yXXmyyWe8XRZ9PKxfzLcL2uJhyQt7a7DnMN8Cileo/7Hpihlm800jUP5u7+7LsvXMQzF+chJegyrtwGo6C6qjlBxGuaZiBT5095lRuVPB8tL1DvMrbWa+zoOXUcaoUUyvkGqAMTSW20m7NnuBdhlR7t1jze9HkPBYRidK6laNpvnFRm6NWZ67VZF21/VtRSjW4u2dO8+QK1nct+Mwnf9uUNG8ddEkE2jAy382sqBl9Id5xElZc+h/taAX1AByobwJ9NpYPYR+pmdW0ar6d2CIhNXIexU/Rheiakpy2lYaX/0EEARkz1hZ7BbkTGQk04n/zghZqowhi+jkZXiVmQbWFEdQAT2lpLOqAU9j+SoqJFk/0TqXfRIj36N89wyNRasoVsyv3GJ8vCviKNNV8ii6q2MIEHE6t+kYUbUxXp/EvOM5wl1gxv5CkoKD3BHMYbLmvpNABgueV61hWHle5ySXWQlB97yMVnXx8I5qLCVqMLQrSiW18AbpOSTUy2Z21as2gZnqjw9Y0t1ZcEHNysNIAiKB9Cv6QXMs4n5q9ep5MeNwSamiA62IPDN/vF9mlbpxmxP+rT2wJoTc/h5rajGZLKahu3yCCHkGCHkCd3pdMg5U0fc+x9Evu5Fft8dRuFGQ/XHy4ySRm1lUuluEYDzvowMAU6RhoCHE614q9rAjzdLSiiDjIeN2X9Jwo4HpIirKESgcYdUHaRxAehbMcuayGqQBQUHpIdB
KQNDSalgteE8oioIDmA50h0Bs8B4d5QGtNhgqKftDsufHwQ9bxul+cjVS0S5rynoSNuLJqDOIxtnvIgvio5H1G1i3I2JVy3CRQUXhSk5dPnRbo8+6j/KwN0Dxj+qlt0xmvA7xMz8MCi946hk3KrnY1eQ/rqO57JeW/R6lsrL304+Og/G95IJVJ2zEXzfX/R/P4u/G3cGnzLKmn6/D8acwvFTRnY4hG+kt3fo8RMYsjZ9speojRe5ewxB5OxvZWqr8bt9fZYRoHnghNdlCJbLJNpRtPQXufFBx8SCmBpTS76DCeQQQoIgLRrOYwhgZO7JdQeLTkkiMAQ3Ulk82vC3Ahtz3pmTK4cA+orpudk0IQsRqV7LGHd3nc/3iPPWnLZCpgQexAssVJt1x/K1uZVrZB/O1+BTUz7ZbzcHk0AUt9sHeqRtGUuNjExMNaCUbUkBZLDLJDBziCQDeTKiRAe5/hnnVIrzukwlZCJkZbXwFpMyTt6Bv3KLae4ya/FJGkmVVHPiADDzlthHGJVpqA5fS10bl+JzWkakzsSalHd0OBzto7mAiiLRtP5R9V1kHnkvRa23rg9A3XRTBZ1uKCPUMAygLcEaZExg9rGqjw6ORt9r3yAgsRra47hN4D5FNqzE3bwSA2k6cbWdwX75E+0KrpYXBJUWnLz4NNpDjQF7dp8caMAH3Nhint1tac+iQ1rczZ2hk4DPQ0GChxmB4oJt5zgNu0wjPEhhZjFj6N5iFpe0Cq+lq39YS/aHEYvC8mvljc3m2UUkahooOwFfe4HCT01qQYDGm8O85SUBUZuw/EPPjku9N50J7Gvrah8alLvHWIEbNeKfQyhsZRgJOfhYXowiDOHzM3y6iSgDzYyq3yV4b5Egp/tBd4xcDB0UcwzAdJfI
nEW/xGxGbqgHIb/2LbFWxk6XgUoQ1UQVu4ZH+etn66YoYUX3gEKK+RQR4Zh2yJi31WUtirSIR2aiTeoLjeufjXpwVLHOR/SgJyKQd86H9EWMp+xQ/8d2ehNLduWCDhk0otsWzUfm4EiloUC27QdBMJs+orl2cDy/2RR1puDAuNVkxIWhKDCBisbJvM2MRASKUfIhq66G6lXrPXI0hRSh0yJ1AckD3AYIl1RX3PyYGXpIEQpZdT6lLLPcK2w1LWqahqBxgMEkhDkiEFpljMHe2LZvqc0OxCy5YvsalKe6Pg1PPhbddthUnrZKBj4sx91SXsA8EI1qAp0OrqO6vbWOyt22XBUvMrhbAcurE2aFUeAp+LlQX8vOn5bBavlyhBARqJKgxZ2KlXuP0kjmyEXR+M3A1U/78ybTWouQPC6s2nljXTlbOqq2bAOyUd4pK/BXVpZ/Oq5eTRSq2bxzYAnWkl1Etq/OAQx+W/3gWlSeIeRPmjnOScsQYg2lx6NVsc4oBhF1Hb48Q4cPpViX7SU1SKhmfahGfug2E2uzNPJHSESJObuBgHslY/eGnoaioI4Q9yG3dmG9QxhyJYcrTayvjRP4d9NEt61rTiRtGxF4T3TDXJP2knZmh75A9m0lQGdVaNl24G5TiCl4wN3Ha3lzxATqDCf1pNgCzO2PNAmmfwdNBNigMg7qiddO8LCoWm8RDJppiLqp/dh7EeXEYffGN8akdI76svMAnGQRH8xFjcI2udgNX8frr++Vm5Y8hQnYdWJS6gB6iUlRI3d8+X59QcRcsMtgSeN+9mimq4lLron8tTY8K8vuOrcMc7DlXm0WJ2o5+rUCvKS3MA9Pq+zLBqa+inefFTFFMZzXRfp4AENKRX8oV/DKRAGx8og5OAHAkOh3
l4l8Sx3GPTZGWg8N7DnS1yEoX1rGL9UWmt4qO11BiFEtkPmt+htt0V9r3oXZBFkVswt0/7XV/tsq99+EFH0MZHaz3GJX7eBPoPQ7cbGmpEah3lHzmeDYJpmTVetHbzRjT+MzRer5S5qaEtBh0J0p6dg3Qr+BIT/dPfVtWiKYVdgzG+jUhyhF4Nl/TV1BP/NUOU6anpXvPLEfLkBvmcJR3MGAAP+rgBNszLe4Q41Dd1SF9vdZ5gyARKri0QjTRC0CXsr8NiVtwz/Rzx8zFZ071aR/OS439lBcpqobrMXyd6K/YHeIUegYawpNzdPcxco6tIicIvvRUJ5z/DVhHk/Ya/n6/YwT0hIk+Zjm7VqYnkm5phubZVrwtolrAIXAhUstAhQm+KazaAwlVqjGGsWqGHORaL/SqaBxJMnoLtnl5AVH3WsbMLJcXbFpUTtPdj5kHBZrtdpprRySBoNUsAXTIh/qQcjVYeGJvrOdSzIblDr2+iLDrphWm1nK2NGMcZdpP0RlgSm65LL9EydvzcNjvNeqTayunM515R2S7VPJf9aI7scq5DV8BLRyBYchAXbcg6s5TzgT0qfNXcxc67cwJglk8oZtvuEwC5xl7WdaDYKpW8DlEiwWnoHRnlbSzbozefuQQ8gq3zuR15ZQQfJSkRvwB2jVozwDVwzD7zRcHVxhWq38JfD8sPsL4FWT+1KUW3+WNABwTQ23W/1WGr6yXyWQePVcK88dWQJvpYu1TJHzb9il5W2APheDqQ9YHedbTCDJE8088V9Jq6TuZF1JVldS5uuGI6/YKJZz5hdSylRKWUiz1DtrTG5KuAoIHAFBJtbIIl5Jo2Kr5npd+TxauhkiQxWbZku1v1be6mc562RuKdxIbP8IAXAeqtvvNMspDIT9
ZaJXjHCtSUuartUjQ1Xasx+KsCnIevQU5HpqQuGM30igpA7CFvISZ5ZvKcbpDry5mDjgcauSWU00q53jUE09xy5ua6oW8Pn+9rxTLhrPugNMAJ/tJv4sTVJry6UEqSuXDfp0DTFlpc+YipjaP0ggX+UmzOTJ1/9foinkF+TrXzqxykMragj0IrZRziguuEZOW3fNUlsBsEWRO8aXj5/eQPPTzDAx7IYJvmdSqpIwqRZLyKOBjl51l4Frmfy/5EuxzY/pl6w/kPBSeuyd53nYeFNKC6OLL/DoUEZRBmI3vMhSkeU58nsoSy6THaDgTGr+KNyEX+I+GakZFeVkSgGnSG58boPGXTYE2caKQBioaih/ZGbRz5ZYXqGWNwLF/LnZTYobZ/WhxmcbazZoN8Y+dQ7mNvSGzUynRAZO6OH4tTmaHBq4b+zMI8AXoQB3xJmKr3qDC7SyS1p5qQkHwFsNFAaFbfZ1objPb38BnrGLzoE1esBom6erNk/CZYOywin9o8khoe+nlr4M3DtHjzKfin4dnzJitatkS/z5rlFiuJ/HfNUa0a7HcPt5ZArBuPa4vpzySs6+T9HENA8+PlTRhjBTPe4pvuey/U/OXEW1WzNQcpPdoJQqBpvx7vnzQ7ylPa2cUphA4zNHGD8MPLPiang1GZ1r274JoceQLzOk8jB7KNQ6vmnNq1XcNvUhNtmTxIhgagzHOr1SAdBIi9y3MLXs4C98kgrzgur2jgxYti0KFK0aUMA0e0voK5bhhF6JF+Sfw4gEN6k2mR6Yuu1bZVtq1bK++6iFqLZoWO8w7Xg9d0E8h9mf+1mB1aCzkIZkig72sEyX42HqaKqpaVNTQ6dW1s89FCh+tO3J7fcj3M+NRR65CoUOh3kMPJTYjyvECqR7
MSr/MQhCRVn4qdWrV1n4IvdZv3w/o8vXL+pVy3dhfblyP+OznqdZEl6Vcm8KPmQ0FeSsLDo+GgpxZUUXdaXAxtHHwpFmUDLi0UiC5wHpg+7O52nh6l66bSOf3tdxkZbU6ZoguI91r021onovhCB/wno8+kOsfizsddvAWq4erpp71aLCULwzYxhXvW1fMbrCK1TzyMNalGk0YTl2rNBmfbaWbNvnagSAMeVzxlAtSGYDyvi6/6mZgjBDQw4lJ+Y/+SBDqAD8H466HnsbAMQKyCydp58iBd3mF53YdV+0pIi3SicTidrG4jr7kWh9hVf9HzhG7kdvQEqtIqDVZcGW4G71nvv8pwL7W0bTqN/8BgPJaXJlJnCPyG/8Hrj3+p9omOk3VlqR9+lfSu6lLVzoRV3dZPGsaHIRa4LVMZlUybiJaDYsZZmVlm6eK9GKywTbSHOyfFGPMt6TzoQOB27C1a0iZnn82FuF/lZwBZa3Cv2tnNLDmLjEiQ8XhsLAgJ3W0V++eRZbn/1KBA/icMbX0UQ3JpTLHDozHa1fNofpsz0eVvTB41TckP7ZbZ+LR/+T/Z/StwjdpgXR/mpr1iRpGCb835p4zer/GZJshO51qCJN16yJ6KnqzLVR7nqnmWsjPnRCjKoON4ZuG/euq8LBlLtQ0yatu9vMM2WkvSkArTX1/BGtnQZ8S4sRHRB2G8bMyDQQ2C+ZotFOddMJ3ZHqGDLVxRKdFXHf8Gox5P89KA6uSFQ878m4B45GrapZgJln3P0grGmNyaWelwzofEpxmbgzyKcmjk/kSbnKonQomVWyJrLP9q/HPg0r9IzBXjfhYRjsraF89uVzMSE+1tMr8QwfFNJCBRQ5o93vLNvtts4pOZbpl2uUFtNAG9PBVvqMdt9G
mFReYGuv2edqOK3VmlCQCPhngH40xfRpmfuPPUBMRntnLdNAnS0oUXYz7iNjSiM6UsdsqGj56IqsYACu4V8faVhM3WrbO0lo5DYiCfVONcCB+cLUsjMGgSWQwxpU40+SwqXVybRRyWJ7DB75TtFHjQlKR5JmjlLMqfEwjLb6Aq96z+tprGfBt1Z3DBpfRsHRzVprM/fIQ3JKkclJa/TiEh+KZ7fWrPbJElbqzaYoc6KCInUfMPPSZbvnkQYbElJfVKYMmWfjWkb/AVbDs9wzAMqvcR/E6DInbFy7AsnkQzqBbjegSka349rnzum66bBn5Uext9N5Cs7xnkLL2x68c7guzjQ5DSbcN37I4KvXzuzfh60h36GbZdK1Ocw/LNAqGeVWm1OPeZjtljrrQg1q4nw/K760qTzd+OnekV1bnbNa+eBn6algiVVzbLam0cHHCx9ZDPpFLHU9abzVImpPBwUfpF3TAlg/21dy3igmxxtHu8UIDXrm7cbzvkE26OQP7bQz9k8BonFJdMYUkx619exl12r5MKeX6uHlb8fdewBljWkXIlMGfhgoCq+QPnz1fUZdgdKPbHWHSBAd7Xd5I77XbrxArpRQcxOomiqxS9yFjqhMQFn7ZZ95z5ujvuK9v2OYwX7uzXHrHzL/1WZaBhMXVp6DQJDOhViBEs4xXdticVeYDO05cmdXqlFZ7SX/u2lJla7+pJa7P0hnStXtOoCZymRMBPC08PGhu5ghBMyHW5/jhQQb2bXewJEJg1mOrCi7ejSlw3hfyOqm3tWfIvJiVFX3AFMuZ42NP+M4cfmQr9Libhr2hatKl4b9UOZBX2uYB/CAqvy5WnalBgNzDeUd4a+MG1dnJLglwgWET5pVHK1xRGOQe+QDUONFG+oQnUYN
fZl4scgmZpdgDs/mbaaALU0w/E9Sdhnbj7Xdn34D5nW2NKFFPw98HhjSF2GHitqmXPqq1uIq1Mm8kfNi+txpkTfbYStVBkY9GYrfV3FDaLPnnjzbTvE+zbYZ2H8TtfRq7otfMFTnpSl13QJm2yjnNvZU1kr8JMUE/tbn4aTcs3Ce+yflSpb3d089deSGxW2af+Cfp3XsLboNWvbf67Yo12UqPXBoAKKICSwdHNMEh5JVp/Ta6zDkXWL0BBj7OGcC4VS4l2hUkZ5PmGHmhIuKoQjb8lYfzhRmmr6A2XZtPYtPSuRAoj95QakIgofUUVoeAsLQdgQ2+4cm9dAkyko2BSOIhfDTKHgH+Em2TMQN+LmzM+ho+Y481/5rna3zrirkCbsvBR4wZdzX801SYDFV23MCgkmVc8Y9+UWKdqRGiMxMqKeHOHdKg41QuhospCvdUC5FagSkAe1/5QQWOXPv6yN1o5MYtc0GiHbAD5Pyoa6clJq3om8GRzsyqkb0aMx3VDeDETtkntXebVScfuvjxt6AOUHz2+9871O9ppqS7MyN0nSaLaXu1WbGGWJhjJU9avTvWf/3jP/7Vv/77dgAvqiViYn764BMZon7G/nwiGEqwW2hTNsf+N7BYhOB/3ok5copt/nto9AdS+agTstAS/n8tBxcRtxsBtstBuRbQ15QUxK/X8xQ5vBdUwSorhPJoMR9qGzDjcBm3SPgf19/bMy2Y1USWLQ5qb9r0paKnOPYA9ztEM83cO8kZdBfPFuTrOpIkCB3UZBBnWBwCzR0eCHlpas+odV0N7y72o51ex6vFvWIOwqJpo8ByByX4YQ0Ns3O2a90MasNfJvpMS95Y687Lsp3dw1Bb1LNMiD+aXGBJj8DKC+/QItSA2LTr4v6BskF
6Md1Ho0U0S7Z84d8MgQxjehRnyxGiRSA/Msqtkg/ZMR6LqfDW/d+bsBxN/JM54N9e6YZ6AmcBlrm0mRVrkIgDHlHHKK0Q/ZzoUcnInbwGWNfVOquTIDdFMCrg70M2orW0VZnEvJw4Oyan0EBsFBy+/Y6Nq8BXEM040qMn8kJtmlzKzZvQb1qV9CQoTFIUAMOZqwRG8Ppk+Tr5fnnYhQE2t0Bjpd20KR+SqH3bCRBsPvUag1gxagGAN4hUYNrfADSARQquAOi1jEs9jGEiyCSL8Y3+WTQ8pAUasQtg/4d9g0C1hDn42IEaL42In8w+nnPThlU7eSZfVvGFxuyJ0ImVcR5Z7MpBjyDo7gk9hHCuMy7VedFrmFMRpSlAcH/18Gtc3BR0PATDy7UToSn0fx8bgIj6lMRVs1p6ajfiTWPrnVOkCcER2JTa1PwzpNI/CziCU6Axo2z+YhmxjTL3J58HS5eVzLHN0UDYWZAXatSb/MGjAzKewxJ0uTT72OfaW0KLqAODqWvQWWIHlAdoQZxBDEuxNM7auaJBs1T+R1gyu5vZfdBl8ukJu47f1vBb8Z9+p8D/khNsU6lu1vPymf9P6y9C5xdVXk2vtfa+9xmnzOzJpnAMBNkn22UQYJERYiAkjXNTLhEwFuV1u9X7Uf9+52JlhlTmv9nyEwkUAwoKFqBokwCGr6atLTeEAWCgFJEi4r9sKLirfVa8Y5yyf99nnftfc4JES/9e8mcfV/Xd73rvTxPk4JItwDNIorXX7bV6AvJYIytSQ1RrKpoq4bAMTKgrJ8YI0tkjCzhGLHFbKlxqOCPjOeCRDNL1Ig8wDEzHdIxMWLUnb1/T4SOrLEjGTuvI/TrsdJ/MBzzUG9nxzXHcMnpBcfB8lw3MaXeyclWU5OE
PQGGCFYgotCEZDdsAoDQ1BDVcCGE7XLchTYdJfh42W36imDuQI7/QHi8fJbtAntTQoDUchuE5xT0/2TyXasZRPRs+L/sRrDXnMZxpsQWMniuENExB9AOHe1y5mo9czW1c63EZyOphE35+wZUiNuVAQbmTQFYXubiHBdFbuicn4DrXhtSRZO2I7wHR0eqXU/JiMeuhuVUHOK0KHE2LO2SYJIQZHu0rXsn7B8UpJybJY6pJf0gbiI3CpLeuBgONqwXtdKnQErIASng2XoQ5VZRHJC46IoFvopA2nsh4S54LvZ2RhRsmASaA0x2Z659PWtOE4geVRrvPrYXj932HFLS9jxmZV/vmTZebumLS2B5AG7KQe6KtCtfGaWCXZnBQt27EByE3wehEZp5s0XB0OC+KtY5THyOhQK/aijsS4aOiLP80F0wBYwpcMyhk1tlfaiczz/Ji2RWH1rxTyGdggbPZIPH2huMX+6/8G2oYTdIfd4U8uHrisU6JC25Slqv0gFXghpToFLcS1zVOrSze5XwN48Kih5ZuyNNyQCtG+aN/wW3yZZ7P6ny9YlsSqSjm2E3x6ol+JOw+wdUg7bBlfOg6Trz5NJMsLQkzOehFLLczu7bt++Ns8i/j1OGQb5T3vzAv0X+6z8Ekzu3xyl7cRBR0hqoCmZ0xCBcZ1TXXETvXg+I3EX0LsVi8cwV4Zl3hHsvw72PPUvuvSzcG0K7YCktekgf3Yb2fQB67gIeegs+JzeEL/CWjfrSc+Tytc+Xqw/B4JB2zUJw9EKb71XpIEj9r3UKS5VplipshnrsimN3gBUPG4Gf0tFj/O5gx2R7F6YTbFq2mrCOPunbexQSNR0UUHv4VHAlgytKNh/uytq24+LRAM6vQsOKvgTTVrYM9jYY55Kg
xXAziCxTG7C8EDMEKMNEZNe6nFGoTd2CRNlS98I8ROwkCOZSflxQ2cLXoVLE9kkRy5C2dhnERt8gfAL4puNuC17NSjae8kWa8AnTo0LlMP7IK2hM97f/wCKlbqSBSIprJPs2966U8DCF5SiNOa21Tx371FHwAGNSrcHq2fOLVp3JS1GRL3xOTYbEyGmmzzNm3h/D8a35lOg2hBD6qxeMZtg39cBfsqAbJV320tdpdr+8x7079fsOm1WnMex79TLdNw4uJXcSgYDjWQJ307JW6/hNswox1MyJtO/eI+eRe6cRf1Rjgd+Kr20P+EIKwSjrQScYA+SmtQrcwsG0gosQ972Re38Ky0i4hcGdKoSMRnbSvnmsXas+r0yJCRift1bdrNeHBKPCuEm7fJqeGyDqAlYSdu12owgviLlEIw8VAJQ4YISsVt6fagxErvh0qWyiOTZ2Yx53MoUkhQb2p11wOKXd4bZRG/x8q02ghZr8VqQk4nhYM4P06XCU4CgpjibUkjGRxQErdmVxpTSOhOPSMhLTgaMUkTbYPPhrWLkkrVo89I2rj7Wr9Rfp5vnrTJhA+WsVjF584lXHR68qvlQaXHhEW0s70kCFk9VtvFwfWkrORxq+0/caU92/8Uc3iAqHYLnexrfqwGnCm23wp6aNv75o/FieQ/5vhQp3rZPbAtBZCZy1FbU1kuI4tHGlW/ty6kcaIAIDZZweHUbrhH2VrDQyCKWfQ955Fs/B8GwU8T9y/z4wlqZfTU0reMPrBdwaQB7nlQsqkQ0Rk+jHFGN+tWa5x4yiVhvcCJYNW8TVT47KWAyDwxDQzxVjw7j3EAo9bjdSGxbDCkc3ZXWDuhlMGA3mifjabFj0iUERPwk6VV5VjL8qQSsKHI5qqqGdZ7RssXEz
/kcm7Nwc9C/2Gw1hyn1AnRZGjbeYoKKXCHwGF4KTr0aW7lW0epCmsFJOUp3Sy7GBGXIva9cKxwedaGWDOLIfXn+RIZ6w+3PcztCQVTT8AH0BMaYap7Och6RR0JYg7k4PGkfSwy/EMdSg75tpeMrQrb/d0TSW9Za2i10co0Is/Cqi5d1N1BX3dMr3ldQnGjCzgXPPcCY7FhhuUUX2bhCYjexJDXrmZzciKA+Z5Q3/l8SMZ6OkimEtaiK8SlWNWsJ9P2dOvnt6e0gLXBUJ/z7bpnQcgZu7604OTYrA23Yr09yhY0lMcv9Dxn/gR9JH4xpOYfw70czuz+EFlHeCgr2uySJ15QqhQojsyxTzql6O1AnFSNK4aaaQICaWe+ijoheHtaa//RL/mQiso2g40K9wLITnGeemuO2VEIXEPsxi8hGQ/shdZKbag7wqmo/boO1Qh0ntyIx4o3UGYgU47DAFuv2fM+iqiax/EKX7hTs1rCSMmwqMJ0k24O5WonS+MGu618OYPOJvixgSHMsPUX387SB2jP2dEeMF6qTDTamMlu7ofzYBio9ITso8gn+bagoFkCbYQ1BIzRZEIyoCCQKrDfNKzIyUh+H0d5tCI5Ml+y9n1ZkDJ75yWf4/0r5fp9IDZgtpLhkfx2CmEHMJAUBAKGF4IK0mZiagmpM9hIbENQFsGBpINjilWVVZbzB7qphXLVapjA3H9+mhZ/KL+6zFpr7ICfqoVbjG7mZIZ4thdG1KQ++QvHgT50BNQUkvQubiyjCx7W+f2ERcSqRTumLCm0AwB28NEwkI+ZC6/xtrdt6KKP1LxikqzZwlqotfAY5CBr59lfyScn6CaC8bclsifb4WYRe90FgsoSmAj4oSRj3kTyhh+oyoZ3pGQeIR/8C4nTUm
PISNZnpEpGnTI7qgwmiMI9WzIqR5RBpvlL4vJg1qF9B5BPaOdapaJxpJFLKJ+iNOkJzVjOO4aqrVakX+x3CSE6eZpXRXNC3/vhWmoyREl8Q0Yxa7NNjOkCP9wlm6Gxfqug9PfGVdS2OrSqdjMyAj0hhqu8yG1dJVNRJWxS4g16uL+poC9C24kIjeDyHzUo0+KVBGRjQqoOInZjXQ2xRxVHYsDW0mqno6lGLul7vWmCnfI21bYGSGmF+LIALbZNQnYoKUcndCBdboNFMZFHnfJzOD1oAgo3Aex2nxQex7UqSy+Cg9mj2akOH61QBxL4Bm3ZewM/LvfkwK/5n3mNTtaOD+/0UwS8RbBiKuEOFA2fJqjUOmi6H4OeFOL36Odn8ud6cDm7ugjFyhAG70KsgOmmrRPxlsN9QaaaZEkw2Mm466ZhhJw1Qyw8ES6p7hgA6CkXWF5jeqWuQ8wci6kG3LwxkT6BdUk8+T4KtUJbc8FRcTZEL1ZHlWzpuQaJukrwxZ7LJHwTppe5e+gi6ggOHsTrPcTIf4bSvzja1vYZggXIF7XxHudkKkcmOFxg+/Sx6Bq2tCDt/0eHyCeQdOwAJzDlZIXgsgpavS/41em++daLDCIOzMMsQRn/4sRaI2TAdfFPl6MazvY6omj/BKiE1UuqdY7gsXyys5LTbKX3yB9OkYpBkjVy420xhnMsKvSohF/XNjE807diXXT11j43RnSCMX5SAjvqIZ0hcR6ipYqAjLSFhCd7lFBCDkQ7ROIwA1d9VOMQE3r/fmFs5pUtfXmt66KUoI9dEn/ke3Gygk8h1VRn72ToPYTi6+2IbJ1xdpxSZ5Tc87J2XVPw8fnh4n3ExFpBX5yOsd/wZ3TU1x1EW+n64RsRparpWtFYDyFvJHHQo6
WDJm7TGTShvWv/Xz2CMfUQaM/zGmCSV9F4eyT9b3AN3RL3NvFIKqNyD4PpBDBTRLLB5cO9LnacDXTQasxhWIh8JKjdOfDAQviJVXppdfKxnbG9N0ur9+MUMdlcfPaoh8d8Zr5C+q9avje2sl+/qNhrjfARY4kObG7uqS6Ba8uKLnKpqJcr8rCuPNTfdYoKaJwxbP/+sDkZxMCyqrQgfkm9wDA5xqXx5ID+bayyqemxv3RcufR6abTOC7QmRTgLRsZtpE3RLFWiKloWBzPFbVbMfwOQWkWMncvDJ5oNhaK2O8FKaEepQCvcconbhRlAWadOqKHF/ipdsSlCtBqms3racCu1PSm5ylFjJwNqly1O2U/XyE/e2udZRtgbujUoKcE1z0pUXD5MQCUHtXpaBIpPh0GoOUBHj2wAYm1bsxDRQarh+HCJkMlRA0LmLBz/uFy2RGysJQi0PcLI2CISdUV/8qQ4cQb+NvHwxshViiHnmr8d++U9dzpq4w6YGsAtIejIrEJnSWLs43aKg3s5cSJcNJFJ8X4TtAG97o7317rPGUTW5VPvk1RBR+M7BrhVGdaNz6UZian7ua4Ni+NoPAjjwS5YQ0JPKqd9zBV1VwT5r+jSlTPzTKvYtWntujTV3hAvTDbHCK7e1McHwptQzaMNy3YqqoTWWUR5TRuW6B4tIqfWdYIcN4ikDkGZPCMwioMznzevi5aTNTfg48+DLFkqpzvx35K7+gXgguXO4qTm/nmUtg3A4Rx+nr+UIKOlo47LjbXeGYVUwdX1J5vtcW9mDGWmtihw3rI/280mw3XG07xe2lUaUH8PZqaA5Y/JJg9FtR6mMAc8CnFGqb7Fd6y8rffsuJT3YLblgu9d1DoTtR/lpV/jpGQ8PTp5XiEQk+thDr
Oz+P3jwipPOkhyiPvK4DdX8Nk7uAZJlutRr2TgrQeqlXIBx9lGAJhTujK6gm7MlBle2mgcflAIiPNrnCaEsxLmaqitKz0o4woRQExG2EoheP58Bm6kAvK2f1lGbMKrhxytFHUp9jsuqkg6XTXWfGetQfBgcvGDUzJXRWJGoHKWddDGjVCEzmFbUwRj7pkAG8kj5kwuYCWvKzEbb97EAOcwwOjlmnxuljMZCOlQOMItwI0hLoVhtVZSdoQ56o9TxWBAcs2ArIAClKpyBgZqj0dYLFd4LpS8ytgaYeVCZZWnUQ8CfeBJNtuwC+0uBMSh+NQiaxDTejZ2uGQ+oDoS5GLBN3umr6Nxt2ZD7eUpLWlkt9O2gO/k3zfuu8zKz2MrCadNoHidCMAXIz5h++lD/GZSh+zhK+OVqXH4zCAWxmQINe6EUFlynS7TV5eyA7uAP3fzHA4PhbrhqPOf/M8fZQhqPs/DOnsiFfm1Y4yoFstJMfwoykbCg4Wmsl46uCNpHBVQ5WduSfiY77cMzbWnjNunxQVbghP7Bubra9JBsAO5yT48YMgxqWggI7pnliJKuRezMbR1pTIxtDSkwD8Bt1ZRQnQCL2b83sIFCQqkxtYL6PiBRGuAjMGRs7layedul4czIiNLK6W6VmsqZcyAkdhcHCW5pKU9vELSNkVSUZMMiiq/5EqVjWycEG+MZwWO/ksJe/0T03nHAdPQQpbivoMKnS9hYv6T5fPNrz/tHO/lf1XbL+LFE3WLa0VPqHsRtkFs2Bnm8QlQOvILcN64lckqQDyIEB/2CkUFhNWW7UYYu0r8gdp0g+pe7nXp4vLWr2BdtPIM9+cUd6QBQMhJ2zc6vadVkbBsHOCzQI9VKq0gGrGnToqmxL/QOPRe4N4BDOh+Xe
YaRkU17plz9m8hohVKqZg9W9zp+UgYOFyedPgR7mgU0TVJth9y7D0MQulfD7TEp2X9klf9DqG26wFIM3kCpTKv3FItee5KA1f1/UyYdpWZaDFZ18CcyHSEUexthT/zQKM+gNPBirebBUDjYCAxwHLTm4j/A/qUZmpc3ALQTi5JSVTvVpJN0VhZrJHYoF7mdUWzElqkebD9s0lH5QdPNqlvLfpQhhylpuA/PJNA1O1B73r1hm0UOyPWOaAQaLTMOZwcQaQuRYmZtbDfNF/JvIT7MEsSYJUFPhyq0ptnldw2HrmAyHaCRPDV7Weoih5o1Yv6U+30BGMLSlgWB7U8PXlw+1R5T7wcNX0KebS39EmgtCm+yY7rCX50OBnj2k0brX5QeLiE/bEyx/iCJv3QY3Lbr4VAhGpqqPeEOG0paff4NIyUgPsmUB2JoCImAHaB5yPsxX0QeL9XJpNgQoc5kTuZvKR+e8Oq6X4OVLaM2bylzgH251iStbXWuXtzI6hn06PQ6PLP7mzhN2cSmMTwYfIMbgoKygRmoB7uERGWduZdtReg5B75MBrATvQ9kh+Pgh2WD/9m+w5CRO8XuDTAwE7h2Ujc4ytLR4cXs5QlZA5mcsFrSeC8XSPyyfHVbmYG8BnUsv1nB2OHJkmLV5OKBxomwM+ZSHu+OlUIOia/rLB2QeLIe5clD65X+LJsqiSP9FwLdkEYd6t55owUH/nGy54oMHqAPKkKUy5g6ZQ4i9NJJ041IuGocE5hToNg/qNjrKoHtenRQwaCMFleUQro5h2VT3lwyJeVH6V3tb9ARXmjqA9jhalpUDZKig6VoqRUIw0EGEWwnBHksYPftPFS6c4wqbYLJl7vMIvhpPewjGhzHvxxCN5o4TUThWZqAvkSHh3M/k
ebnqnsVkh2Ragb/cK8Z8SKiQJhXFAjGgMmRk4GQH0fXoY/cJYELJqDi2r9FoAlqd6r5xiSZNw9T4DE2fUZHTxJuRYIfDqk8Q9zeSt4B/0MQEGtc7EOoZa4VHOJcQbj/S1n3cmJwb2ADhOIyx28R4GJWBPgL0CDbk0qyJlbuIGUWkgwIUDWVLkLGIM8uJ34QWxwLRmpKWd5peOUQeb6naSFG1oWxZJ3fIqkT8FANLhomMgsjeIQxKV8BfyKNLU4InaWnlo8/g6FnSHpKPDdF/SY74ZVDfpijA9VVDeEcSIETKV2kLq+9hCCQO0gzZcHskJb7pGHSlYycX9oqipMjO8v+D1GiF05GS0ULJ32q49NwUi6ijKbFd3K57Hrn27kS3WqXn6iAsOINqGjuILoJyeC2V4ZUGx5e8ZFgD7YazgwvXF+8awiAEilIKTZdm5mfkrazFGdBKw8DgoJDv/0MFqy7HxbCMC+JXSfdCGA6SkuCwVHHUp+UNFaK5IqhuKjtsrrgFrXUowf4ZnimaEnC1yalKcbBMJzHFwbL9GOsH/WGi/w+JYjoxZuf70lRbEFtV2e8lNo5gi24Fgnu3uwYz+UFJQZzUwnkKsBFK0LaaW8A27fHvvPuACEz/bxHC4qRJZYZksrYkCmOh+UaZKCgMH8t+w0uZfiWv+seaJ1AlXE/ctrqvDKRhHkOdbz8N0tAdK63MhuT41qbM0eiHaucdqrIQp5/OZgrkDq0DCvpDCyMf+R2Qp/kMvJYh0aMMq9axMJqlqWZarpMKyGhbN9s+OjsMPbRKiYWfRbHYPkpF4JHMZ5qdaj9bHl6eLW0vKwEChwhMMUrWwhpnM1G60cWHoWZDHDpZE0PiSUp+WN8S1Sssn4pxWorTI0txKvN1BZuMfBn4
tM6Co6BhEbZxRfZUd1lX+iWyLWk/RSM1n8OVuivYZceYuzOmkt6BNaRqgEL0yeose8LCXN77lQldC7AxFFHSkQU5fBG9j3TizN0mTwdoZ3Tm5+EY5b00YsuZz2HkOCy4R3aKK30SfBAu1CUiy1hPmTFD2cHoumfPwZgqWsqxUEdFp5BGLedoxVuqpD1KRtpeITUbVVjLkaw1l60Is7UUVyKXki3ZsZV+ySTSHHekk9z4tbh5XoUlV/aTDP0e9OPZU7KnSiGlMZ/tnt0+QuRqDeWczleqoJtwc3ALV6f40dlWIDtVJU5eINsS6R70YhV1GSQf0FN7JEQLEsLqgGn1SQiNK8b6sVJXjuzgALQ4CH/pU1COsjtlk+d+Rb2fXCehmTX6DcsWUpqGSm6x8fYxfBkyRaQQomPhS/657WfyO9qzYAmM8Ims1PfcnXHbsRLPDMVBPGn+3PH8mdLZ/aWRjn9WR6p6SCaXD5Hbj5Ftq98CPzkr7tQO1FXmekRjWIUOJmCl1uJQTpZDRdKoyEieZOI9XSdewln3NPbDsKiHy6QbpDUPVo24R2Iv7emPpEdiJweU2EspsWHqVHmM0S4bERGB8neZqClqTiwsUhzmR0LNXlEIlTDeQRYwyCi9zyOFMQMIVTPpdR6v4DoQRZEFi7X0xgqRPZfXShksQ+ApPTKYRQF7VXd9gF7tgih/Glr1aSje0WyTXYYG0p51o5ZN3IaFI1sp7+XCcb3eU3DLH/A2XToO0vYsV5og4Z+ijdIj/JZB+JWS7jnZc9gxaXbETNvF0A4ZptHfvVPFSDmC5GRcyltw+B0Ctzn2MUcb214h3zoEGlaSLWOqvSjRD76NhivRrcdxqkls56y1MjLlSGz1dHkxBbMV7PEj0GRHcBtBNTVl
t6MPfvvC9ZQuKxE66KkOU3+JAoBLC7rLpU2pUg7LC3IyNVvqh070Q1RJ9Uj8XR6iopcxmAZvWwXV+Td/O+9bemRy5zpMnwot+hlSBEXTp56by7JZoba6HErYcpzOlmMXMyJn4rAGymWmloymOh8PV4Puu7pEQdUD2O9okKd3Z1Wny7GRaHACDKojAEtGNBJ55hPYxGoBrl+hqxWfzBY8mPFGOXfYqeNzvTjsqcaWFmTCn7PqmUHbBmofjF34OghQ9OF4TE3JwZdAXNwurX1tmuwO+LAy2xWYXgf4trLjKq5FCDUOsFV3x9owmcKYJJrPQ/NQA+qU2xrTclfhhmmAtpU68vZHGcycE7NWemlGI8IYgh4YDiLG+SvtsMWSoEtREuI1od6oCL6h4l7ex0/tB/0QUndgIh/XrCUchZydnhcjiyarAOtqUG5jXFjCWKn9X8mdKN6a6CtlftyjRqfnBnrcLHHvAmRDEdwflzh9rEBMgCf64ZizWAmGLTRL76fUfwe/FRLc+N+FhYu2GZq3lFmVubRweBVp/VWFaUburMz5qpriq1kNsYNVacp5Np8ohamOEcRfJQh9G0MIIYxK6vB6QVQAd11vgpOZZKeMO1y+rgzTDwRDvWH6UIsb6nn9kElPKKIGcus/YNZliAtaN1tsmZZ33CMDaRFJFE6u4El5ywJ5G6MCbyhAMbNU/4eE7gMv9BGTmfz59dlxLVSeM/d29HQN+Bkh5srfF5grGt1AxI2QK3m0aTLBKsS+fezPZpW+GW2ffiTgVa3pdF38YCNnClwI81TcGVJGuEvTEJibeARw2FlFx5jWkxMl/nVUZlFr+DKgfOk5bQLnRXGbAKGnvwwvhAONX2RS4acNEOdYEK/IuDFhmzKbjkUFjEdJMH9k
4BvfZEKIVNmnZaseNZPHvnWa1k4aNt7otz5aGGJCAv3FNfp/EkIgabTQ6/0nouniHqf36OJJaMyLaxrKflSgz9X+C75Lq0y67mT1wGnyNDm2wy7XUSC4dLh7jKQHuWOy1/+234u7ja0ROgTu3/05euYKpD15xZ2FU/7oqOL32hAuNqH+QRotYxVggYSi+ERBJxOv15zlkSIgMVHmkURxCYFXQIen+0jcdyNjVBh7gv1NvD5kQDI8vRP4S6Let0TFW3pvVFpiqYb8e04kU2WeEfJjxLaa9yCPWj6NsB94rZsb/N630eHh3kJXf8C4ArmsbCMJhuWXT5dM5UjQgq/E+Dv0MRC4S4HCS9JHrG2WNt4StqoS/AGEU5hwX7TtEN2T5fVgh6hg4UIMab2TtxBaFRONXhO7NWF1BSnDolbeCH5Q+EiH8gEN6LOMGVGzfYLIDoL+MO2pcoRd2R4Erp3KvUFA0F/3XCJzVFLefyRwOZlDVJ/LGydELRzL272dyweOR90rSg5MbPE5sF9bQsLO6b0JWAhEt1dg60QTjpnuSNhvFxiZVvVHQnDxBztoCHtldAWO2WKnM6todEO7QG+h2EdyyIibQbvDIGLLpdam/28JammLlo+l2ab68rxLSJZ2OTveXUTgR3kSAEqYQ/PrgpWRsnOlZlG8/yhiUzJFOWBTKr+LvpED5lB69GWcqBAimCNA6GWQkAtHxlpLqZYSDQZc7Mp0q7GHxXtsFsbbXTrClGSVr6IrOS2GLBfgJhWengcZVBsKEGsB4m4BYoadTZVrZh5RRyWqGyPEkjL2rxH5S+5E66THRNrG0QrKHsSm/brG2XREXP8oUYbOufId/trngYOhECmPm9jOJ5uLmaHPSjW2Pf91ebxb6RpYwm3P3zDj
v1OjtrqcuVhRyW0X+32Xf/+BGDA4ESjZ6pPRS+C3u0mhjdZcumZnFt/Ig4Vtz/TXLrarzuY1tIkqdUz8FfF92d1ohyPlFZWAihRFr4Zo6R4la5zFwJObAhbiazRhKnGfaKSB/hJBqlEq35Ct0I6s+j9btMZbZl3NuE1jof6ZSQej0ECYelG6RoW+6sjLECp6KgcpXfXWfaDhvhfgUxmHOKObRSe66Lw7EbKtrplYU+ljVtfie6OZ3BS8QCK93FcqnF1d9IA6S9OmDHKIlMlmpzRxrJ8BK+xLj8qrLFJVnX8Mp/LfulNVeHcyOLEi7J1LEodeNbzCqIzNbasERus1Ie1kjSZZq0drNK91tRytBtHIrT8iGXbEgBzN8T6WMv0/bzf0+Tta+VczpYCBOxHur5WTAvcDHXPxKkOUsOJ+d4tRHamizFvzjLVA9JpFA7nDM30cl909VpGLWFN3MlxKcCu7hbrCMXHVJvExRc4/G2vme0e1YQiG/AW5of/W7Yl/BpG5/bv+XdXhbTEQHU5P1gQmFeOvezvm1TAGxsmy0Og08+OIWEnZe//5Dev+AV93cTnSr320Cr0ay4UmxCfHEZlQBxmgLvFx+K6iuogFOlbCWGSq1VcwRg6XkXQsgrhG3TkaBIV4eKsskL08EYj+JjivhgPJY9eV+z1EJxVxog+fdFw8oamPI4XOhzZGR9c1Ga1nm0cUi8o6rm9W4UE5HWona6hoiKhHWBfKtpQxN/UONHfOCAIVMDrJIqvN9kJIdEWbmUS6Ze24eJWW83E5+tFtCC0O7MTAz4uwr/T1mZzBx4mmhAIWe6R8Dv+5ai9DkuMCLgePZbb/QavqB+Na/iHWJekyG8KhMBsusWxUuw2YYXfJdxbwIyJeDzkwpU6PYr14
2HT8r5oY5CFibIL5K8zgqnGzZ7NqCFXuCRxTNjo8fN1/QLVbXZK5MFzBrww5KLWpHtzlLDzyfjzCyQY4C4izKsOVc/DbYqPEuy58N+aqN+Ei+CwJ67Q3OoPjH/e8nfeoxb2a6kl5yy/vl+ecl3l3ixkLgIaos/uPmMoQxyIpZGttzj1EzKK5omIYxeFIwb1ibOOWFZDPMXOCEDTQJCBFxAntwoS2xLbV/mmT1CPWJNPLmBZcT28yWNwWs7BCoVOuzhhsbi/JUNBj7RX4K4+9IysgC4+mKccvZP47ZC0Zpn/NP/p16/7N+B/+DCITBzcHnNdLMoBCfr1S/DbyO6NGfXWWS8NB6yB7vQ3I4ZdkRG9/0zfwQgihhUSDli7L4HqV8mJz+tyA/+3ajDCJpkrY8eVk3Kq6zzOOkBMmZl7b5+L0uyEWNRA8A2lQnsc+BhzbmV0ZmbyOvkXr1hU1wyrJbbPj7gBRk+zXQZYlL+y0B6RREjxT1VDcKh5VWF8+U+czzGhMNXUS5Ws35DEkpxH/CypqNaufOu5bMs1f516U41J1JhsYz6sK5N842lQJrjMWIp41tvhv6pryLPcyHge+0/GSxLkTBQqwiBsjDfokryeUtZ8VfaeRJprn/CD4GxfsOu7lJ6OXzcFH2tRwdV/1D5T9rTGSyqLigzUM0ClSABCZUJmO2DzBoivHJmdDS/syWsVfdyktlCSIYJ4aoC0R6NLAql3NBjphMiEUD0xPMwzTSbOBlVGUG2CjRYH9VEp32F+Jnt6miVheNCNvqPvaaYSOrJ8x27LwCSIKR06O54hZRaqVbNw8UoPxRulrmIaozYR+Cq1u9291kXUI4GyUT+GZ2kxWKx4suiLdaXqj5wsl3G+7nA1pIj+Pvdb2Z7YLdRNm
BeO3j8iJ7SP+5q9gMn3mQUwm2qJtAG0OxoDLLg8dovp80324itcN+FveDJ3g/+qDcqIdcWnF5v1LD2J1LSPzRZ/D+viBuipjkTsyfafVQkPHisPYCQyUugtFgHsRqBq0OLeFl3RlS/JkqkD2Yg7TfAGpfzZXKPe6gHIQ4iYTd7GVzWd4IGjAwHg4zj8C/proOIg2el06yg8cuTfVi1sWzBzuQJhlkfMP1rITzNN1G7Tcu0Deg2F8tJkA5yEzs/3TO1xh8TJD+sITzETfQ2ime8Mg/1EwAzkFlTeaAGBk9otaOV+w9Pp0vRIgYjuXEBueIoDA8HL1VA0OxRo1GzCpfXPGm3MRxEqYio7KnNv3Vtwzjo8OVtezKDwdtg/+cUrOmSWnjou0qBKIHka/k5n0zSAT0O6W+R2orbsIWCn4dXw0Bjl3EKkX5R0k1V0ZEVlD/h6SEjNeBMj2WJQ9uyUg2/qTZgPwwhOxpQ38NY1aZGycVOuVKhN0DdhZRWPbOLdblJQaz1nNAa9v1Gtu4xwv4oGJCKwAo7A1LzwuckieQ+ecyyNsjM/Ve0FX8SyRWPJPPOkuxF87OXrhNvxIJusXbtvW//E9k9mF2+Q5qXx8BNp3cvWFyPR5PD5/ckIeQ9LPo7Xz5RWa//Pw0Pn6FnnZReGE/B69SO/D+YmL+Lj8Wn3Rtm14eZxOmnaihFPQQT4HZql4VaS7SWVyr7wE/SINzSyrysv06BBooAforKG+vkqXh0yWEMb/gNFMd1mwHzDpO1KTYmTurevQRAueNAuCA+rTySwdK2My5GUtddPlzwXT8zvj7yhtDwVN2j8DnOKFSk9l/n6KoMgfQ5LVYEFMA1MOPGY31bmNApGCytL5dm2y6Sbzqki1mihiCU9lJqBAcajl
dffP8hzSwlWLqXLmmbRNJpBZsoDWZ9uDAWCdK21MrU4TxG+o699myBdXsAG/cFk2C15zxP3Cu0LlrubtyUQ/qzPxOa911OY5aKOYWiKz1BZltskNGu/JQ1m8aqqrkIvmBtHLMbeZee1211kavxC3m9kgjTvYeQXot7rf883I7ZIq0jNzwKdl1Wpxn3dDvd1k+A10XHDjxNjBL5hZhibMzUlP1efyVtbEzqqvLYpQB8RghcUE+wkC2Mka27N6g3Cu2W40S0CvBr3CxVOHTVOQowSbZmVVzavo14byfTL82x3eZEJ6yy9src+yLKo8N9g90N4+8TWqg4/cD3piHNwM3L+BcSkqt9DoHPm2aTdShM0MMB8UCFJtNkNTru3V1c1FNPIh3fuDl4et45jyyibcD9CytDz4QmqahYD0HpqLBulfKhdcsG4ruK5VdgqLJ8D5N0hEFm/nQHg2nsfkrJ7T0Y0kiTouDI3ncKdJx87lZFSN/SEbRffIZDNwMSJ/P5JwkyEzeomsIHJHqubqOx8oGBLCRcOL/gfn20KoKtijWsBpFtDekk8vnm8DFnZTB6NfeHuhvWGp0H6DNWvEH+QHRDF7/vQ4J5sySWB+gMzxYdk031hXULfFBPPGP3h7UhpFaBGMOf4xQEVBcC+aolFyZTBgTq6WqRw2K1UFokRwuJ8A5yvAFW6sd8hgC0wZ+eANtP9cQppBrop1IkqRoHgFvq1wraQRWaV7mpVZpOl/SA7BLdyz6OIdI5MCW+AVtFHCZraI9lNUxRu3aUK6O8lXO3m0m0UlcIDRTSM+tO8r8OZdL2dG8QAZd/gFCgereU7W/W2dWdnYCIFMvubf9AC0JlabBtKa3/NlnAmP6BB0h0NY7K1Dr6qmx8DGmcCmbgOZBNMP
O9Qaifzkm6cA+7GlaXOIPWH2PsDQrLs8bocNdK9RApYc2WJg7Ow2TOZcGSFXXs7JhjlherXV10tlIz1pNe8KNrwEn88ruCQ31DbOkQqKnkjr01PALU/6HugbochHm0HoG2cAKCMzM7L/B/On/JArLjeMk8PRhD0GWUbJzDmdnKRAp413pLipVuzj2HihtFFR2lBSrBztAIypBY56CyxdmTxJkWunZNVQZFpDLFLTyhKv8UlRZhTJJy8c1+77fUt/I7CHMqLjDEiZVhJOrKhFEvZ+6lju1iLhpgbFyuudvPYba5GgFvV2onSlGI2QR/EeWqVoxcjpyUC9WCtc5bCAc2gG5CVSNaneo1JUsAUPFWrI/fX0w/bJ2t32lJhtnoQ2t09e2qqWFoq9tx1umznoxmBw5rEtjxMex+VxhcdJeVzlcaU8rvG4Wh7XeVwrjwd8AyewOR/vpGDv0h63fT2e9PV48jv0uO3r8cdiW5k3W7TlCOKtfEJFy8WqfaDlKt2Wq3Vy6J2ik6PlKmw54Od1W64W+jmG1SDZM7nPnM+cmZjgnaGSctGGi1l9snbhBchwVWOEXIp/86Wk75JorFu3mguoRiXh7ZZvr+x/X7ir0ndX9TfcVe27q/Yb7qr13VX/DXfVe+56VtSQy6J8y2WrlxsdpjChJuGBmLQY9cl9+6LzecJiECiHL+ZNXadNEiCBwrSp6LSp6LThAKg82bQpHBhOHRiXVGxTtkIa11JbERVAKCSx9tH6bGAPbEy7N5+l1EHyYHtYOUaqSluk+932IIwER8QTyGzjrwxGZ/4ahYhHsJiiL61uNzXPlITsq5A4Iyvt3oiqNzLVEKzs9z2+oz6rLBSjw7UoryMQH0OuCAWiFxG9P5y583bJYuiyyu7N2fDL
xnP81kiE5nADjxq92HbMAy1Ce3TPUWBlJKpERdkwCh5BAUNJBtjSiKlHvMygJsGOdmS61VgzID3W2Jx1/VVXJxgj16OsqSG4DSDIRQjQX0UtcZLJyTHb80UtBW15Z3WMZlISKiuEYIUAy1RcQDWWWertpFx1dyel8aZbV6Y/xZSD6/Ulo1w58R0l3K3u3prHDOpPCoL7pOPOyWmZ3z7apn7A3UYUsi0V50kDBhXdiH9HuaHJ4l15dSbHME1OHmfevPRRR4ub6DYj0s8nuzfTD5ElM/AniSAreO1qjMrJ6ulXgbRht/jtCVx2GHZ5gw+/PNEtmZYcoyuLX6SZwM3etH01BRLxVHrtGJtszmUmvRyE52qYmcC+NealrbsU30DtQ5WZHKgZValETf0wMo9QDd0rEVy3iqgcRdPUgAkNpJD9E+gCEe7WUkiERLNHG5PyEymfXlaB7UlKtErllmHfnCx6brqs5xzLsla2AfvfeeIB71x9gDuPGa4c4M5VuPMJZ1cO2yc8P4EvHdHnGjaFawKm90h0zLGuPzgNSi5+b4+Jk6LaZaQKZL0ALHKr8qryKtEYJLu2aF0GmztwOb9ze9IPS1rzP1Aduk4FvqIxfBXZyYTwsazeCYErx8i71Qte5p1glskWHUbREzp73GsBU2rHwivDxwp4y9sMhz6daLWhFFeL4tTUK4WvK0AXqikvKej0Ir8a24PIx1D6F96WIHu5QV/6aqaDY8o3MOarVD6UbDGrhlnhyZsSYesAG55sQV5LR5dXLKu+t8MtwffL29Jih6eTk7u54DzbdkHw6qX/nJh4XsGPLvh+7J4xFMABvmUQGoFsPdm6HIHg8YsuC1tPnT01letyXwU3WAWWln3VMX7bZWGvSXC89SWVZthllcAZ
Us7sTGUK08x/gq6vLGm0FfqOgTI9Mxcp7XgQ1kW9mbKhEqK+K8AoIEP4ymHqIRXEZFVb6GclCj8Gnpa+6tAAqLVBhd2lVeibxRoHC0we62QeKUFR7zLs9bsKvNrr5FGYst+LVpRNEmHusDPS9lzD/KF4LjhplmfmjEDotygPniIPtohDiGunoYruM0mzjJ3099+RlNysw2FNyuQd+rYT4VKyGmzmrqyO+Qf0diU1LO6/HmQdAdgAE0hGjQY54eI9Wp17UP1vwBZl6NKUo08i5MR9va7zFPu6waj4DdmQHlnGNtRzzFl+VA1FKCXMTSjXu+KxND1IwxjycAkxbSL00imRDrTV6UXy+0KqvySgfh4VrWCCY0gMy1hWJi2NZmZXJ9XBXIn81pXpOw2Ntl2yW2ofAXbYr4BJD0lMzXV0a2DhM7rAhl27SjF//10w552sKxqkOgJQKhqHkpyFKap7tspkdJbGpzgsGRH88ly84J7v4cH9HwGEpA4zd8DBSBR7WLOXyWC1kk2yUjcldAf2nk71aIJHEwHCt46v7DAl6Co/cHL/B2xwsK9Q+jFfH0q71mtmykbyglQ/FZ0KMLrwISBmqFOWEX3FDQz+CAXVG0+lnYSBVXqpp3giLiuIXFRPCVsa/bUCkQipBpAWvX6WQmrxhopP0/RrxsZbtOmSnNgndakEdJAqZZWu/kXHvExXfZEaL+GUghPMzgYs0oysIxnvdXKvngXnqLmQfOxJVhWtMIGsr6maMxR6FKpdjXi9kN06L7Pk5epuOG+Xps/zZcmuDnxhj2rUckWDNLQ3RkUJ6mpnCitZSzdZs6WYQKEVWCcayxXaWZ5AcMl2gnWzntBVyH8m36byZ7ofqOD1cvNQGuJcyivlhxmIertRLGd+VxTb
YzR3tVxlu8xrlWKVteQKrWi0m93YDTYDdhoDzRiyySiLVRwMeBm2IjN5pHZJyyc7BfczhousqPJ+SpRUnU9ASsEYx7IH4mXoAitKis1RmJmM/CNjqBrBioU/PzjfphMMs4a8AH6AoVd3tNfym06pqLjQhOk4iibF7dTuj4+c7nBEofFXz9PUHzmnkV0ZNZkhZQfdF/urC99jruQSvtIuLZEGhKHgEvws4IsrAfCHZNS6yZIvoQ9GqR+4R+sqitzhYNetqr5kCn2pERVnL+U0n/f3XJggL4FagHzRL8eN8wVYYuS3nCot/93FZtvs56qKGLUhEz6t01eVVCrVuAbvR71Zxx/b5BE8UkQtr4GrGWmjbol35wLUMaKThzjmKUANGe+ymBRs5izzQqKGUSiCsSiCuXUnaayjYvitDwSyjGgyM6Df0MAKou34MgyzjLaw/pmAfUeHACiDnEsmdM+2WDH6jPbCfXfT7v5fWLDw+2YGscewGtPbO9vrkA54bT34RXD3eaUinIxIgriN8euwrRoaz2MC9zSz+LkyXiGorqbIIhq/DOaD3aaSw1xFf7K/Anxhd+Z1oZxgZMmCpsNw2LxKzQf7CbZLhZ5lrk4YJ4qdSJvwcsyvhAjGSscSYD6bwSMKcJ9eB0DkHueqcV8s5fDbJ3Trh8JUQthclFcDvicsh7WNiKneiKCPKhJ1qn1jKtaJWUc6zYCIJvnTnJsNMJIwlswMVkC2a6pKB5cEegfDNNtYNWirrtsap33E+JW6n3/D7AlmoFnR5CvjH45gF/5qnCetigLIR0r6x1hFVWlS4hjPvyFnes8AXgB7v5Qpi2bBNg6txhC8o0bydRMYJRPGQ0Kq1Qpi2So5VaOpkHzF9ugtRFK8uT4nby5I25OyRPM6
LLvE7KGN4tlWXDZANchaOo0qQ9RkAyQzwgp7v2fVr8gmHkj51YFgYC1i0LIk/XLd1lUBeigiuJJ/qPAjgZSy7OoQLc7d/aRzkxqNVVPdta57M/6pF4pFiqSAiq50GYGaYU5QgJweh4zfPqhegqo7KW/6uyMZQXvk/ZXi/abwMhYLpTQjaA3ymsIUMcatCStbzd/x74ANv94gjhUN2tSiVLG5moANAVOqdLBUsEtKNIotPSo6tBVAJDP/EYRjuo8Emp+a/8RCnbysIslnIUJgxmkqY2WT3kg1KeLWhQPcGq77z36+9PLVeCDipqpUnCLjD0qVp7CGP8vbadejp7Q4MGn0uvTgmtknlfMXDUxn1Snl/JbJmtXd4YpkVNHZUeGk7xDaGxg1KxSAPFO4/jqU42rgATkqOjjAXe+jXo9mPz46mG0EmZUNZAP4u37cD52b1zOjxuD6X84gfeFoM8INHGNtlfSVsZBFztMT+/7p6uBsHBFP5MgUqG3Io91QkeE2YwKrX8heJ99oTS5k83lrl8KwnTq+uz2Yte4ISeyDL1Kqx6bc1rxwct9h2wirbuSDzY57rA7lwso1s7nIdq6QqVOmlLu+oSvj9tHQFRmzwWxW35DHu9st1gpKi3yR4ZURLd7r6RVn9QZo5GbsgPHkuj5o3APjK9ozKbeenw1u8fdovx0Wyd3zwC7eLts++ce/77Pqx/W/+oKGLYHjW4b/QDH8YVmCCBzABx4ty45S5SlkAgl+lJe9Pq1JFVSaUIDMbugEWPmCnF06PEul104wI5oVgD6Qf/yj/xFK8lUtia6bFB8j2ITM64dNUMgAYssdnkdEHiudVccxGRpg1aFPrwldZEEtsr0HK9MPJdbOVyB2FowGezV1y/+bGNmhhoyYZtMm
cbPZrDRr1WazLr8atKIZPzEzmAw0m1FTFxKIGn/v24pVTBoA0qBJjxE0OOzUGmEfP4IDAi9YKpoTiL4hBKCoHlXu5cp3Zlh29xdfCZ8+BuJu86Q5L0eAYmUr/sZHxKvzystbtayKC7JjPMauyWubwbgLabF1cv6CzSHFsYaNSeOsVl3R9SGtXjKeV3Qku20N4hVKd1U1PAjGeOve1NAFz+lvNUPKwh9oLGxQqrgzjcumSY6xdRljhvZu3g1E0n8WvVIRGenNld7a2ji2wM1IenbxK9Q0wIg0hNvGq+VPBaHQ8eQjGgKNs4jONyeYjM3GhkMOWlOVvSv6w9q3P0XjgSziyjJv13U/zPAHgwGVpFcEDXKV5q9Buw3UjQR3BAcyTAAxhDm8X5MGxeAW0wH+/FIa6UxnNxwK7E9L9QvLgvzulooxu6qeI0xg+3IW7mjjpGgp8l/p89UmJnzX9xM6wHRDEPIeOdLyyvpWMA71w7cU6yQMWlih1ummICOVM5YM+0JRJZqpEqDQpm5mVCN/IYuHbUHGBOCCh7jIBu6Ap3QgLVI8TjAIspemcGoq6DkB9/m6VqI80giAYeSAPcEwLOpSGSiR7mdj96Dt37Uk2K4YbFcaapweoYe0keo7sekj5W+CP8th1bYpK6gFPrVV0/ERTT4et0UUc9Dx+3ICRYuL/rLoL8S9WtrDy8KEglSkIG36OIw+tn/xGUWOZ6YUdD08KDvV7U59ugDygK91ulUNjogRmVeTRkoCgTedWyQta3FFyMugGU8ZG1zrLWimBS0+JlL+gM0V9zYXrZhm/84rdn3wxErjhV14rB4Nm75ChCfHGuKVbZFQjwHcG+nSN4AH1QVrIM5G8wQ+hEnz4nG1OGhkchan7+gG4JrytQyT7X9b
Xeq1ve4/+maj+tJjd5cxtzLml3SRWTNSCnUjbwPkPd45VuTHXvxpDbElhukS/0vEsCISyBSZe3/KLBqtYsRUU4CCINLS7sljilz6qbeeB0osd35jqszI7Clz0//4P4NB8O8/HSJ9m+nZskdWfw0jva0I2jxZnwNkIFofeIrhUyo8TKL679kcKHYqJS5wQU6Gkf0cZDrD3qS7rhHfSt+uUQUImYGw7+P01lXF3dOYjM5KyhMIeyszf7BNmu4aEZPeTKC8jlyghip2IwHOUHZ2VRWdiHmodfKKzEdSPpSjkYE7fn66VQlxgaerRB+Rp/z2T8CYc+i0/HPi9Jz8e0cEvlJpMFtWC+7hGW6pDHxaYT8FhxQDNqugk8K3oYqj6Sq9TSfycw9EuaIbyofd39Zp27iwMabnAn2AzIhgA89pT8yOJdeECQwiVGl1addZbILVE5Ao2OivyAwTmi4gcetKwsSDZyuEvwWrJAOnNPVB06UYToWdc1oYU6oRgqfSP6PBciaEKRVJxgyKzJRyTi4WMNjlfbHeF3fvi3ExDiDwIVjevbWRLo80TIVn45PH3RRdaPFMFo2nf9uyjRIHF5GrFd3WV5RRRU1A7qtGY85MOy63Ov4t/EFM3Yq/cKHuq/5e+jTGZTf5n1tfMYt9yoRdM3lF4nYHBo+Y8XfYIzUhI34oG4FXYyOtQ0dRQrm03mC5jN4Td3SZnZdVKlMeuNlxJPZZ7Ev9Q2+StZL5+AitOT76Ew3ZfZlqFtcZf8NldHbhY5e9U0boB41eOlten0K9sJBe2eSDW9++8NbBbVzaseW8Ida/N4a/28LfSyDTF/8GyQxD7pvFQdx7YIuDL14jXeedHtz2bhwM86CgrJD2OZHqRgKiKP9JGn384ntT9zajeSUy
Qj4kQ3lcWniig+nhVyBkNeu4tzTSkBBGVl3r1geu2Eyp72DmFEWN/B+y9foXOBMOD9ZyBTrQUe2Ymcg0cSRXu2/EuYY01ugf3D46Pe4uNeFBF2zgiq+hwZuR+3yimQNOM6JsQM2hVvxCt5OpWLwr1tB5qhmiK/nvfSZSHjBZzTFXv3W/qoNKGWXJPvrqsrnkHZei9x5/j6yW7uq4W3GlcnHXVsOeRZbr05SqQtPU7rmOsPCitZd8kZgmTPVVXGq7xt//iSTAJxp9DWCc58PpLH6h2guOhfuhHRFY1z8QroXtCyFDeIfBHYj9gMIoJ1eiiZPhmLcgbb4aLtJ8QG+Nf/sdEWOxpau4S8J9qTu8j0UAdVRsazb8pVKGq6kmyLxc1B8hjHLC3mPdhxCdID/v5U+Kq/vwM1Oz3oS9nxcG8PPjlmlV2UBnRlYp5N0dFd0Y2FsfhNQK5lsAFsnYgPJdkx37wzDRzhIGQH4jPSfB3zPG8+qeXAkd6Cjfs6WdFk5EDls6BVP3WilwcBbSIzusfNolpTojJz54adh07W4zb2MhPp1gsFX51dmDLbysCLLHvSNrbjlvcsHM7yoS+RZsead5sjvTrCk/a7o9iELc6T1WHdgP4m/1BPPh8PeDDHEMDEI12JDopGiEgENpxnVFAG2kb7jHdi16UR4X+2ZeeyAkZ96niObgragrD1f5vur+77uvfF8UwOPDCxmLH4r9LavC8Ebg1tUZsxU+pFbsG+0TRa4Pz+G+B6yO9LQd6wu/YzU28uMWrrFKilDA79SOtZfhwSXH2kssXRMyRjVcL0xQmbfvagAMQ0MdlW34JinYq9OQ3Utx5BarWEhWqdb4IROpin1q1/lcjpsy5kN2+HGXrMMWvl8pwxdtHgcFShOIjW6D
/Lv3Yu3+F012R3XvwrIY6EWkqJc1couJxbdcC9COCXujKSlOr7dFXnMxbDVXapi4uHSnYNV/mIrPz4x+/WcmfXZUqsDBCxlIfyL/uEPedw6YyzMR3RGU1MDXIm+Jkd0kZ5nXZPze67josz4f1N9amW9FG/x3qqJRyq+UagmM5wprIl04A3YaNGfgH4igBgD5oIjbGfOGrh5vpMPSmtLYpLu6nt2VSgOwTDUd8HYH0MH6bAmnep/68e8zgV8YainOf4dakHs0yS3DyBQKcc9AyYy9vKDpOSoaJhcX7d3u7wbwgEYWvGsglQMSHlV1+wJXxPmJuhMfqZqhfkCwsGG4x+Ap7lwZN5EPFqlzyHKkqjc56iZzwDLV8P8Ju6niF97x/QdiBPJZJWKzSpdcRDlqbEgRQVTxi29LpM39vFpegq6ZZoPEJonyZgD3GWlFAQ7MvQcwXMACQ5CQZpBVWBNlIzf+PR9i4jK1Y7ibpuScfEbBTY27xeAk9UkQrt7DZWGAatONQMQaCLuBir9KNvnJKaXJAKcOApsZmTjCiV9EM4MVAL+SdlHeMIMgKNi8T4RHoULqqkizmJv+hp+rgioqC8uyWznjnMbLZXXn45Dp7c5o1QLxSifX/FT8Kd8w/wb/NTM3e3wU9SGbDfij1sk/S9fNMrf0HlnzK87DMNXAXQ259uxAJ+5AvwmcWuMv+RJbDDarRtZah0ldbLjiQNJs/O3v47u0KqZMD29AfW4046IiwF1lKTXHlGj4UrM97iNG6RLJ44pNfuzeZcumpR8xD1hd9xqujAUkXMw4UBKr2r4Az9itYkJhFclI78Hgx8Co+xPX0Ye7u6pQuFIzYkHc9n4tsizD7mi0STULdMc/Bh88YCj0EoHc+TT7JO3pFFt2Sgzb
VuRv+Ak7ZP+OKL+mayPjFdNOO+0DnbOEhSq3yJhkqW5jEE/nbmikS4zZzDksushpIuX+1aZPCWE7YTJumlLGkcuMunb73ojTsl+CeNQ/p8kfd1sDmyj3CSlLC+7siMzsA1FxbeqJntam7tBoUAFHg6E31S11P0eyByBpEI2jAp6e/PG0pQ5WkVbDblM6WLpbI/eRKmFR3Iicnyq5huIVxS3yoiEMejuew3PAdfaF426ZyPrD/iqLZhUcUBTsTYWn9ncv8UFPUuJXqAHCgNncna5r18QGRfg6u+Ou5AJ0NmAkDKKxg4OQEaEIQVOui6PNFYaB2UyUugK9n36pm4ALejklT/JnM6PBTIm2vO3uIkwsGECw25hGoFOidbH0OBNKKRJhzpwzG/C6+GuFJnQwqJjurzjwisurOcp1I0J0iKkiX5NQXJqdBVuUO2SMd9VVfY3c903YIxwVybQheBXOBX4mmSqb0h0g+M4qk/uuAezGZsKJ94Q2wGer8QhnhPOrwnk+1bzIn41YkrHJ5oXK0pvFyjK5sAD4sKGOP0f2w+Bm+VwDFIf+TM0pDintfsL9ABAGwBpxo0VWIfGzmsHnqsHU3zdZTUP7qu47DBhCXiStxtVAVgiuvKpC2VQR/zOq4iHAEGLx0V5CLCgalc7OJIW9y3t/JsbS7Lj3rMA4zq0bl0ElTdQqxrVbLkdD3bgDi5nAIIP36gABdWhGgB4nP+TpMF7CsqhTHmsFwhq7rawKPxc7wORkbhNUlpM1pEA5siJ/NGBq+MzKEO1t1XVudbtg3UkETUODMj2LW6X/JEOiqPYMwRhQHLe2VONQblBg/NrkNtESBbJCqVSGSl0QF2bR4FPqi1njCiq/G9PBxs3AjE0cc4jR0og/d5oGMmz0Cw9W
Z3U2NnSFH4QPETYsRvL7Qc5jZ9wmzQyPYePYAysFvDExMEukTv7saRqa8BQsVg0acZ2KTa7Gm+iXgWzYrByP8msTwJeV+RcPnhPk00ORfo8K5IWEZIppZ7FzxL0T6bSnBMsq7sQrchlZr5KvX4gEkAejULJ14fs0uUfHxWcWd9zbd0dI4XHJWOrPLt5ZCfyaRE/Ep0ovDf18VMhrcnYhAFApmZ0SobmGCIRNLD1fV/pMgtR0Q9DuMGoCnFDFm8L4PaV9ryNPgVgB1oUQzNt7lsTBdWFdbOkOlQilMrSYtqVXkC1zmvwz8Pp2TLg1pPDh8ViBrgCW2ZEqDrxeSvsLI4p3x6+aY5wqH2xHIf5fuhpnGYikjKCujvYINHiIhHdJiEIfXzcuS0HPdIzc0+TeRDYcqZN/smgGsocR8lw75QUXG2s22y0YqCdit88t1JHxaB6rNT/LzeY82fWRv+C2CsGKlY9m8Q5EhZ8nZzUq9Ih4YtJshmtOfq46szgZwW0ZyfkomCmORDbQkXF98XlxPSBogFJBQ1SzNF2p9MyROyUASxn54GS85aMBG+3ek3Y+D641d2s1TY840M2//50P9t55kUEE5GbdSIaqhGaIX6QhA0bjHVEziDV4hSagStFemMVS2aG07xkbnolYf1hb9nsmkdaAWbu3Icl3q1YWlDrgWa0OEVr+QyAz/jdSbq12Xwx/v8+KyQtejLtD6fkrcn+hoX7S9u5PkFFqNxNbGCUC4R7+xP9z3FPa/vl4eoiRIcHwTsvn8/hluPKSmfSLNoa7RFS4IlYYq+q3scdWNK0yum8vSo6MD2UibLpvJ7CZr9bQXGxZPxAzQwnSYVXIuGHtlYul5xg/VyHHSOOCI/e8duLreKEGNzMMEK26ChthfWvP
4+Gh09qV4qHK82INRF9NG2ZbYa+VcVpxoFDY4MNUsnHNKeGUVEZqw3zwwCbrE8W6Wz8OA4ytFLvqnjpQz5D/DKX+9puMv+ES47en/s2fjVwUpcfGZjPatexyW863eNICaRDzBk7I8266tq1A6NKTx/0+j13Tfe6NJi47MJLanqJmW3Qku7G/9UPrsVE5UhDtuyPXVLCPXruYV4i3qPrLjp24iVO8t6o/HfBv16puAz6RhoJPl/Br7iX6XSiA/K3hRmcNhb47Si3GifyQ6nBdZwIYd8owjdUJp/dDg5QVSGH8rE0hbI6b5Jj4HqYgDFxzsopXebuozDVeB3hMUID1OgQ1en8mN+5TMsc6spDHzOzUPWQOH0j3TUnIM0BsGKASs4o7XBrgox/VBnh/zV++3Tim0bhXpu+1Ntliu+1QtgK7pLfiNa348+BWfQn769OfooWIvsGa21vNzW64FJEJUHPfTULkhbyY5WCImzspr2fJrszMdLTpdOOZVc6bNBchcqk6SYb0wDJbfTHNdRkqFONyH8Jilah2Q+fTGihftFldgdWxca1sPuvJnqW9kfHooXiwW/Q000NV/+DF3WZ6yFirIem/rZlM0UzxgZrJoJnsbmytz6K+ccBmMtJMss3YJX0emslOqVp2HirC8SDVzeGTbFu0mIZrvvi/U+OPVv3unoHx7d+5xpUnrXElDIxQ48qBa1xxJ6G+/cOirG/fmPgttcQXQt7PAat5ftV/vaeanw5xx72ryAEqmbOnMM8J+KdzXcHL6YSshRmLuboXO8FpaF7Tc/BaAIS0JkphVT8Ru9sbqlFlc9SobxN1aOyU8TRVBYtG9FrAJ/wNk7mQZvdV/I6eynxK0R9+S1VEbGHzj2ZONH3vlUMK7pCHHCX6d2E1
jKXePzQQS2qt3l80KVgxRFP1tJABHyPkq9pntkHg50yJkJ8qzTRrk7A2F10SRNOAf6/OuW/Sbf57SuYw8x6Ei0kHiw2Ff6LM7fG5YUgB3bzAiOVcUt6N4MA+kFAOg83MFPOzbMiomJ1RqGTUN/6+VPfffDMr+S//rUoiPARzWkrcW90pgn3NhcIri/hvWHEyIuWz+HG3+Bof8qkGIhE6xeg78FT6p7r/oVbls9Y05suN6JbZ36tOeYNxSbqqwrRKal5WtI6KsuHXj3MMpUT4E+GATmJ1ETUy1yq8T73rYrkqMgD0H0Oh31r3d2ihgzOrgRWb45y0I2xFzGf8GehtvTwtR09o7/KKKa8giBtBU7VsgOC1YVF/QqECjGEIVq0SV0Vz5dxfp+kHRfjO2y0qfIMZSidzME6JtK0+QdrqXdNAI9q1IchRryIFfTweOjlsyQ+n54tOeHa7doYMXNatomsvc7l3bUC4vUhVpIVtVvaM/kHBIBIC868dPWrtSx9pN9aIdvfyKMiiAu9RK2FmBiuRtdbYIhrVPU83BhwU4dRpVz9axdlS1l1Q8fu04/577/27/d77g8TfrzL0z23PhuK3vxtm6i0H+ACcCTvdn/R84k2Jv0kF26lmvx3LEwX0aYhouTPxReDBNX2v+qX1n9dWuMb8jsWdNJPzk91Cy/5lnCgK471lD7vQh04qftxa4oCX1SrP/M/xHpjws8f7CvjZxH9Sm/P9Lm5sTrZUfk8Zd1qhYp/WrvY0hN1cFlHNmaCtuTlvTmYX5YO78hE1hc7KXqe5K3dzDO25GaH0S6eyFm4amlxY2LsvfhGZ0bPqYja0C+g3+hRSlfbuq52WhR/T2VKQ5s3BgM8Lc1OZmyqO1s0hM3usJ8oVibotpr2Oecvg
+X1XJiFOVx+KT2Gurh85FyAgCBvanpwCVLjM+Q/Us+GZfMm5+XC2ZGPm1ulbhr2ZnUnbSzJHIHv9csuEIsYz2VKpZaU4PAX5M90+a0phxhGx7Rijejm/4PAFtzGL4DcLH2gvSYsSqhEPT7ZqY2VrZ/G1BGrM4p3ZIEGgkxe1qmP6e1/8YtT7JTCax9cQ/etKWY+WMsnEFlC5eGjTNH/s3ffG6Tn+WoNgO4bDToUrskWiVYGFka152i1Dcq0IIinZS8CMxIa22ZKyJeY0g6WCvaCUFl77q+R4CWh4mpW02yrVq0LDMF1VO4wjacmgjQxNkXF4SfnYQ7fKsmM3SyNtXVi4NGF+ufzcew1+FvfM97X8S8Zpmr91X/xCaakD3DOCdZvlXHv1X0UXnfit47bs7P4CuPvas3768CcOe/17zc7ur7xWvvxxfXllDNG5+jqw+aE1zsDZpCz8Yh6vXfu1//Fw+g8vfcFO9mJpcMJRYae6defal/E/XzxpceeOnWsff9ORf7Fu2S9v3bkIcab3vUpOnLQzTxZv5jA45/xbsQXfsYOxmOFFa/5oJ/fl7JrolDyCehLfLBNwFz1BORrmpNncadfNMWZg5K/8PX/tt26S6woHEpEZ99J/GjyFtK+//sEzT6GaTbsHHl0oHoVGlhKDXF65eE/cgW0vuTnsDDNLpM9bpeWcv0yv5vUdeaM7supZbfHafECq1VsrtFNejID6mkVw2SPpwMv8lBX/3I6UYXHBdvD6W/PGzh1ysZ41dsjLpPVy+GXjxZ2IPUJzxGx4/e/aH50+derElrtP2rn2L778L5efeuFnpMHXGn/o/3nVxs/h5wuffumLtBvW7nv/X375w6/7Mn7Gz8F/vik/F/N6bwfszIFRHe8kG1TRnfW9
i1m6Ywc6r/fetT83fzry4NEvuGUnt8iNHTvWPhYf/0DjU/910s5FdLTzN4RGqhWd/iCvynsWM/OR/k9n9R3gfJARkDKOqFlekrNSoqrUfhH5IVlNWkHeL+J6F/sWUnuXCt1tCQ3v+nMmi+Yox3T4vevERZp4ztZ0Q9z1MMS1X7ji9m0JAVH8wnc+/kjcCc/xbpiINQ1Etk12c+ElmxVpvxUD54xkCwmz9kLWjJzrH6/NnIsULx2ZvDAHgWlwcd+QPDdzrjotVAAhUTOGAEOEZ20GOI8cBiI4Fm+uZM20bAZl1vijZ/4HGhCuLyndjrU/et6vH5/EOZnlz9twffPVr8xuQTst5uUg2ZlXsvDftfded8vc/zruNS/YufbHM5+/09/8sVtkOKz86tP+sfPHwxgZl998y0EbbnvNrfLzBZzBd2IG5xW8PsibvYvXYsnLOFtzjMZFKUcxBeS7uo7uwvK0MTTEegVZcr9kRH2zmFBGJ1S6E7p4halkBxJh3NMfSIalVBaKHcTOxL9ZlYUdia1tZqLx764b2c0aYY6FfoAFRD+/vCuVb2VbXltOCzCcJGPZAOS+oawvL1yLCI3yJb/cF/1xS4bLJtlvDUB5SFV5gEqc7gJADg+zgV0tM1a+A4Pu038N33c4deYf7UTJpGVT/41bngZssREMNZlHa6NXXXPm0rVfOAnzd6Bo3UiH4Htuu2pf3NGW7hHkOh5Kd8HOvLqjOxtrciFb9sZPf5mTlTJYJNaOxZ5nojUi6XQcxCqWKNuTtdd8ctO9jatuF5H0j5veeuids/dgXCW/fteVV175JflJgyruW/viF3xtyY8/Ifd9Nf703549/Sncd9bl+TtWnPJ5DkWOv29DSMlTFRLC7MACVBYtq6899sgfD//0
8bOej9fWFtd+cc9Vd69+x8eeL48sLioTUJ8++aXY/0R15/W/v+7sfhX3vez+2L/tD3/ZzdW+l/177D+kg/ePf9+X9ShX7o7GtX2vvSv239v+B5fxjkbfyz4Z+4u0wg8YG282v32CJQfSuUVXSN5HrMPkSkgLtbxec9fFt++NXkGb1k9ihCCV8+cknK0WlCHXv+ClBBmRIbeoimTclT7X7thJ3LSwPHbPL+5U57AM4EV3b0M5mPpq9+HYP65N9Q24D83vKz5EWUVtkqI2P0Wxe5TO3vKbMdYy37/4OLF4bfeYytATmufmah73atSL3WlMW2B5TSraX8dbYv+z/x9G2Sf3G2Xvi/2X3/wHj7JP9o+y98b+Xi3jW2TTudnM/17v683EUk2x3Mv5R26/bl+siYAicX8iuxzTI8195H4aa8pX2B+doTxeOwL+b2bcjdW2OhxhJoPjM+7xDcYE/ogNmOUZZWD0hYqC7xDnGgIUeOWq4rW4dJUG64Vwnd7muDb2t2hzXPAHNwf4OTbv1xymbI5uzxosFmyXsZ6GkeIFdOQdxY72DGKIymelQehwBai2eoJ78o/7GkSUKbxISWK0ATTQB6evUghVPV9EIPc1w3Wx/6UOsRUhWMLfd7HxPw3FXHjNmq6x6NZG96Yr5aafxOW18m7c9KApKXZj8i3YYPt4UtNCkWTijirMjJYxGLlx9zcY2CN/YOCO4YEFvBpTzGEJpB1wWnl4S3Nf/XcwBAasPSaHJVk9uCfUvheC43oUocta/k6V07eYWIbMlt9h0PRKapHLHNibZe+TVyaPwaAZwgR6rKaz52u1U+hRgRqOAbyzRzjsuHaxXwjhFOVa6j5W7Uoqrs5XQSJDD+7r66ti/zda/u/+d8q/f+mvrHNCyzJe
as2L5Xyvh8m+2FNu7ri6wvgaWUXk4eKRb9dOUXiqsC3rubF33ZFKP0lV3x77x7aHrvp9RadO6W799rF34t7NelZsFxel9FISLfkV9RfuV9lbw06h+2yoLLuyr8X6F5Ttsf+plv/ChF1lf3cDHSpQGunim4vlHrC7DPUDM8a+6KXBfpcn/XcslHe8YlYJFxNdLtHp2BDawrJV2ZVX1YfhblJwdf+Uc0F9UIOuX5k86aJdc9xIVvrkozw3N5UUwt2Cv8HEaSlJmt3fe0WQhd+/kmHzvqy0BNpMvtwCLVdplSr2p2p+g63B3/AjbpO7b9S3FLepzQu8VmcAaW1Mmq1WSu1IkZFwmfRNXFCuvVJqmpaw/1FAoANbgYjapFsJGS21V4485+nv2/HxxR1cqLrHZe0WlWVLCnqvFrRHsS5Ezk2J/+4frgvf1K8LP2r9v+qgetza5A/RxG7Oa/1LP4cCp3jZxMVgP2f1YlbbVZgtZ9hf3cbFqnetJnHQEPt4qUCsgdlmIWgRnD3uF9wNN3ttjfGVO7oyL69cA5hzua9dpRHwA//xcRarp9+zKt5BgRn64m3oG1N02ndPwlwpNmoifBZ3qCpc3VncfyLhnRLakZJFFb47ZI9evGAxzSmOarRAPHGX9Ij1N2v7/4wqxx/S/pUDt3/ZsN0hCIDHcZlsv7UHNvf0QLfBaEn9JnWWbv27/bED+/LiZo7kCl1dPS3eldY9PRVfo6ZKvKPbD4u05+7Xwzv2fyzWgZD1GwGlKLDjXbtYdG/a3+q/tv4XquG8Hb5cenMnphOm2vvqtAaDg1dcVLfL7mLGp0fGl6JYXaFn5NfV+svdl4z1xDKQgg3IAhvy2N9wh94c+w/KLySAGHqsb9TzTF3C493I+XRcQ4ofaOQF
IAHTXJeBvlyhzJ9rE4Wd/EZCf2MZR/8b8GnsYIMQeZVqrVFPlV3YBvhWB+SWARljX2rkxFtxucUJULdqmtNKkhIgYPrLkQZ8Ed0eUP7A/DDu4xYUuskRcd39RTMNVNPMBMmVSygir4CPZxg2QkaKWB/G8QBhGUZ8U19+fcELhlyRCyq4rDgO8sToBvBVMiARUB7hZvdonNtwu4LmXK8ZQUOzPj2lFcg7I393dHy0VBMSnF8Ao4uDp8XwDf2P2Y1+caf20Lz00InEtNHv9N03cFqrGopRlADuAfYRWqNStnYrYcIb/vZVZ3TmuRbVgRMZeDzVtkI9ct5/mVDgq2GzM9oVFWmyW5AOUT0uXk0IKuk45krxst3D6xo0yjORErifGLB9P2i0543WA//uNvLMA4Gz1wae3pDQ4KM0MBgT+eGMdE9i6j15G6y6guixeiz1o3He05xtoxZMJKq9JmQ0GLRda8ZvOYXopAV1vQ1YCqfo0MzaBSLxigKtw2z0MhjtnsnRLe49pgxIIuAC4iyXByDMVHEa6qyRNHNO1AQ0PVMlkRSCi5PzGqFJihsZsx1EapIrYPULADmoiAxTmqyogMnSJ76mQL5+vG2638uUoCDQKwPjhuGSiQIMVToFgwHv90SdJJJvrNiocc+gyCvSvjL2TmF+o0Z7E7EVRFMYL9L3AUyDbIWQ4hhANdjSmZTvR/B8GKXp8dEIwcHbyuKJ1GF0kuEsdq/JMJ+luVB7Fiyw4Po0JJ+Nalxo3yTMNUSbIZ4FELmi9yVlNoxJv1fRZKYs8Jq7x2LbxabA4AGpbgH7Lf241+irVhxrbyS+c+TenACsg6np6j3WFGY3fawMXW3hyO2QZ6/X4SKXjiI8Q7gk933c6NinzCP/ToD8dxdWQu9+
OtCYYdy4w/0nrkb4+8ntACSlaVNSehHfteK2caLu6/4bsivhHjXXTD40/Yp1IbyX79SUZ+cvvtoENtff+vaKVmdVAVgHMjzNZ4dQjdCvio/CGBUp8E+QGXHeGdR8t0wrM0C4s6i4LgC9RYq0SL9DeRR67H7DDPvIN/laopWr4oqRVoIly/FER8e1c/sUhqIst+Kj1LXTHW/1d34LEnRfQPTiDRzznMTLdaDmDDJY3gnoiSLBMIS6wp5QEcuUXkLnY7ioRcXImhx1J2AuZgH5hDsgh+ymWGmjWeRmmKz1dqDrTQIirM6kpMT/sop7lKRLdHwHeeWOLGVnMxzdZE2tkJ0ieWy5MJUUAEo6HTE8rzZdSkbgp9ZPZu5PFVOvvrFNuulK4FGe04T4qKSd5upcJ85erCiLck8lUEfsB1xhkB4KLAbiHeWMRtd0d3mdgsZIW6V+KXOpKkAyDZAKmWH8BERHIIkY249OWymqK2SuB+c8aaaZtYG6MDUvCQ8C0wg3xXpTTC5qH6ck5IrSE9BGX/20AdUygyWhd0eTTrqSef+2yyIAmIBdVQUaaAKuVpWmY2xTlaY/i/ZTjhIqR2HFDCGOzeLYKW4STsXh1Kj763KBXS6/TaGhuL/u8tu7qXSHCbnhMN/dVkUopkasrgt0GjRoFVIqh/QE0ZnSQRb1AWy11DfRTJKSX0QKCjipIi0ISQXKdpIpszoxc0GQUo2Y6M4lPA7Ae5H7SkMz3bmi3VYNfOptEVnunH5GhhUQzSYLcL+HRGWbyNvril7IZ99mOBrakQ7qbpRjrEjJWaxk6cwVlnEoqxzJ0UOQXB9rulHMMTOhkC4bO0+gNu8dZArEWSJXGCVxkyLdEZe6Cviha0orGfndn+IwYjXf+19Ru6HjQPRT
QgWTjpdUikzOxv+lGmmJY5lygzBQgn8jBLqjLOU9xcCzQPXt7CngaMGOXGtrsgki3pkCz6meruMLgf4Cvq6mvrQqN2m7ByaNKMOVkkzD7YkLdvQIiFYFcEcCONM6xl0DnJDovUbW0JyHnycaM1oDPQ/0hL9/flZzZH4IjYD5mZyaR+M+mRERQkifaJyU2UwRBuIX4DNAd02x40fcOUiC4DHIQFFJhbvC8hJGCSeJQhwwIcYpjlVTR4yuBQXKVR0xjrWC0vikgPQ2kRvF4AAOXXPDHp0pE4DQ4mAN5xX0q0T8itIJRT6j9LKljqIHlPBrVO9Bmjh0+KSgPYnShW6SMqzWyoacmQ0EVDHKFHZ6VpkLBMkhtxGK7vcSQIpJkwD+GCcebDBrlFg5y8GI0sEU0HTbEIKO1we+kMDnXEk/lthqucGraBmWa55ysgFv0PSOiNjTXT08D+panXvHaaItaHlFPRwFm3GNG1Tg48qTa/KQomQpenpQntHutOcdEWfgedG35JYEGeXmFJjwMntzJT88KsraiuTXBl619Y/K8HR/Z3OmICe04VglU34c458wtQl0m2pItZGfNX4VWHzPH0vLB/K622n0C4kyT74i44IBGKHk+AgbDUuOqgxG6SBbVODGMq7+rcoi4osohnyRgxSN4r7WCPO2oeCgIlarRbYwcA4z9cz0lrw82omMbxRrSpGoFX7ZX4xEdQ8+bNIGj2YDgAIGjgNSBAKseJkqql0DPG+LcQzqSNmRqDYykccFzwB6Di4Q0C+UJ3txFpTxWRSSdQp8Q+o8bAdmEMfQ0V02sOfVRC2/bND4I131jf7hsoH44NEwdaJADkT9boUM5686u0RHZ5dePPIP/qs2uw78H6gOoQQg6sRJmAPXBDK8y1Un
J44sbCG6D038p2WkiNBVWO+mamZd5Fb8GcWuCoIkhlgcJT1NgUEyYV+Z24JlNVWyVhGFSknsHm8outYrcaNrK+rosVyafxlyhv8OQdM6NUAvqhrgaOguE5eOtyzthGSSzO4lCCdfZP0PpEGqvnUaEk+y6kZ/2dcjIqXDvY5FzmbNo6IfmBZ5u+TnfyFzhi67PZPxhfkyKfVJudmzefKQze7HRj/gRwqEL64T8qLRjmId2mzZrg4o2qrKm5cU85iTFODcRhcNqmCQ+5w6hMJ+JXYZFeQqvkJ+sfBfj2DEttakoZQc+crGK63jH78E4ed3mSxIjxJwCK8K0gwiTJaWO6qECOPItMy7V+JclANq/UhHhOnDEQmMcdWWV4O0thuRzzDad5uexwpQ1cyeRkljH65pymuVHyjqHgOfYGVGSuJRdCrH1pD22clM4W4vAdmezsgD2dFAyJcNd/Kl6HSlJsjM3twej2Wkxx0rvT9Yb9bimqnVBpjYzyaN66aiuLf1Fp2wLEjUTIuTA3qSmM9AxW8lOtYhalDQu6KO9gCmyu1ViO31eGAlBPSaFyhsdB3bz77b5Z8T8Wt1p3zItup8Jl82aefbBwX4Wl0jUILTWw0lZDhR0QLm+ZvkpSfi5+osQWjnxVakTr2iZTC64XiuXZUdtDlbNv+CLmWAphDhtpNFoIOQWskZXplTmNWCXhc6DxKSHliMIYMuDGqvhaUyI/XVK8PgaEBkUO37FeBB0jCnyWCMVvp+UlS4ktWDeF6e9Dbokr7WtC0GTeN1iqHwdzwtVfT3RB1ZQcZQi/WiVMPO539d3kVIckuQaxTbytDnQCQVg9StQEd3+sA3GwHF7AnltBygoofswcxvKdS6DYD+zj8SZS18zoOAEiOIySJGM4rQ
h13sASqqLVqypY0zKmlKRr1mRrcZXas1KdUdCMZ9CC3gOMgG11N1tUqyGJMX6FSGbbeAQYSwQ8j6Qa5KovcQlMsoYgoJcLjqG/eNBgHQqAlz1CBuD18fCGy/iZYCUPLrW1bRoftrRwDZkP1js5GwPy7qV7w8aqs2y5QebGmpmoKSIjPtGkBWEqYp8ZLRlVH5UFAMgJdAN3XyPZcWiXAm6GUDItG+0ZhpD+hK21IqAw7+QQ5+bq8G8dBgwGOCiF3PzoMKtaxYIYb8sjCT3Uu1pmtCq1MCSlGyZe7UsSxxa/23aHaXvnU/l6pykCfu+dIwF0vJxjlxk54vFcDaGE146BFDS58McSkWAyLCDA/UIbriPZQwlvYUJqBBcVkfZrXVWa3ypWfAsBA6Gdo2MHqv1LG/dGUU6fCnwFiJjIVOe1gTusDVUCsQ1z4jexOV1I3hRJqr6R7icnwvIJ/Tr5peKCQqF2/+9v7KhQ7UJqmKANi840YTAPi+YBTjzRt3yYDsSL8drcOudLyAefa39d5KPs9xnWi8ekPP1bEnPjCGfN+HNF9C3oxli17mH/+y8BnQJHbpV4pDU1S5JFL7gLGxQuYWeH4Q9lGxl1A0I6i9sUysQCO/RnfYTUUIdvtiHiFICui0hN4vgDLbdZJW1180VZCv1XMFL6tztyTFgLGZOOGwgCdKayW9scvPvwFo4Q7MAJtDulsAE7zKFEA2vTjcI0FoY78Q1G7G+euWWzRj2DBIVzbappOGFaMarUaBJnkJcT2rvKgVdW/ZSaT6jMxgqlEX+FLY5JM8rojmSrfXCmrfG0x3zHw3K4bM8qCPUm9ZnlfcT5KSJGjCrlAcP06d642uvIuk7nD9SuqJJSrNFeG2y8Lfi8LfBTJI0i67W7bdEO5U
FmK6W0Y3ULSLBL7CFMZwioch1WkXsHwN8a0U+T+PFL8GmyiL3CMu1FUSXhTiOQ5a7Eb9c47+2aB/LjKqwW4zevxafe8v+t5rlaSEamPdbbPtcKIugkO56IvdjZz6OYAeWgxaQcvh9AjBoWPZ7omagRfGihvUUPQh+fdn/Pch/vsD/vsd+VfE88jwgC5abJ8eurYmzlxh2i31k7DuIeRDFyqKs2a50GE8p9KNiPcGd578487Lh7KB3bmTBd+9JB8c3yXbUmhfg+Nqvi39tt/GkOXuTHHD6PMknYE63DVyjj6TfXFarFCb2424UA7l8LXZAIynv3Ol1WgzVQB+h0Fyju7I+XtDZmcUvC3R1pjxo6+jPdovmo7fGyntx/e+b0hQJrr4XqyvxH/8NpY2+RdLhfTTxHj4YAMFcDTf6U1A4wubfpXO/JI7XHbuDykfcxDXMWg+Ff850gP8e51RV/CJGIU3EGnpml45EcwnjvBx8MYFYca9a4+0g1TPE5hPbJDriooaq2A0gQVWKiqCLyaPJWMMVKWgIVYfIuR4FqmhidBl/FMvbSs2/fcl9uD5JnevpbAwvnY6p/qj96Ihz9Qt8gNj+605fkhG3/z/x9q7AOhVVWfD5/Zez/tOTpJBx5ko5z0mv0ESGG0KSaCaMzAzCUwuJEHB+jUdMhMyl8xk3pmB0IZkuIh4QalFRURN1f6xNrRYaRXbX6OipS1VPqstn+hnVERUVLy01YrmW8+z9j7vmUnA9u+HZt5z2WefffZee+211l7rWY1a+rk/dUUs+aL8fU769/L3uQvywnhjbYXA91ynQLWlPVp3FAIPugKHNR7WRCduV5g5OXpOaPXk54Zxe2/8nN6mCAPP7dIgYDSo2uJGuZWF311RjlYBJ+vQuT5n
WNIBXD0NIxMCSjcwc9KGgS4GbR93thBmcKzxPMheY40zRMVCLqMzROLUfEIy2Z43Gtf3NdowDxb1OI0z5d/zOUvr8SLCZ0ESWKQzUkcv1O0V/pQpyx1uLFZFK+5gyqNLaJqs9cc1ecuUcCRMowe5syUsNKgXdUY8CCpqsVBjLNf9KR8Jy8GOoa9CTwUq692uffA87w4cV8gT0SHpTzCut5IJNswEw34jcuY1YiNPL5HjBgy42Pxx1LT3oJsTTVvKExzy5Ls8eaJL/i0TzVrKvHzqnlt6NFOc0L+8tis+8+bGmTm3DzCyRjle1mjEXY04LjSWmJ6RV93tmiROynHuyL85MtywYJtOjhj1IcOazG3MtqXyPunYpcIQk664cCx5QdwVv2CHMMJCmLcctQTHu10rJuJdsBeyclOfq2qZbjLc7kafLS6wP7FFkFmx41zQWAAWHaMpm+OhfrZGV5GakUfx9C8p4AVuCq+8tAOohtn7tIHWVsmOSgrHGglkTPQ9xsAq87B9XqI2xTuxjYZ3RMC4X6p4qkuZMdiPI2Qg6cTC34NiGLjkhXHXzY0XsJbOONkRd+rXEMfl2JUGFjaCFLFUDpZu7GqNzz2N5dLZz785fuFNQg8unr/+lsYKaVmnj9qWUzhbEXfeGi+7ubEs7oS81cnl6AnRiuOubV1ILslPfQjAJam3Vdr7gkZXmH09l/6H3FFdEAxnPOI2OlHMwL3H5QG1Lxn8AifU/8kMlfNFulo+/+bG86GXFYXvIyVgOV48QJNHg/M2jiEnhvES8OBQV6tyYzFs9dAsaooSUk+D/vj58Znb6StaBxuxdk5NJVXfGgdAfiCTWqwE9zfGYFRQZw1kIO7UzVDmq6sZQzM8v0UwYQ66GpcIJrctpQreQaGk
S/OQ4FzkliXxYuCE4nFRvjjl24XFLIELlks5JTCAzj7QuWnZr4GNWch05gIWFnKvEZ2OuVZAhCsC/LrY8ffy7zH+/QD//o38PUNXeQWk5zobgL/plNeckivl24WQyhs19LrugHDN+tG5jVyImyclKxuJxsyvaCyS5i1LukAwy7iz3hl33drj3rRNAV5cgoTwchvceqZH77F3466jCuLt7bMZla2YyN4CKTegB4vgJF0VjBnKYm+5cZvujgW6/GMYCEuse1grpZaBwKIDc+vHL2j1D5que8D8HucGkaHcB/n3Af49zr+3wsRtxCRgljoKfmLlFu1PlVRupYLbH7eNjbamHnoVeT6FkO65tdFJeNVe4GMPqBcz5bN2iksGlu2YawCMeAtYIse9UJOqpyYdUjZeW5jegdfK0iNWEA/idum5Qhz21ZFqllek9CXZCzH8+q64NgZJDe4yWCPi8tg9t8SdNyVd25qt9j1XxTnGvQccJ7maeBk5uKwMbhCoTJRYeZra03Psg0QAYplGTfV2rdm1BYSKzzCdasMfjHkDx3XKix2QAun0gXTu5NQHckLgAaABqvD3MIW/B0yqJgOdyeFehk8gyCYVsddUsePdLwMHgP+w30K2P+lqNp7ocQNZbCRhdcFIAyQx7ML+3OcuRO44E84i6lyz7prnA33KmO3bzVNBF7xvRExIP/cStcFtDBPF8AT8E7UBB9/pW4+Olxr0Y7rharZVJFW18ev0zTr+SfUBHUL6Ozc8g/tuc55JjB79CDRgUEdFFhM5IXy3SRPXsmqsdp5ydcPuVo/eGCapesSUTqpdaycE6ofCVn/qX5jWnWBQtBDS3uCul8rU6yTIbBVwM8BGDwYRXj+Ksa/4+nOezd9l5OIPe56vgvvDjnHb
Ardl6obopiqaMqDTHRduxOm8F3PDkEnkC5oMaSO2yc6nc+1DVIDe9WGs8hvGoh+q18oP3AVPrNUnurMnvsdsO92j9onvL3xipT4RZ098ge+IzRO5kh1aMtKS2HhMb7jPeGT90J1XtKxFHaq1H0EhljA9KUM1II+pqWqjY0RFxySGDvpMzIEmhtbM4kF6RMglocPHbW5dg9c0E3JqwMqZIftHyOH3CdeOg1GgMAxn+SbFsXR8PhfBmrSwSUmoOyG8/0kXqBxcF3zr+LCcGgxMjuoESpXByyyMcJy5n83wot8yPpRrYnfcLBRgrZ80uVI50N3RzVUWizKK4yadJaQ2R5241pBuwo8t8spZEsIM9Dsy2N+nSarJhYn+kgVvQw873PkNN7ql54NfMv87jOUMd5AeEM4Y5aS4sARwP7EBDQyuYtSH2asTpiDqgt3YSUvIYuAQE/91oi6XI0C0YPK8sSoF4SWcfu9fnbQU0ZFXrr+hmhTqJW18R0zr3An6Nb1rncyxjYl9CTIyCe+DV7BJ0imMVy52YBx+6SUFOK1C0S7ghWu8jp7aoZ7awaQW9SiW6Lw6qHzUjnJXwc92FXxNDu/NYMsYEjbAJss1pktaBE1Avm9L3U9d5qAo9NchT3/ihJMW5HOKpKUG/ZazfhTtlD42ZXSwvF6k44gp2tBA/5ae8kGTBFmbpvc0QWBSBahH0SRFLj5t0vCIwOxZS4oCtKYY+mVKjihO/HB6ZAcwzokkFn3H7ZQxu7iTIOW/lTDDUbFewppWYrorJZJOzbO5kkckB9MfoyDwMigiqc2jmuBQXCsoSQVaIDyFZjoNySWVU4iOGwiVaF1cjtZdpnsHmpukttp5dVIxYRsiGMDrWRSY11eN9VcY9uuqYfYhMYqGAM/U
N5VP8yaQTb4mZJaORO6FrbeKHbAChJxSL/vC5Kpqfb4MZKNmYZd0W802I6HnpWIDp0uxJc0+9GBL8XVZxdIo1MZUsU70paJ5pC6vorqr78mEH1+TSohoqd7M2BvXYIoiXWuwH1DSeE7ArjDbVfTFYuLDIYVOcEhblLUeUWO8PqrJ73J+KQTwj1qLBxyO0U3RrdVQc1XWuLjVQhUJQOa2DFwNYXR5bZWu+umX/7eTLorYNyZnH+kSAopusZAem10yRRg5/PSfumkx6iXxy2lxlAwAu++l6J+KokEgZyCyZTIGQqTwVcTFg1SD3e96oOG3fIxPaGkm4gnNHBWRSMez7ptWqZzwfVfn3DKEPXyhqDOloMu5TGow5IIyZIBaaF30inXTn0mzq5HCtsoRE25b7qU5E4XtpWX99n8q0hIUEZ7I7RPJqTv/+o7W6zvk9XTAe65cb9fZXNCkJO0wIvV42MZCVlKuGHdiKwUz2pUlpqDmlKJmA0Fl2J+C5VwGo8R1qd8ucdjVkGv/swjcHHnL21yhRxMrYTlfnilm9XhqbezYUje70SZPKwMKQKFYp2EQRXpNT5MbGsKUYrgqaqTb4rGjCayMoSFLRfuE0V51sBZBYohknt1a5SARdoUAu291O2n7cvH5Bd+EYnRcomnU8erEG5WPrDBnq7r4jJ6X30q3G6dGJyKBt15ZFAqvCnEjmvRF1I9NAxTI962u0tuyhODEXWgY2x9xcQGk64t0RUeaZosTry60Z/mxutA+qJmc7OppkK9BDIGGP2ruG0fU9XcQBpLJQWQQf/lZrJ0fragwzRqjYZvqJdK4lDVeu7kWqOayqq5g9NdqPlNQQvTjgIr7YUYfO5mdeF72F4KAmvTQsc/xN/EZ0Ycr0XfB4ZDSUvqv
mKWHiR4pqixbFGH+eMWrtHI2FJZDSPOtS7YwprV1h0G4SLmeaF5X8k2ozzJEIVEx5+aCKWx+tZL7lTn9hR0I5+fzss5S+ykq1y3agjVaa2w10RQ5TlZNaJtrAJz43+Hojur5/ka4qeZieHlxG3zUbO6LB5w+0sNq54dsp/TNBS7WBn+9DMAGWZg8RBFUo9XUL2SBqp4qenlZFlnmm9M1L1p3FN717az8SageJeRiKeJnGVYqTPO6emCNI0TwfG9IWLK8cOw873dhH6JnFgJ1dmrSlm2a3HBA/ZWuIGYBjT+B7vcXTfZvflBKnb9ALUA4bfRyCjXYk/rDqiIUWj9JX7f+xrn/HP3AbdVibhZN9QS7S2vRT4OsAr0v195SRbwHE6pkNWB4+6irL+lnwqsadvzL6S8ehNlT1J4H4bPkw9JWgEbXLff+95tdpqyz93yN0iAIL3fy+XNQfw6oEwy+Sv7+jH/hnPIHVXV+G9AvO5j4KkN7ugQ63PBN6AB1AG7V8KDSTT0IceqlgC6ewQ+i/qTX93NsyX7BDwrczypwP0tfensV9c3EHral0PXyfrNRuD8ujqXeLBxHaaErR2+umkSEflzZ0rSygSXprEge5pddNGDz3dpW4M3/QkegAaROpNoOCUYdBFlsFfaGc+oEZqlGloMGTwgflAkRxrWmqpIbG21gBWvQ5TjfBh2xkH7hiJs+9T5wSrqMxW2wgRZo/EwfPF+45UYTeqEPMhRt/lPL02Pna6bVjaFGrJXQgLUUAdbSOwUsksEZ0SOgMXt/DPftZlv0JiG1usamSOlqdI+iHXAWRrdV2V2iLTCwSVPS++rf/4j1738h+OgJBy7+9OPM+/mfgL+0lPkzAGtrEl96JDANqVoAqL+s1LUzsjGH7Zjs
K9Wpe7k6dS/Tsw49a88cvtMffNplThzYb2LjAG7zI2QBep6udasQY/rNDwHI44d01lllwZq/XITrhaZ39MK3FdyQovdaCFlYVZQZfvmBP/kkfUY1HmBhVEIoS0dR/pXlXwW59vJOf8jo2x+YWAWPftK+ibbxEaRwnIbcLArBY+KInrv+7ud/+uTXP/uBv8+9louKz+UidTYmtUCUFggVRlcS2b8aV3tZKyZrP3NdN3VHYV6QQwqrlomL8Cg4YdbAxuCzOZ78Fcqp0bWb8gSEvmxdOK5tEvbojZr02ip9gT8HGnLOXhaqawrVadJtkxVPjk8N3/Gg+RdNIeb5CZpaMx8p4hEdS92rCWF5bRUu5wuXTy1cyReOmlnRSlY01MglZDg0ec7pRUI9yjS+YPuZUBiIL2nYeCb5sXPUwcwOUYd8FKxcRTtA3mhfV6OIDVcDN+qnwVj6gmvbyq7jWZxezzilNsrzNtOWqsSa5eWK3lrFNXfhtZe5LmyMDqHdmYbxSY8INao7oVk05jvG5Bj9knYj+iY4/eGnl7oVM13L1lJX1Li1CuOBGlXYMNNv0cdqCwAy8LoKzvoULqMYVxGYTgqF3J12Y+WXnzFaZh/+uK9SMnUMs4GnPjjFECKKVobwNZq+kDKj7ubqDXUwwrQb+A3hgnp7T1sxlNtSXBuoawxCe4OnY4mhba4bJVE38EhHikS8xWPRTW4SIhQWwg8FkCq2WuocuVJ6xli6bzO1iWL6HCKES0s1JqkY1+nGXSGmPxr3PHh9VNK4qYNbgf+u3riUrhJQJaujcQXO1FXImdU8MLhQ+nnOi/Cz3jlbxHERyKWl6eJR2rmAsr84/QlUGylSg/frnY303xORcF/B/v/K15z0h19zsnO5ld0tI7In023L
HG4KF6zn7T9x0jvl31MszM/+1Nd0u/9HcomRP+kXf5K7IlwClcTFfk0GrSfMQmbqvOlNbnrDE63WPHSbm374R63zd8gL3vQtc46mYBYWhUwpV6FbS/hhDEaJfvGltG1ziqlQmklvuMGd6uJ3FfWj6FEUvaOqUtmd/OXNMXVuLwopIx9G9iZMhJ+zM1FDdJc+mX7HlDrFroi20B273Sm7Za/sl+W/oFwuyE+xVM6++9u36XezL2VFTv/fjvTnX9TzTngamHK3fN9JT9o+F5JKb5EOu/WntmBRC6ZvNt2kVwvm6pFHnfQ/vm6vBlml/2A6mZUiNfTjUul9X81dePRJJ/3z57bOb/ihk37vp7kC//w5J33/803NflbzHbl2YLFIv5P/Tlz4Su5CJ2lCn/z3fBOwlLxXqnr947kLb/+mk97+aO7C5/JtaJHUj/I1gSruzteEC5/PfX9nbhQ55qApDPBYW+AGgUdQ/p849HhQXyb7nsel2tcgKYztk6/fRgGkdeF7uZZkvZSeyD2X74En8/Xh+975TSerL/vA9N8eyV0NT4/JkSNfpcZOJxTFIwxDPwyDsFCUo1K5UpWfKhgiqPxJ+TbwGVnCi9HnZX5VMTMwZ6qmBL6+gkMv/QEOldx9vqDgVKtVByVhK9EKKraCiqngx/JUOf+Ksi1RNiW+KSVK+RIlW6KUa0RRG/ENe+in5aaMGM9ary/aR4vm0Z9KiYKdpZ5pdqlUclE3kB9Ofc4MzX3f1z7/MYZGJKz0H7684MJXn2xd4ATkG/+VOx+5zynYurWEL5SlnN+9FB4RGN+Pfy1fU2Bq+j4pj+3+jh62GuzbSlvz8IeGFH9sp90H59XqmVqxTLha6w/1sFWra2t1cz3vtJrg5As7pvB8xvmtjHEm
JRSjhQrMV6hbmC+XAThS1ZDZBo/ayjKCdJSh6mG5tY5jM6EYvTypaDrOKoWOUFZNLJlcFqpYfDRXct4rxYQgFI0ooWYxebC1SMdNBLRma3XnpqStyyzEwPu2AkZ1Uxd8PPMrc+qnIm93SR3uTFzSTMyVMXnXYbxrS3A4rhS0mUWN7EK1Jk10qxYVTkITee0xMMqEgLerB2eNICMGRsAxWmvimMTRBRtfKrQALSY800mDBXHXlIVtufcikNnkiRtthPOkvLJKeXUje5XhJ/YtyLLSy2PYJUFyM9zIpL06pbKKSnsV/U7azFqDB4+eMcUXgZBXoVFR/l3C7gQ0Ysl4p4mQ1x+0aq2hVhdatZHtRJSrwt20ukUmgQzOWKIbRQPYRhNh0Ihw7DsjwxURQrwoXNieUW0Pr2uAN2xKKeO6pV1l5OkeNXJduc+gG0mdoxREmTkdPmS1uJajHNJNTnJrDaIHGdJRV8H/zFh+FrHC6c2uycrDL/BFyrkZ1mhFhiM0N0YQJh7Gkoue3qc57Blmna4fS6/ZBNRHZyp9VBq5Z9PUmCb1ZFy5ptGGc+jLc6gRgVZayALUufWscfYclKLVhpCuJlcdw12jF1FrNkAgTniR5x5G8saV3rZeVLKtd4zp7D0aRa5AXk/8BJeZ6F+S5ZjQG7Y1Rau5vCv8b9exQ+qYgHXGhb3B00yWDIJFJUIehxEzJYdwgusdNSBBrIsFL0zoJ3QhwEJif4zgFF3RZXraFdq2tF4dhl2ihqmOHft9wWGTDeoyJHcNl5323vt83rSW8b1qGX+D+6zoEmvZPAsw4cDR2zEQWe5YdC1RJ9K3PGAdey3ixAEWRZiTYl95p7kOuCmLRPG7ikRR4ucNhScN8Iii8DBeEp/tWazP1Icvbo1e
TtXU476qe03qTiWFLti00mAqKXc1KunSRgkIIHG5K2xQ9wgJNiFLzA+4CbARewd0DcLPFXAfl4H6mUN4H/DJnVL+QWcUqqJG6vYSD2MqA8TQqEp6X0Qysx/7jGOwchKNEOzlbo0bvRw2Qe64GLMCtrXKFpFhNWeqPi2PFhjsqo8W8OirGed9Ce3pFfvQuqM5t1rXwNj8bkxEiZTUvBF/BqSMMMHomJ+4ZHXChaLXBDxxomNV9e0r0Y1CHYncsNsxKDo1ukoggmBeh12R6zdjqRPWsBCKY86dh8XRgzRk3Prw0gs1Yxhg7Ewogf2qt7p5cDmYr3/mZq/5lu+VDiNfrbWl5FFgToGAWQhXA9tZQNvZ4YYPexqdhpX35kxnpdUOd77U/FKiMcxEJIF9plFfF7qkr4tuN9h+8WB24f2AnjS4H/dpuAazeUgBbA3jVsPPx3BgRTKWoxyGCI1RC6BDXk+TGMxYBlOwfYPq+rbEN75zPGfIQ9igJvd27RO3/pM8kRIIyKNPmJe9MDj1hd/4Oqszj34aj8rKilBsrsMc1facuc3YQeNKDvKwsg55f42FzM8Z6PzTPfHUJ45IefCB13hmuw7whkBdqztprUEvvkDkvpdzB6UA1ibCOQJGvvuPWFaDqLdu4ilYKI0Kqch13JFMZB5xX+BDDxFMxaMTtSwwH/OAzwZwDku6ngHk8OirAt7yUY8IaTFPImI5cbju8LQfaEDW5GqwVC9n2DwMmwb6hFlzsTekpy7D/9qBh6IQIrS6FtK7uNnIDRWC3by74tY5Y4KkSuFptFGPeQS8F91vWcQAhmoSbTZyVBxxrzWOVOs87m6lvnDkNR7B7XS/uhrXcbneoJ9H1Radkimr8vXLp6Q/izNN4Z9m7xbS6C9P+vYf
bP7p3H554l6/D3Arc+4m/ByaSn910lcz5CLhOn8G84baxJIyIo8Un60EtBbR5sYgY4jEnm4YoyxVyvgHjGhlZcIGCKtDCtEHgQ+KiJvXs4vpSWTzll+mudxKzSNuiphEs+/Jk/6lIrgsgui5OH2vy1gO8GOEHIpGuFFBZsqjqbdP5C53DIMnkpc3kz78F/7oua6zUYT2Bgx3NQjpUDNg1cJx2U5kEQ+9Gfm0f/oLWgrlq/BsUpKnk/Io9nOFp3gwL8XlaVHQpmg6+JV0+4mP8B0gIez6oPMWq1nIn0lLzcaS9JcaSrywyeV8o0fjJWjUTDp3P6uDntFgO/E585pP3ro49fpp6Jz7a4X6hCwc8jtalcj3+NdIM0tTo5fSHIrCUKZOOmxnsbdOL33tfpG8WyqIuu+fXLRZb6RIeuM2gaOAs+I1QnFNLe21SmOg3HnFPZ7VrklPmOL6cK420RrleQ70SojPxXTu1mAsXbmJZJivy1/4dFb5/MYtuUY+OH3Kti9QarPzpkrRXmdGqTV95s+0Mmdayc60ktm+Ps1MK3OmlXNKw7yZVpYCrZlW1plWPt1Mw/ujE0U1UesEKunUxUQiJxnTLSzOR1f1hkqMjTuoDorIlehpIF+rR8+kQow46bJ5a77iJVkgPJxF+mPSiQcMHrURXXKukNvM3maEpLJxPCMgn2/f9AYPykpkMskqzpi+LNDqA7DjwDdpesBsBxShG2F0RrRgQtpiuhQC5Js+ho2opdFlJnhdHk6dWiFMv/7xeTec7Mb3PmpuABEHSyeuw5aShhvrXpg++ae4H2Y14gSQJ+FYdG8Vzk0nbAFW4My/71FSgNtF9OfVTiDyBqrOQcmAv0POz/1l6uUt6+qlsdu04L8+wH+Pf8pC/T6gR9G7
Kg03n7fYDc+EdiCqV3rrHwR0eZGe/akIYItdB5BP4XK5r0NOf6gxLvOqDDrRfwQKsfOHnu66tjx9gaqnKZoBExeYHKFphrZqsjs70duqJsU3wUopWbmrnSg97kyRcAMRseXBoF+jCjS48I/UOwfECyA9uI7dImsnzFZO+voKQx/p1TX3dad18o5f6QkACFgXnwWoGGsyODGBCt8f/C16p7ewYbiJ/baqBcvKt1FDK9OAQLRZePz3VWyRut4ibPJvfOl8ujx3MNG0oVuCimFr9AbvAlcj6ClOcPe1ZBD3/vgHTlpKb/+4L19JefZ7D+LCsdaFf/iYm1bTv/ljc8FJ3/UgoJpvmMNO4eMWp1mh9HjPe4Z7X+mUj7jbN2ffiVO3dXbi887CU691Cr/j7C4V+HZyCDjm/d1H3fSR90Os/7YT/UtAcWtBkQc/8muLPP2Yk37xk1kR9B4okDllvfBsV31Y2w1oacL4KxPEDzp9oqjb80EYvkChNGPyaLCav6pqQIGQ9/IwbAKiEeouURXgRp4U9oNtKDIJgu2xEEbE1ohL/UysS1FWRVhfPQKYD57PcVtX0Y/IZflyf5MiwfKVV7hMem5hrZ2E4cYg9s2E/pCu/XZxkUIct4+eZ1HUVsF9wQSKLNPaVxn3EXbbqvCholcw1oy1yunX6KcQrsPXSHEGCamnaLnf+KMazBC4NeJmEP0CPe6ZTV0o34rXYjAijXzuGszdbrZhLFEYOchf6rO4lWrmX1aNt9uquLDJLE98Yg0HJPpY1bq2Y0B7NTS9O3HPddv0OQIld8snXsryf1k1on43oxCEoL8NnvCLAETQTqQuLlq0LEWPF3O1X5iY2JVuURyOPaA8sFfBdJelxOx3vEPpI3oHoru/OHRMSfM2buiu
kTVRRv2eQ+QUctYo9wgxHOup3nJ9mGCrwvlNb9mhBFsSlcu7or0Yug3pV8wrwfcWh0Y78NP73ozLi12z2Bb3qd/KhRouUSYQikjdjBfLXFYi1UNqSoKchaLCa8xNcVST2TMrelLQdNymAwwTUwK+UGdMpI5kGFH0kO0AIil7iw24XhQ96iuPkhJfyTrP0U+B0tSLzHfa5lZbNaDD+srYRiosaJLHajPZhCyMKWEaxkbVddpSwHmGcjgXAwVi9PbTD5VEP6oQpq6KIVZRpQO2IjY5ZkaujeEKnplLl2+mUTnA9JR1UvOAqUmqOxwxHCJjNsadaJkC/AaJyJtzc0+flAEC/m9hE8L5/DEku/cVvpHlymP0ZK6R+VTG0+qEQoFzNoNjheH/QrhV+gH2bbpmPH3AGT0WHXNBieYqMRqr8DP0cbeQPvXpIEyCc93EyB4XuAmBH9pHYUrqVn/ZVaFyjZqKVTkAFZHA+hl2pobdmFKeL3My9o0LJl/XoY7qZVkiq6Pa7QGNtpQpwUE4eiKCh6RAGSI8Crty9NEq9Po2B02V9ecxgl32zTtN3/9AoK46T8vFKg7kc9Pjt5PInF5ckEkoxR/kJfrBQDisYjEqjaYHpvSwDISk8Ltlr55FI4XLAV1+mPHZIn2gDP1f41L0pKtumBuEETFVRTdrxWQQiVNuhKgZv5sUrwr6gDxOW0RZbnE6lFN/Sjt/DrlWgDQ1GnvMpaOBVGPpUw9yRN2ZzRAXHSPyjTLbnRTYqjZBYB5GmjcE9kF3qpl6TZ3QAeIondTnaQFTI6DzE5es6HEadj7wGXYN4//u1mPYLmJZVLzTV6mtg7MUruEhjdaTmmLjXpq+P1frnflaN9U9r9VszZN0mnfQRdm01OdXqOZB8LtDU0YR
8Plg7NlHWdbitLNx0vlsDDZUHLTEtpCdIbK9N0W9X8ZL2ldD+1xReIMx+O/aCGzRMYmRUiApK/7B7TLut/PD0kNQuq+5dkqRs1UVqenWVtm8qaNR5Vcze5GtZl4pdWttTzBVCzINOVpRwg0mwF2Gul0ID85EMQWJtpEQVhhLMc8jnIdxm3Xz1bhHde4iLFwCSN/0+N+ii+0AIXSFvSur2x3yWXfYz3LsN+HhuIrFkRHQnolv4lG7AuGCNKsGcjCixd9TbBJ+aEdovk5N3xqLYW7U00WaQYpjWWuRQW3+WJr8dqejx7ohcT5jMXB5BUhyjwM6DIC9TsiGwTjNvuFcZpvgUFVJD6YHoLmPcRWX6dklrOnAFOGjsJBu6oq+LStVJfqem1UlizeiJ02VcQUIVYsUOQAAAote5kEKv+3FcRjd6GI/NFTB37AdqSrsyxDAADV1WG3nTxpAzNhh/Z6p31jGS+mdooKbGg1oVYVqdPRAVY9cHL3epWYGQ/smiA+ehac2+TFMzMUFboficslq1/MYoEu44nZixU1/4ajb7aoG97SiHm9nXVFoot8Js0qMFocBi7qjm7Gjsj76HQPjG71e5Omvu553CCuiNHKTfhziUHUtVLhh7BlS3pRl5Z4kuIK7GcXRpEwXq3RVvyivcaFpvqOUfoWYZKU0Ye75XpP7we78AdcWIafq811Kv+YiT+GjTh8Cw7/q9I1xP9Gdh6xNjnd94hMj/yikIIcWGhdY80jEouZYnWu6Ow6BF9CiUWiH4DPZEMhR878/Ao/+F0YAPf0nnoUl2jCKKFQN6Wgp1BySdUmhx72+pw1ePoWjDT+LE6V8hvQxL59KH/6ppoEJkK8swDuj1wXqZR9Mmd6lnb48ZXEJPU2NIWtuN7ZyjFb/
R64RuhQH3tXlvzyaKnbdawu9jSx7AmZer8XBhvr4Hg/kotCqL2xhBBGOGU3xuI7K6QpFMWB07x2K/Ru9mlKrQtg76Y0fIeYR2rhhTCbNnS41Qn2TgzcFQS46t9/AreqmnUeP1XR5vzHHuFlCCj+9fpPC9KX+aJvHFJUOE2wYW4Lu/cX+MybfUeE6egMkSGl7CExvozXIaxQ4IP3TnzrR31bpNwAdz4s+Ww3DEccE76gv+7OS0inEEitI0pyJbzptAiFE5hDx4FMGq/CIm4c8IPSSEQVz3cgR1qQvzEOBFnXLz2OKciwPrx/FvoePFq/lBSNF0iDi0uvZ2nJWJ7pi0PqSfgiGwHZuS8kAvzykdqtR308BuxRQYearCK99B586wm8YzujKRTNdNYVRxM/oLBt/etJHPy62BY46QmOIfsr9AUOD2SAryWGCYPD+1eAfzOVQt9wpRd16gQXdUlOldkArMYcZMvSHDpkvHDj6HUViv4RhSgqPPAqVVYPFb567nU76jKV10hv+kE0S9vAZj8gk0esKigmMsFT+9IFF+2TRvAEWjVpHMxgSP/2lg7u/nj5CRdhbDnAI5ta02A6Q/IVPULGyJPxIZ/oGoZWuPB0DuUKugJgfLrptCztOY+RztFU0hoFAnYP+E/2YVBUt2utLQgUeedQB7yyn1alGjRKFyHuQyBtt8B04FRoZm44EwNTN9MRs5RfgPliIuuE0QN6grnaEn1beoClu2uB192saWqW1u0dTAnFcHz7yyRsLDMU2SD3wO0dsbYHOPovSe/9V+XNxygDMxovSrzlARQi1PY86/bLy+ZuaNK6IxuOO4fJX4WenOL6vQxBhdLOr5Vf3sXf+9jG9qLhWpegkuPJrpaQnF/W5+7+rZ/kSH/uuPqZB
xF5fHUiTX51HRmVZKuqlZ6EmApylT356YQOgEv5EZjc619f5+mPCoAiRE6BR+uXSwHBtL67zO565o+1gFIm09y6vs9VE1KgNDEwDpepcAwknowgJrynENZuQKsjlY/Of7XldajnbEKslrQ8Bgs1Jmn7+UTjKaRe2VhCcCJm9IeBqi5JZu0O7c6auTp+BS6IyPJ2Tt2VQJyIM6BJRHgX8pGaksgmh2okaYnJRqU2eQsMhhvRC1NAl3LVLuKdLOMNZZP2+xyATIjkUDQNqLPRMdqplPfpim46qs+cwFtOzAWdAFFVsPRHndTkgtFRX6qtrdDAcvCh1GEg0xLl/4vAl91jUVgC4inqk8MzvlvvES8xYtHTIMOiRC/5fKuLIwiUfocqnWfSZ4QN99Yb365aIRpYu7+/KElHBQOuqfOZoHZotC2PrGzzcNwTz14pwgTQQ9mnYa/Rg9R7szRWMryLardLAH5uld84uvf/ZtQN8Ls75/Og6oh40uiyY1cTIAy2c6lOm7rNICJbY/hIegrp0DmRMm2s5+hm5qFLXJvU2Lam7+RaQo/qGl2IeF4gn4KussVIzYbzIMjs/z2hFl79+k7CHQ8r+5EzhaeZJYT6Wb9fOJkwY9C4zs+ErP19tHT+UO/5cNXxvwQsUd/eIm4ECpy5BH55ygF/8Wd3j4Io2SnpLPL3oRzeIUip/ZDqJAL8fQOVn+RuuVN+WA0i4stLbmPj96kay3tmrZsqN8tB1dP44mNCXbwBWlzNn4XWEbIx0+ku8/FMFBNLi3XhQemhslCsHXpeU49LlNghuADDJY8TW1406FyG8A3pzI29tDFP6HY3hPVK+q0Hw2zFG6enr+B7uPp/NmM7y9QZaemPim0879Zts69AK823/tc8SFc18Vsl8
2PzPGtXPqmU+Uq3PGv0vftZqonWUrg+RuCx1LnAY6+8QdtONSz1zN//1f3zl242D5/v7lQ4w0nLrLO9mV/Muumf7t7vrAM4qj7vGcL7W+Ewdr53vdeuG3sqWQT7IokTL2vA53XXCnt9KBCne+BgE0bXkLW9iPgoVbt8n0p4wN/cg0KH9TIKyaNUyu1R04i6WkqnMXJjXDPFa7PwDCql0gfu0Qcv8maeW4J+a86c8FfufAF1fR9pu5VdQJEqKKEG6gntFuhhcykX5CWRKhdOyXBmLUt0alYvyKeoN+kzlXMin3jMFmzxDCErRJAkxzfmsM9b2UnirFtvby+3tlfZqrb4oWty+pD3774wzHK+9veAHJdxvD9vb2tuWIpn18181dMHXTm6Wtp3tH/GBX5FdGupaBwaMNqfveswkTFhbe47ZmrhVc/HF/lneG/3zqfWg5NyNisQmJc8Av4XTWEGHRLTnquNojp6ve3zU/6iX8nfO75n7ykPtB3vmPvqOsw4fTUuTYykOx48JHX5UeGb0JtrSj3vEVfo24z/gD/CYMwnbvr789Xx5t305ppjp9fTbN7iKmL+21m6+4A5fNw/Mk+mbb8TC+KADL0Xgg0nRpVnRBDk8YW9Oa5d04YTh0L97yuN/p4+f4ONL+Di+PXp9gTN1v3ngSTbnKZZaHMamD+6nD+D+d9yRvm+dDwRglr3xmxbwe20tMg16o69wubnPvp0FFpkCd0qBI/MLHGGBNkUgNbxE73/8XW5605cBoPOUNF9k4JTFeO9v5d5tj867V9cGSyXn+/fad/wbv+hevgPuhvgeaDKrnWNqWYE1tGfugYd+fNPPz71ev9TZ8OYN8qUP2zreTzJ7OKtDHniidLjn+Bdu+8wfFK8/3z9uCz5ObPXj
LMjsTyTfp4W9nJj/zSdYpJpr8FNuvvjPbPEf6YCweMV+u2tJ847HfytHmgkgH5JSer7QQAwwsX+Vnjke3eXXyvkBP/3DY9ikKe0Dgt+8ls55eHXJzpngvz9nAs4Z+RHaK+0j+d0+/523853F0zV6YcWm0UfmV3CEFRRyLOFeb96Eu5cFmFt2BVNgKFu8TzOuEJDXV6lv/jR6jNNIHnWzsUhXSA/Px5OS+n0sEqOeq/pAdwbOqOHaVla5jlBYDaYrW6XUCKep01Bj9CqTADhPeRBafQ36uUARMruNx0/2GpU+rwPjlzflJnL0quxZWlCj6HglPEdFrQgG1F713i7XMxvWD/xEFRPiQLw6M8LKg7fB4kzX79bTragFSPjfghxgADPUKqqwYDy+VHhx4eli4t9/VV2TIbxSvVY0J3CCBOUgme0tTafVGHgwvJpO7X/+944K/S/V7yhLS0wwku5tmDw1xsXAid7kmuioMHyhenyoydx+vNk+hwjwXZFRXmo9iMrzynjGhCpleAHVuqbaCx1b3ESn8Gb2CVm2UfMNGmljEh8T/jPtwEcQSJLZkaPwFlfIqnCIDenIGgI4bk/7zVHZ14G7zOHEP0r7tz5PmVEOE/haCYU8kHiHrsek7olvoZgUHeyJX5v4h5LiDgb5+IfNU9jULF4vFR6ECiiUF250odxpE9SZD6NFfETzgetg3S9jOC+nvP5tMz6tkUW2Zzl17V6FGgnxMfeznfeDTsOLfUQAuQdbb9Ma5Iu5I6Sf5Pd4VwYHY+9+eaF7/cfeVzCe644TopIz9S0d+bc40bDJkoLBdVt9aqlG3gH642c42ecJLfKRCzi/863CbPbYtG2KumGMwh5q8Uxuaw+9156NLbNIu8gmwISolm6DQ3xjocdB
b3e2rm/QhmXdx0lLc/m/MWzSBajInDtlTHfqnS0UfJeLpFLhz3y3CFZxwlM7tpFErVPg6oY1BGue7CeBI0+vjCfBup8Q7tkbF3ut/yZUL6ZLhLUo+gOTENRVE7QVwFNNoKBZ9yiCdxA6Rp0XHzN5FSBxK+pLySB4YjL8jadePquds3VLBRBeidlgP3nyJDeo9RUDcYlZuL+APNNUeYLVziu7iHPjKuDhWKeCCipqchQNdmZpU/VdhXPcZAsR7lCeb4F+My5rkBtt6bRQQjZ27ri2jml16Fu1UqqMC3prpbdcHuGUg4T3xoK0xNWa5f4DXvSLogLnwi2ayu9/EISHOurK6A0FmnaIH2Wy/J7lx8wv7d7U4263Wn8gfMemKv9H+7I3Y20D6tWT+JYTHvj8055XMvlsTj/26xrV1tgzgcS6RqjIbdWjCRNjqffOArogIUSjSgZQ+PpACZ6BOZGPeaNnPJWkdxODZxUeRY/Bpz296b2l6MUm44bUg2hSCLTjibqi0lxxl4KlFViHcPKNhNQwiT5KgOaUItje5DAEWhu/YtVods1XvLKk1BuX0lV9Tc0einUBjohmVCGeY84WjW4YF42fdZA+fK7Mo/XSE8zqDBAp3fVHq6XLsx5vZTjBvXvZ+3+G6KiAQMgLet+3M69oe79gcno0Qs2VWtN0H6vVN7dDbtTxRTIGFVUS5Z3F3rjQ28zSq1bj+lEKt1Uit1130/l+rEBHCYJvYesNj8owEd4aT0hBLADFm26WkpmRTlNiERIuvimpGva+0jvmmRRNnJdkO0a1xk+czXJ1M3fRLzXgjmpmv9qoTFJUcwVw1hFcKb9TCiooZ/d56gEpjd+G7NxQnd5Y0DDU+zx4X6MTNsONLvqS10/bk9l3LMjI9gKz
3M/Plcs4V0qapNdTiCyp8+dF7RHOFsbmcrY8zPHaoAIBGesHXMNYS6k/ZWCEE89kEljVbxmtR6Qpy2hn3YK0/Vy3mB4pT1k4KeSIYESvp2E0HbStlUeZzcBnJZoPz0u7x+k4wk6r9RnPNswwnQ6d+Ug1iih3lJCmupShDPrzyaw4j8EjTUxFycyQFeiraumrBiCpCjuTNFUktRGjSakNKwG57hXK2Lfpz0biHfnRIdp4kJFOw9aEDNaqvWWnXP8GcZzd9JsOlGRU9CBQKS/moeioiZDLKjhuYYjjSlw7yqUFIRkyrEntaAp6nLKG5JXeVzzNiiDUCOQr9FahTj7FnXy8frn+LNOf9sy3G6RpciPlFpSMVMuWVG91655BEpM7WEmwu8Cp4d60DQtP/xSx+prEfu3WGEqidfnGHbYMu2A0xBUSn6nfHZd1NBl3bZaWkvoB+9FQ3Wt1W+uRArwMC1lzsJDxiRBVcYlb6Z2wa1PrMd+QTlyw38JyZqHyDOzVYx723AL44gCIHpd2InUnfI81oXquRm07JyetC1zlbEfJCkcg0VZXyLz2NB9WjUZqOPtE55y20pTbIvw8mKodrtLYUt3CHTYfE+TZ+5TPAoU0v2oHstzmVvBxLMq6DOO5CuKGdB022ovf5onWEpLyTl18a2bxlZqGbOiMrknkNdonPy/OX59x7c2B+qhvxDpfBDzAk1xI5qg5zrnGfb5DrXBkQwmSgWgypM8BpM284hw3NnDLDiJtb+X7a32KwJQr4mYMzI1zvMt4jKtk2hITYw1T91ocjGBzGZ8J/67i1TXd4EJJMmM0WT6qsmU0VZO3qhEpo1ktCxmSkMuVxTiI5WAJ0nD2xmGvsKAmJlN0NDFxrcqF2pT7FOOqDPMhWcwBUBmX
KLkxJJgomeOUVSrKpB7xlD09bH4f9AicXtDnYkASP+xlzI2234AgFWG8hKukn5di54mvXzfiqwitX/SUl3lGjg0UoctvCULvz7xeyKvafDdwAopYqxJ12F0g065R8TDIibVrAHhCsVbzOco0IzOKqxr1PgQDOt4tzSlhU006Ji6oe8vKUW2f+gbbXuJcYesaQZgJqA8z9uvwvKdgQc0K60JM3sNzLGMtnmfE4kwo9uFJqSCcUvoDnhY9pRQFoppbyMvl6DWOrv1gbf4zyOV2Zn8gJ5sH2QsCvZWxPH5exrUg2MzjV36wwaaOCxTbXEijwBwf5ehtHqNNcDvm+lNo9W45rkRfqoaWlnhdVYRlcueLVSrUTICr5XxlS6Z7jnkNo7NwyO91++YPBH3wWQ0LA/1XeK0mO++ez25d5XgQ1pePNhZl/QpI7S2qxZXkGxZp2HdSo6tqv/lU87oauYIyY+BBDxGdhw/gLTVpytDpnsgjrwa55c0xpcK4Hi8++l9gt06L3a46LbtdeSq3Xdlitg96ym3bLLdVxegC1z2otX/LS/2x9BDDXgAJgmuXJn5mSRiKW8e7u6Jrw/AHCl79DAkljL0gXW5tCsoZO81uPcJHVJjULcIODYKJDfi4t1FlXloI4cgGz3Y1fnBDyaSxRk50z4SPLGN+r9DiaEeJqxkIszwJ3OIxyPvGd0iRTLLM5niMS6JJ9AGu/CI9i8PwtboyWc9SdRVELGJJtx+XcEWJnqB8S5uWpym0HdrOwPWNrx3FdmBUIUDoQgjHdZP2xNoFCWRDVCStAtdCphq6MAyff4rVKHoTFe8YIZBv9bk9/p8YFt/EM9WoCbX25ZR3K6SJutdJQ1fBmk5zMWJCbDsbxtapOY1kUTN6eZ8mV1F/TeNU
jZRHKfc64oYmjo0DCvd0W0LWeAPHiiO44ZFJKCa9AiEg9YYms+Ye+EAX0JWKGV5PsQ/mDsBazJBPLNMAyhbkj7SBfiLq6mJqvwfx/Rp5pFWbQdJ6gAcQEJdKsYrV/F2K3uYba3mHyUBgFn7H0rcba8JNDk8ahi8zZqwGbVbBvPGxw/Ml56ZtpL/MBuf0uNfT1GXsY86p9rH/3xWrDW3UhyXPO7jAAozsfZlR9SDkpxidcrbvYNP9bL+cBEfASv+/HDr6TRnS7klnZ5c1uN4vlPIxGjP/hys1SW0ZH7EfpL7x+goHr3DxU068I5izz/4Kh6+Q6j/g0ibJ71jJWi1jExZToG6ieZHZpTpgDZMTmYwCeRKjddF7ygy6YxxsTPApRfWN1iVBDh9+O42X0uTro9sKDDLPwcTfJvRr0UNeHv2Zr16I0aV3yXEYHgSs02k63Nj+TVevlomDIh+ow3IMJnG2mljRM/78TjFH/37SuUJDOWPvSPSqRWpy1V8MBayv3zIZxVpJp39dbx1Eb9lu8tVlVs3y0b9UFeQ/tmvUpfKBBlVJ7tMCjNSTamOLPh70Zlbu8/0oS7TVeMb61klX6pRz+6wXbesqM0g18u/OAhVuLnjBoQLBWmx6mtLpeaGb+n121pRPV0RZHSYU8lhg90Zpp8SqC7fIWn0zoaFvSorbNHirT8V9uKQnQk6epoxYnZC0/B7nSkgRDJ0k8kJInEB4EFSAhaGQDQD6S0qKmVcCCsYG0QNaOSvA0LDbwdYbk6VZCcHG13gHQnWCwvt2qD3s2EGk+YVHUIE5Znpo0eTtHrBpWmALBw3D5rdgQ4FijJZF6cvvuV6T7fEzfNQvswDnsX/9jq4kuB6m3OI2fgKjKrxeqa1JPFEAJEIpyr6xlJQV
rqKc+0bzVjLtMmIkHGSellXi8sTrGmWAPoXI64UZESutB/noE19zLb2Ky/FhhO9W7MqPOmQefV+m36LQ9D3TwyDLV6CZAhXngkvfJ9xLmXa1snAUEk/baFEzYAMN0NrAGKOIfDJ2TN71cS+8BDsrh7MtoR4mYL68K/GzwHAM1Cu4dj7hpUuMf+PR6EOyqoXZ6i7SXHi3T6UzUzVDE0YhVFXJxKs+tZ/Cq5CBzdUscVAFeGOUNcz6bMzcq5OaebosF0ux+rodS6LoR+pLR8hgxKkBBrENtUwfE421JKfHGkty/jiUceK2AZWM4sposghjX2YjQKOLCPd1Wa9BNxiNyxBwsOWn9qSiIkmG0iNxFC85mETSrztM3wBgT3cJ6WijcAc+EwkDIOQBeWLxwYPRJ2W+6baoeaBAmU8DAEfZLCvsQVRgmi8VtByCfbkKFleiq2QZKIclK2rW4RVa5iQojYaNIA9SHi42O60YmrP8/cJo51/Ze8qVlXLlFz5cqQ7SZnnCmWdKQBznAfUWu8DdqRrxNlVuB9SJS/eavIvnw+RxV3ZBYI0LgF/HpwQp68GlSRl+RNzACtJbv+moEX8tEQaxW0FF8WLIxqZv0DOPOKP0wv0r0YHLWISuGISXeHQfNH+pECP5rZ/SZaxmXrQOKSRoCoV3iKs+SNgEF7ZojKRy3Jf4x3rcW5JKT3Aw+nzQiZVvZ92zSZTx7xJAmqFNVODgtGsgOFJ3BlGc0AMAj+akwTXp3N2+Io4SgN44v2YX/bzp2I8rRxP5yBdd4OBdj3zOucDRaAFfZLptupB5QMHr1u+4625XzeZr7d5W+o/vFo1EHcy4/fRx6i3b0kJ0Ib+ELoZOdGVuV+QEMx2+xLVRwM5yu67ZbS3g7h0l7J4T3ehS
NtHkQU767U8YUMPwN4znK/UFh9hde6nCpO3joxpgGL3Rb62a2Mc/jzvXPa1darBaWFQw3TlNjiKCPHrE4OvLgH9FHtuUtVVINNVFHWW4E23WF5fcLSeVMMKtrProsF2XV7mWH/Zluz+JJkTN+QsKXT1SNbOK2WCgLeHSSU+3cCOT+dDWQKALywIZUA0IKTwF/SDztsg2mvpCxtzqhm5d/VMKqQefnGPoipJqLgXNgFxkZjjdqABPg7bAZcKGRjAyDVeOK5icTUxWVruEdNYRRowxQrjmGyuwsJOtGqi8iiZO86jXAnBHsjo8So9Fn/AejEehjEXNmABwdOpCgFiuPbQM+unzZtIzZ9PKlGi5Mg+kydkFYXzBDHGkFMMn9oy5omQT0pZgIxxTEmC8nYzfXXC+trJNw4ZjwVUfk7jHvdkSUitFSAFoDwws0XnraScW581L7jbOm76OMaFYP2yPjpkaQGlZNj2jZbF1sdiGswByzO/0UA/jMKsrizTxINoHe5ZGBGQ+64UcY/F0qVDP+Xt/7Nr2zNt0CnS1CMMbWj3yf++1CcDC7Ggenk6/5jannrkJN3q+e0iUn4NZTtAsDtMKv+5pJdueF1CvARd4wZVdLQFFCM6mUjztg6wfvkvvMFpO90WwgvkIDbPOJyc+kSEuxoWc6ejI08X7dWIJQazzEbDpI4D5Q485WcJPhlWQ+zJHnht1m5UHkJvB2X4Hs/PFBbhymcxqN4r6Rz+sZw4wdYGC7rWC7NYp6zoU+zm97rJ5ShdlWtoYh2nVudJqcklwF6ThvEnsVeGnPC+AWwxAQ1O3eQy5PQ1oow53UQRvl1OhiCH3DhNILReasC4pHYUd3JmKS8JLP+28QkYlPels1vgYkAAEIFWJFMEOTn0tkDic
tRDs4Mxsyp70FxZmjr4cfp15NFeXLINGIs0B1eFsyTUWg27BQ1md+VoCEZfcfNCHa+cvIUnM/FWrWXihky00rYBvT01S6kmRwWy7yh2jazOt749NSGR3K7BPY0QWePpwVy0L9+CiA7wi3yIvgcuqe/pccIEbZ0GomveYACU19U2P6Km5fFRdJgkMgFjItbQ/aWprigSQBzK3w596XvGwd2j+FNOJisObRRZakLvUxXJpw1rMEgY8as0X6hHaIfe/w3Gl51cnfyGE9InDNyXVbQYqDCzbtcBlZlGEDaTSUmHJFuR1q23B1WFSqtNf0YXbXgFRynXFfIAsV7DreECnPrlbQgyzBw2DlNebtVBZHwX3kgEixCb3RmMjpA6Azb64TBs8VIzosrpDrZS0Q2BeZu/xmZIwrm5DWzO90VjYbURWAMIowOvQkz9heMCZLya7pxOTXc/xdYr3RdcuytRpEeRosZbLx4hwd88t5AjS3iUpYTtyj2DaRR+v6El0Zfgmlw4Vv+7djsPEya2KXI0Id836Sf8dn0srI9Tgbr2pDnYC+QHBavUso3peN9HdzbGsOWGi6awdoy0giw42OfGCpYDak35baXcdFrRT+NpX3pkLKbcYBP+ral1i5ehe1wp5ZgtXTUxq55IKGz6I/ZQ0iJTpe3Xz1m8F92I7SE36pxdwEWa4BduEA7HfpYAHXvSk37kozOC9NfSw3d4JFxm70/Ow1QFwkU8hWduz28zxvbZJXY1nErgbhdRVJXVAuD1gAhiBVuw3MdUWTvr0xijGv0AEsHn8RAKTL4yDaQQraYizBaB2cuUo2h8N3HLrGxL/9NYuX61Qmb3AgiASvvyhd/qNavrwO32mVQ1aYjNzM4q63XIjM2SYFJCXMjPmFBLPyJI5
Y06O8QeKHR7c0+PfomI286xx+WO2isCI2ES9xeVEFHbjj27ehtvP/sIKUkoBsJ4QWkZ6tHtxxq/QjCR2n6aMEuBvMNYMGxsawFkPe+2eNoRwzVsNui1PZXjUnpGTy4CZRDcNJtCUFX8sKdaZjqOoDo1e64VxUbi6o92qmyE+02QS0jX/1pirN5x1UN3os70/exlHlQmAX6SGqaJuH52Tn/5Aa/fSszZj+mN2n1B8TrABM8MPY7fJLJs0SFG9crAjn972Zhep3LsQ3NWN/SvsxHDCv7gfNXIPxdaJjYNII3aNaG3k2886U3VpK96Zw1YB78I2I7er5sqmNd90PU99L0xiRWtm5bZSYMXrC9xVajNZudB7gaEM4/LPeCr4aTmNQFTLu5AUgPF0SCr/P9uMWYRjg9q3qH+v18MglCgp9FQPcXOdKKd4OEGQcFLqCQ+9Anj/xYNxaQ4Ouz3eZV1w12bFD7cxrG6+B5vc4B6eygcfhizrHV64Zq8jK4Qhf1sgwgNNIsuwwQ+dXehHWERgKMlAx5umoQ3Zls881FX1jQ+JRaN+Gh3qrypr+jGsbssT756ek9iJPnjoirqxCYyud5YrTN9K9QzHOIXW5zo6N3wbgiLUjYdyV8F62fr2S2i+PZoQSLpbdO4LMrl/kXFEdawfrp8hjcT0RqdnjekLedaMMZokg/syoqEXFYlQ9IoO9m53+jUHWuzdxnxwu5sjntU6BzPLGzGkEHQeUGYHvAD22v0uZZbs4RLY5eeOQ7DxDKoWQBfpKKwQbOoUAXfBDwULOUTqbZLHv/CbKhb9+a/w9mC1U9bsDRE2B4D52G1gPrlKGyN/Qpd2bNpyt9mkWelQ3hbdZSIna/qD1IhPFlWEL+pm6JxCxdPf6QMGVMRFpJqQ
3WcryGJgovj9nFuTq9VdqD9r9ac7s96we4Iu9XWCkeU04ZOgpb9wTdiZuvf46T/f5kY/CSDdr4JsX5GeeeMfqoaxBugqc170DcC4MqspwE+96AuBqlTwApEq73XZ43TaKxJm+i7P5OGuxUSMMwG3u+gSJneBZVsrkxNrYpR2jYy+w00Koi1t5MJG34ouTWYat0hBEzOYbWaEQH7IWoEJJs/wRrCPx79jgjPX6853QRNlfvo1JhJzfQjomm7KxQXjehjB7pY+5I9ys7GnO9qKiViNPb0ZnOURV1qac5bXAU7Go+h8YrnKUfl8tTZppHswI6+/J3q3i0oqoUXlVAwE7bJ5ONV0NrqQTlcc84hOLmsQursKfy7En7Wj0W0VpcS0pHuiA2YjfW0OnxjBeuha+KuqZ/VcQCUGQ5gemBLNuKab7TKg6e9PAdNNi3k3besKZdSbIIk1jHfAnwsTunWJkgabkpAEETZziLxwVi9Ev60wVxhsaeBSBv2LeBHQ/52xBbHSjyqTBSIfc8EvGu1EhJ4iwAAGaD1b7WymBbdPk11SO/zadyHjrsfgMRkCCY8gfxU6aILemHBeHrwy+mCpU/21MITwcDscfbAg/29djdO1U6nfjH6IGFpR78vArfe4usKjrYv8hW/+lzl3/ptZHNa6I0WNo3KNY/J6mRXaPx3p5BSxRs3cqxdiE477niIIoxDOm5ZArQ2Mj1Fk+hdbBAx+0HlXAIsxqTlARQXlNvyB1T/6I+O0264YnenrO/pBLf1T2sIBncnd0dnS0tdX8EWGFrqTgPJvWUfxL45DVjUTxYhtDEQAldk6LCigNa37Cr+x3lngvX6OGwPyVSF+RKVpp+cRhwCOdOe61eYFLjJhhT0LHs09HBxOvYKJKDJyNxMT
pGiA1Gmr0KAkdJgwsHjKxMq1wwHVnAkbPu4AOBDF98B6qM7xiuZimU1AFgJHYLOmg57T7nEspkYBjAujNsqJtmETQ8eppMCEgO5gqzwnvEhj+PIdY/CLO7hkGX8+/eTo5/LNWxRrQqrQNMVe+H3X4M3yEcdyelvpWJsvSqxS0LJYK5VWn+uuUdNLwOlmsmvRjyB1Z+Dsozl7haUy3YQoifDaFUE4VDCOCoMGRPNYm0ZTxmsp0Exd7B6H79hKq7xuh2BnSKpiKgIYGNSWtBJpcDB0wFMaUdrJcPmYmoqvk2kVIPNbuEqTCrt2BWYl7RoTw9XvJaS9c5lQ7UYokdo3BTiEFtm0go1sYBuKsY0lEs3jcDRC2wFfTNnJj97HXVd6FtXSRX31eVl50M0F6QH1a+OwGHvkBwws8JmZ77LSm0IhsiSzbP0KIXAcLfPKDE3GjmnE2BYSCOV5k9wGLQYqUpG0CZ2vwySvQw/0Kw0vQzIHdU5njkVHSDXkerlArrdOYySZguf5PokGbcbWbqZqKsIuXLzhwUnOsypGqF/ImJIg/TCaibxBATs6cVY7r6zbJD2MO/CCw4bkuFnm6Eh4LUKAEDSCTU9DhHjKdDeqFOJUIO/zTWgkKP1PlDmkx5AGTuGj8Jgsf6/kfkx6uCG1Gc5WBtEDOsizACIi8qQ0tylkLudc9CUy73QNAZOkY9S6WkS4g9RBMLkxNAb2SDJA4D+fp9Os1lDJfC6YygD4Vmn72SFY3Ugf3cwGl0XxRInODiaucxVI1Y3GOjWNXSQU85qSpjwTibC0vBX+UzYbadYXpnCqtAdeRo7gBq6jY9Wn5ttOqMBQkQGlAg7u07TrmckL89SW1pyFRqFTFXOvNRHUn9+S6DzOabP3ebkxpcNXoGxS
GIE8aYhmJbOaAgbW9n4p/aD0fs1ETUG/4FENSiV8aJ3o8ap9sgg08NI57jkJCUohWaWDAXVNoXsl4+rNECDfBl1aFyQA00AoJzMFlCliGu5MPNwCc0s8Xq0F4Jbd5JaWL5hsn4HtWw1soHzMEDH9Xpm6y7GdVqT/pb5KDZKm/7YYQznA4ynzxGZyqCcmKEjNIlhH7Wzb2YCDMeMT4rSDycRqo9G3qtiRjTk4Jc2sxtUXpvaOcWDdak4vZl8KmEiVcRi+mQycS3T9/7ILCSCwUQQ1NV4FCPSNp7jHWWAEgSYZUNN8ZIyOnKRlIgJz+vTzoxxOenq6luUFI3UD5gBwSQYQe8jYt945w/idyR3j6skghXa9+xy9exgQ8JjtSvMiFOnytNo5o9U4x2RAMADnRhsDFo8nZKKssSM3ohxPFxO2RIFG5u1ZuZC8YzYkryhLAdmQk1uhX+xYDC1M5XdloS/q4+honN67QI7hW5HOUEvL8K00oXnz4/a025cZX2FQaWANIohG8nTDOlCgyMBEpKyWBZvRgkXCH7+rpf4q81d5h3swXClLmWu+DXLigxroxJQV+BCs33QrFjJv0y13Wvk10JhO9uWWMS1XUZmmrVFbTasl86Kjsvie5zp2JVJFc1X0vQKzv2Fzycp2HuLMjT1kTlGg+VEMBbGpKDJZx8t6C6SdCPk+X3O28FV1SzUaorEKxHrcid5Z0hjNhptfOsP7X+g1VEt/SqRzw5QdYkU2Ftn1ZbGRMIUq6vLWRavpWoqriqhbrxmplR4HAZJfunQl2G9URXLJDbrkLms8lx/XeI6u2iu9O71eqQwhClMaeKsKSLyoZ3l0AaohQw847DadkibRAStydHzu9Axc73lyCP3sOdEfyR8gBy5TG+yCReU5
4A3MNglw83pJmVBR6aCgHReN1UN7jBwTJIQe6c0L1EdE6Nj4sHfwFvQ6WRJJvKGmSI5+m859aoMqph+8Ezmc1yPtkc25sgYR3qEGpMr6myajDGGM3gOPC2+9c7ZuuOrO4YMiP/8/ykCWpXM3g1aWsR9668VaGNoOTVTw0v6RGbTIoJniW9BzBRC9qHBoBKyoNE1EKkhaJyk/joT7NsLMTOWr0tAxjjhqi2uIpMIMdknaEH8op+TQ9EFFfMh+AmSUiIV0FpB6oLrW+bJyI7K5WNBzsC+9JawDHJE93IbOrdGWgabX5Hq70gOMix7zEKwRefn9ruZzaxPJuQ7Ro7baaV/vLIG7XhtGqU0HqIjKnOi35cPaTD+22Y5t022BtrhtXr9KDTWm4Iye9joZLtaiBzhVGP0oVsnrXKeOoNkpbjdIqRgAUkH6uu/AHfcEv79GH0LYigmaFTQvcOpxPjWIcP+lmojbQ1JndcxMf+6MmmznyRkcsypO1eW034xemGl9ZXCpvChQVTGgP9hgtgLACFl0iVlfFiXtWOp5XCdhxO2GZHxDMku0+84ha9F+RW/ZiAUhSfl+cC98UogZsCQVoRTQqfJwauXTpZoILdBYvaWtxWwp+UROPQmhnsSU7Yr0jUWta5IQx+qxHNfSP/o0TQYkesRmxRHmv6aqx9NwAcU4bTiPukUYjcUhzAsbsDWoaatlkldD+6R0uSZD8rOJyb13H18fKCWKOkFQJUaa6FYEdYuwr056oZyCSNSNWHUQjl3CUg16/fRKrsJCCRVQAqTMQvR6T92u1EIHmZgZAreSjmyKpSB99K9AR5GQkVpIyjXuDxVtyAgQBOhOn00kXBK+EELNaOcM86LXefWq3TvmE2NtHnaKla+/0CxEHuKUF9HO
tIy7PqYdsbTj7v+AUBtLOxTNxmNWJsyQmuUsCprioQt9Q2FLUF2cliDwbM7V2C01/tUT+LJu1iiqdwI9QGdmYiwGqLZugZ0y5tzJ8cNtYU4QfgpmTdD4JenGtdw1wyIQNmpmAS2q9hMbd4f2+LkYvCq8wo1bzXMxaTqz1b+oE6ezpW07GkX8JhNFfB/0RmB7QVCGUHWfiLxFS8zcHYzbm412G5W4rFGuUfwFc+lVsbIMfqfxreXVTi0xoGpllU5kDpRVz3AaFd1UBHdDMKf6CrZlcajYgq/qZIa4Yvblq8BFkVF6O2Uq5Fd2oocLNKBU1BOG+K5VYY8VA2I/g8RBzLPuNUCtmpsPn1Dh7mEFUmc5LnPaP+xg3pvuryJnODYP4qkugFRD1PLtp2g8jNR1hkbqL1H+H2VfpcIgQtbbhOlkeQ296J8Lwi/o1mg+TIjmSXdU/j6BZAdoRx3kJR9JtxAw2jmYeu9fxdStYMDS+gievCu9J138fcJNKtHbSsJrQ70I3hjLJWz+VZSPtBvpyldwRi2GzArP1gIynqzGpF0/Xq62cyMt+kcPFjHPNPN2NPMj/4RpAJw/mQcVGCqAhFKRQXll+tHbZFGOHnMbVXXW5FUZqoUf037qx8glA8mCwmfES1EEibvkAOi558mSUIl+0yTvoMGrblLTVBj2tpyuc0Q6lob/g8vlq5WpUdrsEIwwSO/7DljDEfZ0OYwNMEEZ6mM9+pnXqgYkYWoq68aqJaRY6agGURUw592YwfmwuxJZLPzX5X2fYv5Zx7xPhMhoSugKBIWw1wecmxovTG2S0mrcAWmvM+6ghsFpAabeeD4TRTqNxXEtKagz6X2uzvmizPG+wOzIFezUprdhOa5Fr1R9kxonK0XeCXahySh6ruOm
T5/0Zak+l1qMfBw9kGnf9jTlja8yE+ShxZQulje64mWMRPQ1EkLtT5RYE2+Lxu+XZWIVKWdiSapjCgltq2guImgR9Eb5HKVW0b6zDBEWmreHeXcXy3J4jmpi7iiyfzpS4C0PiOCN+i6MNhu4gE6uBDLkyv1CztWq+lC0xd4WXaBfhrkdn9ELMCB55RUyV5FQNuOiS7NpvSi9MK5kWlTyvGjaaG9QeX3Vw7tIdujlgu1ldWF53nnew9imi8vYL5DeXpS+76UgAiG69ej1AgQx6fVf+VPpjZBG5uuLsSOrw2IurYsJJxmk7yUVnSDVFqH7fZq7I2dplywN4zoi/+tQs+BtcQYQSoBpa12Snyc9eUazF2Jz/1TjBSLsiNh8JvT56UYsZ7KYNORn8WgjMYT4PN0F0hQnrL3aRw8UP/X7CB2NjEe3+Qq9kHVhFfeQvr1lta/I99YtttNQfYEWijuyqtWM3kuGRpFPXih9mPij5wpJS0f5MG8t1unawMbYYuJo3RX2gkXROuBNpTS+V+XLvamuXuoCcxjzxYjvO8O4wryAUT6W1QM8m+S6UliMsjwZDhJANK3hvoasU4+MXZY+clvpUMJsM3q3SH2+AO9LWVWkLELzmfEPHWFITwWOKwxAlnmd8Rla7ZyQBYkpGQOZ0WxAKGSHlGK/SXNLVsRRBcbXZRKRQjA4GDu2eTSKpvVB+v4YO64hXSdHujDglnupImO4GV5kWAXyWZfHjEfbGcYKJS1wL0XrZQIvYYzTmRwnDq7RI2XVfdBV8fIB/IrUehytOtZNz6lR6pZoODnOQRlaWYmrJLK+rmbiX+CYVc0sRwvHZqlcW5q7wAHU52X25ihqtRPS0uAzBRH2WaVqtPGFPcFlnF/S1PtMU+/FWC5K34WZ
eq/O1KyN4I/mUSkjr/7tU2+yGWEuS3vchnzBRVBCUWl9Ufzc6K2e4hAtQ0+3x88XmSuGgtLooJBn1AYZChFKRDBWnrIIaNWXaFq7Ts57+aT29Na5ORiWi619sIgpvcAhEJoGPb3N6OlnUEFN33ph+vb1RisUIu7SFIhFCqo13dskshkMFBRo1XINef0PELWJrYc6/WDxXYV8moTsuRJAbJc7cT080cpOXFhutgnXmA3CbiVg4+rJABMV+J30VnqHutxY85hgUqOXznXbM6OcWmj5LCadq3EkYxl0HXQrtN1Bi4tZZleRiXsegurOOVFQ0EaPkqfa5ujT+TNXt+9WahxddL2JqkwfYqoq3fGNdZNcllt5YtpsDMhkfLtrc98ul583mH0Nj4kl1Y/EMfhpONuoPya4bY0dypO//P0pGc9AdzWBBENHFFZwYcjcddLDCiqoGzR9utmy2vEw1TtG1zvIbhh+1qXr9Wk3LXXrzjrvUMZFlH9mXikyGgEGUE/9QCBmIAKq0uPEFcZNVFJFdxFZ+zLhfOWjiBnscQ+KRMTcr3YJpU6BzQjsCLjUnrrHAUamawRN/wruh400ar3ct/btLvMKBnIRr4BooNtMvm2qUWs853qiar5b/bCsxdU1wChmH0dRPkUXDo4RorOcgWZKQ3u8W+A+ohHbpAv5tILxrFY3F9ise+xK58pLryTd+UcJwCCNOWr2Aum/iV7wCQdq1/VC+M91zcSj/vrSEdWWfTUwcHOOJpztYAgQFhpFmxEy/IKw/5TbSCu7yGM4nxq67yWiqJlLmZCcKvn4Sou+YqLZxFKKieaDMFeqyw4+uMrpReU6eidg0DwsrLQMA7NJXmci8LrpEEV61qTeNJcso6a/LGztQMbcSuU2JOBndLs0
EeZ+hjECF7VOhDMG2gcB0q/LmMA/UunoVk8DcqmDIpUjrDu3evbZQlyCM9jbYK+o84bZrOLQF+PiufK2HwqbTqNUPc7i8iVdshickd8OxxJrtMxlyh64RTqG79F9FuyYlNTZ7IY5l+DzprOWRf8mnaUejCuBkooPF7431WxpLE46dwQ8t5mWja8C4J80rP8HchQqlsYyet7Aca2ZaJIvbJ5EmrRrVVJUv/XA7AcU0o9XuCAwfZA0pohho/EVeZ/D1Oy6tpq6XMdVi6QImJgyO1d2wIp2wLDR1Rqusrqy4R1QjeSDCwu6r9CSUDxArDHioWz2tOl5yhSkcGeUpwPd5IbLMLao5FKv8gcl2HbbxBu43RDnKTFHi4ljaNExtAjaBLpDpRdmtP4pxcnkx0uZv36HG701hERQgx6S6wcgccUgUbvxQ9X5fXdreS3u2w2+vG+AaLdYkcoWkoV2EEpbdFwopE884aisXhBlMcopi7qTqbvAazPQoGWGJ+G3j5qGE321hH7RxTa3JIKBxGG2oIaakTRkt+hmQQ2SgwmaiVsbsABdEGG/LduwKdGDtk29BIBPBqn7F5RsnNwgwzck4Q7G2jhIaD1z68y/CRuuNAcwAzAZlro0DsbR1uRy5aDNfKULWyQFTbNp3aZZEafUtZBMtJC+p1OWVMo7mJcEtRJhj1Yh9nijRHaPt8ik5lAfpnsl9uQCA4DnRG9xgRqADakKXfyQZsqzEMNoGWQs9Jq7ZYq5YYVQTHJKEffuLEF3h+B3R0i/XTqU12iiOp/CeU03nIC17UR/iPAvOxkYktU09ypyD5KWFHpJmLoaruV3hqY0A2tq6d2UKJJ6b70U12Nin9cp1qYq4PEr1FeEWBhgehge9Admb43Wv/THIB9sO8jt
Gl5agc+FrFwXuLXQSq+BlYmle9cqJEaJnAiU6rELRCswUGuF9LNKyxCqqja8K66GL3ZO2awtpRkudYfuKr4nDDVLtPpj9Icf8ZBh29U85kSnSmnaNTsUIgA8pz4/0Mv6WZw91ha5brFYKPhesRjwPyfM+dhU5WaxhP+X6IvxbmlWAYKxbY4II4XM12uRScJOoMQoOqreNj7c2dQvoZ3ObwN135SLtnSySHYWm819brbjHbYSVNhw7Gb+fF+0VSZEiEZu5iZwcp543Ek3mhvv28TDnkmhxKYbAHzDCe/0DDNYg5/oY8IDNmTA9vTtEAE9fDWdYsxoZdve6vzsaI4h9RhIjK8ewyNgIt+pHgq22SWOF91pTFe6DIuSV384CG/xNDgxGrPO1QxvKrSiEy2kRx93R6jhOOlDocnlqCm/+mzCSmB3aB4AJg2N3l0x0Dzp3/6dYxO6+Rp7nmjmPeKUMdtVPzM/CE8E+WiSNWxPuZqZz1nvINkHjCKUtNLyNWbfSm/WzbaB1zAxhNFq49/HdGYiNyh+ELSuArwQ/F7E4vkapLlSRUxIRwTNe8IB+/kT1xBNEL2MPXZ2GH77PcE3PAR/hG//rvsb56xZd85LnN+/3lkxfc6K33NGpycndu1vDs/MXOeMTOwZmRiRg8E95mD78OB4ak+ump2+zpkZ3rd/1/TMZHN419BIc3i3HF3nTEzOxIPxtc2RmcGrxofj1o3J/cMTF2dn03ubIxNju/YN7+O92Zl4ck9szvYMjowPD8Uzk/Hg+Pjk7sGZ4XjFbHzVdTPD07lSG9NXbNrSH+8eH5ydHo4nJ+StE5MTqwevvro5fDWemZodlmKbJmYumtx/nbODf19x8fD0THPyOmfz7PjMyP7x6xyW2jU5IYezE+Mj
Y8NyoE1PVkwn8d7B6VheNxzP7B2ckLcMx/ubI/sGm9fFY8PSUrkzcvUEj9l7VzcnZ/fvGmw2B/XCVadcmXfTHM+OjwxODMnRnpnpNYOzB5xrBnfPzu7btaL7JeeNjx+Qho0ccKanxkdmhnc1hycG9w3vmpqdnBneI5dlvPAzsOnS3niyGfcPbO2J9w/OzAw3J6QHJ+Pdk/v2jw+jjr3yd/feQen3ITnaKsORzs5M6tmgHO0bnBnZvat1vloPJ5v78el6cnFzcv8mHo0MHRCSwKBukqP9uw84+wYPOJuH922WnxXdLz3gdB9w4r7tWzfHL1ox9aJz5M+K6RfF6Y74gHPR9t50Z2+8M+0Z6JXT5rXO/unJa50RaenI8PQuGcaJ2fHxXU25NoHrEzPDVw8348lrhpt7xuXCtdIY+ZneO4if7cPTMpjb5WjTni3yHI4mhvFoPD27e298zYic7B6cAGXumxwa2XNdvGI6vmp4NwlnZCYemRbaYamLtNTg0JBc2T05PrtvgmQ4r47Lt+3o3b7TXtzWHL7GmZ4Zkr/xivHxWWfF7hWzTl9Gws3hwaF4/0xz3+B+kMlvyc0V57z499bL79Y9e6aHZ0Dbhv6bgxNXg9bPOUfujkxcMzg+Is8OyrWJ2X1XSQ/I5dbkuFqe5U25+tKJIXnTnmGhjt3DuGlv9DUHr943PDEjYytTRN6RzaTm8P7J5oxUJRSOJkxkz+xpDg+Pj0zPxOPDg3ukG2YnZkhKV41cnS9mptBwLN04HctUYMWsa09WSHp6hPVfJZ84vXdydnxIuh53Zic4y6StGIY9sxO72UQ8IJ2+d1gaKHNzGi3cPSkUcGDG2YEGN7fg8BX8OzKh5C2vHZnYPztDvrRrZmTfsPSoA94xvndyesaO
3JBQrx1WzO71wjHiSXlX01ydjocPyIc7+4eb0/g183uXDNwu9IjDWaCHtsV6Js+PD7ZOhwaFhwxOD+uZUN3suDnetj3t35zGZDF6ZT+GaFCPQQ88eMXg+OzwAC/Nm/cycjOOUPiO4ZmdONyBTpIx58meQfkzgD8XDfLJpu0z/HWSV5971Z4JOSAfGpmYHjbHV9kTmcqb9EgfMydNqXywiY+ccXpGZrbIj0w1+btNRpn0kdHMLj0VXrALJGBOZYoOCxvG4bWD47vAXXbvHd49tl/Yj17KnV7UOtwxeM2wHg3GF23svehSkIIw8EFcWjG9dUt80dYtfQObLtpp14GhSaFFzvTBGZn7gxPXxdu2b9qcbr8yvrT3SnDIy7dsuuzy3nxFF802pyebG3G4i6QmB/sHm/i5eNOOnZu2SPXZsiLLwaxMjb3SMiGWwd0z49dxWRhsXj2LiSadtI+/6bZNsdAfJuu1IzN7Y1k5ZT7/npwKy0b1Q7H0qqyhpyu85fKBgdOVE+a67erdcjA0vGdQ5l98DegEE86Q9W+vmP4fmHHoAn7iIJ6SFvcMb8KnnobB8YVYOm352FTubByUP+ODE5MjQkzShl1Y/GVFlT9YOi6SL5XDQfmu62S6CAXjdHpyz8yuvcOD+825rDhD+fPRydmmPLFrWvrCXFJGOMDjHcPDYxtxbYsd0oyvTeusmQbPGJkRDjZy9V55YO/InpntPNybnQ8M77HVgnqHDc3bg6t4BJ62DxRiJ78wniYXkxi3VzTjrdsv7t0e91wZy1zYdzraMl2Ycazs4emJkf37h023XT2cTWPwK2Hgk/vJK3hjpjmye8bZIt05sWcchzlJYvKq0eHdM/NEidyl+bfzN4Q5NgezO/Zsx+xVejCOZjl7+HfF
9C7+zlw1vkoW9VU8mZ2Ynt1v1oc90l6wd/lqR5sghCJSmXOR/gzMOP0kyOHmrhzDnHYGx68dlB+hYeFc0oOyzIogRfoTue5aqVr6DYvotKM17pIjvH5Wfq6b2L23OTkxKcdkulgYBsexml6nTHoaUqPwfG3fgltSeMXOhRelo6+GHHHqHeFlvXokjYc8S3a0q8Ujpp2F7GfaGT4gE3R6WsZxWqbq5N6Rq0Zm9JvyHEcEu1NZznR++FaexaVORGP5wol4+JrhCbvey7y2fMU8smJaik8MDw+x7KTM49MVxZgOX63HrXV2aBgr5blGBpKp1VydLbtDsywixDEijC1jOM/8eLbgCbnrEvTMdUxyIk7LTBQJThbFWenjIZnTQ9LKcekB6faRaf7nyK8sgtN4L6YKOtiu3pA142m7IsSr4x2XDeTego6XYbg6/0hTqpdV+L/41G7ytViGamJ6ULvnP/PYK9KLLr9887MXHdy9Gz+tKSF9sluWH+mwXYY8hU6FlWzacnHvFb0Xg/cYNmiYup060qjLt10MMVrWtIt7B3rlKPdSMHVwpXydW7buzOr9v1Lp1KysaHtGII6SSCChnDrJpdJNWyAyrzKVr+Kk+PXVX7R3ZNzIv0PD+2WREsLbgxstmtw9PjmdEd7sRGuNzVUrn8I7I9N75cZVg7vHZvdjJCanRYrZNgnmQ568S5nydGvRN72TY4VSlyofmcA67fRtGtgpq4Tp0X2DkAdEKLiKgrFZz1ta6SmPY+UdAi3sQxNFBcvdU86XYzTODum1i3ZyCcSQjss6x97kWkj5flrWKTabIgoKTcuw5NiEWaXMoudcM9KckXG0a6shZnwK+mVW5W8tevXwxHBzMH9Fx13eCT15xZCKI6oMrGiVag4OiYKL
BWFcZsnA5b07ckLUaVqIzhD+um//zHW7tLW7IBxh6KadgcnBodSIHM6e8avxZ1D+XrNH+F72TtFqpoWXS1OzVjmX7IBQod+3d1JIqwfKsrlp9Co1LqCPhIygt0hHW5UJ03ZmRLpKh+WVG3u395phF6a1V0hkl759FyeCaAiixM670iJcMrPBGCaUySbMCVZjyJbbGJaVkYmrc2V0iDI2JUuYEJSdLphnqhH/+nLzxxyr5fbenZdv3wKDimUJ10iHsLWnljcVjwpHFUJBG40cJBWttscoAbqVOQgWeJXoWfb59PKdW2WCbe/d3Ltl50Je8cpNOzduvXxnvH3rKzddnGthjjCvGWyO6PVMhAPPbV2enr0Kdp2RVlvx2MKpp/KeYb9x9gDUFBEAoIvjBTPUTvRsaFimsfy2egvT3daf0KBxzosTedP40G6Re8F3IWgI6V817Zwjiv+0NX5AQmmdyhk5s16zqv9scyQWXUkoa2TmuvV6b3ZibGLy2gnDcZVlmVv4s2LaWbViGv9zdlyUbonNsZE+RZ4XfW7wql3Z7SFoUDt2plvY4XJ5xWXyp/vAigPrcTLEv9Pygulz+H9nn6zQGHHQ68x1+5VU9ZbpaloE8X2qm4yQLDICQUGwvPn3cXVn7xU7F16jHnTKtc292zddtPDyvsFxCKmUwETMUFEM8xQN7Nu5Y4VdpbR49lGZnUjvakPtvXNY9JyXrJ1evYJk1ZyZEL6yfsWQ9LITX74DNLBpy87eflkB8mLfSrkNmrh4+9Zt8Ss29b6yJUFR5JX6naYQIzpsgcRI2ch0qzMiOuHVMvP2jDSFYVoJj1yJY0Hbp4h+4yODutjMI3EUOkXLeYbL7EhMtPmy7IpTRd/Y8Eq9e+r6ZdpEUVXLyCyD8U65
MRZ0WSKak/tO/w2ttXKFFeQzcc5auFRyZqMzxtmiwP9D3nsHRlllf+PnPm0GQgm9ikMJSSAJKYQeyBAmEE0jCR2NITOBSEhCCs2Gisq6FlCs2MW6ruuuuq6ru6LY13VxdRXL2tYuKioq0vJ+zr3P88xMkkHd3/f7vn/85uY+t/dzzz3n3nNvUJ0qDGhkSJXvBKCcCLLHJrl5N6pGwWsUneny1RLGw4GSZ/IFlyk03b5pNU2SApJtW+AvdCNFDq8zgRrqXXgMQ4raEg2DihtDrfs8k1yeFOADHBEVppYkFTAzULEgECjmTcmgz188S1k6pubtL9kjDk/kbPZKck5FUbUol6t8fYOL4d3wDllEEIQyhkuO+aqWYZ1EzBb01xS1XcEgVjIfc1rOJYkFIxoVxYvaoMJooZzD/BUV/rw5voS5vLEM97zygK8iUFTqm5laURYI+PJLytg7NdVXUVYwmycpXLDNqUiV8ADX9BmqdwBrG6bYI2ovCWF4q+XF2l5V1stYaxx0wbOilQ81nA0cN32diungF9mpUT5qtk6JhD2AUlNtUKJPtLOTCBI4gUCiMnL5mw5RVS0lDdqBeovKAuSTdK9ydnU76QYVAzVEYxVaV8vLFDVMDm0jFy9JcqwI/Sxk3Em2vqqaFmbVnbztRa9hZagehFlTRAoQZXI+qYMQn8ta2Ql5fi6vV/tusYMkzu3oLTd6autrGqK6KrxEkJzgamsWyHdFrVySQxFhfKZUv7JjYCRQo2vBU9cvjxw8uTEmcQgTojKk6AQbK0xRc7KJDwAUIhwncadLjFQ1NoaqZF/K8xeF9GQqFV3OS6ZxQ01rbK6Gz1h4W87nxHS63EGi7cZYAldUmNM7UZ6dIBe1326TL002WEgABffXLKsmkwZb
G+tq5eFfBLppF8K0YgSqiaqH2nSPhmkeC8k78dh0Mq0iqNyovMI+EdMjvCvZEDFZOiZO4BPEoDuGvHFSGwy1h6h2mymqcrVN1a11GEm3sGPMbz5Dkkh9ir1ucqGRxHUstKVWcxnqHgOC52wJ1TPL6asDv8XzKyKau7CqzDBqdQ3VK9sHNlevCK2qahfaSflBrENq1QagNjnpVH14sVBrBUMzrxZTbHwu8bVPmg3NlXxCmlY9hZeUpIRgMtMeCc3JKnhtE0nuGAUS88ts1nLxTM+xwfx1pXP4yA6XAHd31CTMqMPZyLq71DCTTQ524Zpy3KiIjApHpI3gQQMOhgdiZFXLgweq58k6IqFixBRf8/r6lipw/IzZyJ2TctXxNdZh3JG9CnTmp3IFMWy1jkOOueNgxqiuYTkPqYpZ27zSVzCuxHbW1DXg27QqWIvGrORvc2g5G1y/ShffdsTA1AiYQofKr81eSIGAVVXNLWEv2yUxXZM6B1JHS5S/Uh4IweYcfigswBsYDgihB+tDipKVyxvn29KEycu2+fnKDICTKQ1E7JKozYVlIV6yMTgMbiuqeN+b2wHUiOo08ThE8oYR/K/kyxWzLM+7K2x7M9aF+mAUDV7fsqJSUYrhIhsbmmvlBqh9bE1uAizo9S28ChwjsqQgffK4TRKJ6og4nICp7XqmjjsmCtUHf36SAtssU2Qgk4b2IbRcCjFSDFDBX1ojtYfzSypkp6gKBjEsVfjwWNF6TAnKq+PvzNqWEu781ZQHLFkOM1DXHAqsBp22HGMuBRlmtTZScUNDI53QuqqRxrU2N41rYcuaKmVhwCTMNj7Tk8fDaA58/MuXl7eEGvl8NiQtcgcBaFb5ttavqoIhP00hNtyz2JbWpnq0rTKhUWK0KTCb
m4EwWxvAsfGXMSnNbsAHPc6f6iZJ/1bVVSrhDvQOY0JnfxBr9zqg74YWud2JYcAUa1CnrIvZNitU3cSNk478lQU10oJeqW+wD6XXMZ2iSHXb7lIvdoyICNLKPVfaHGoNNlBN9QrMbpoZWl5bXy65XEAAN1KeOvA6pXBQM5Zino72zmR1Q1NTq9yCoIg56/rxobCvubGqOspXHVAx9qlU4A8/B71EHM5LNBqWr+FDST5+5NggGtfNxBhKSRQfM/42v0v2bgk6L8o7YWQFeFGHPHJ2ZqtY7qMdx0yJLKXi7IGFvfMdi7vJUcUrU9Qhgb1/HeXpbsKtULIdzb61QOhyaZZcYqdpwjt+vJfCAGHnsixkZxQ8Ruro44jY8cqrakIt6311IXAqkX3jlIA1kjmR6EQVEfZS8PytSrLEHUC1vimfiH1zhUMaQ9W1NUy5cXiZv3h2QEG/jSFKywJ5gVnAwePySwoLSxYwNnZPxviM3WVew7g+vI8h2yG5JueczybKuC6gdCv57Ikd9iR2nAy44TBJe7SPynIj9kZuO3EM21MxKxHiJe14BQpvd1dJsRq4uEGMCduzZZGr0qxAvn9eYYWSbusQkU/xbWvUuX7kbkNn4e5xZGRxKqi8oqSMT4dU0Pw8ZS5rxUpbiwKb+cNSVM2SJLOPDCRk8WYwyKF6wvQDEqH5EpcQryIUWAfaBSbvyEs8KYUBFXZjJGRLm0jr/BIVVI5JPDPUsjYE14raYDDEJVchwxCfJUgxgXJUneazOEKBnPkNNmrtBNtivatumq+szdA1daF1WHmocRVFCgXxZKFxwdCaca2AcxBV5A8GC1atoibA1Cqqk19mZPiEp7J5xSqgolQ2WupDqwDRBeUBG890OAKKJCtS5Xlg1SoqdUym
Hfm8AIi4vqWOahuq+bu8oY6FmFYq9haLCapJ9fLT0MIiclRbIw1ZZWlz0bAkrEHqAZXxOQQfcbNwHLq6RlkKmqXB60hJk7SyuIcSoZPiTIAMzIbK5sZa2EEn5IXYL1SLQkItYAZ4ua6TsompoXXVdSxAwKI8zoGS2jqPHAu54AQaMcMAx3W8+ubzeR0a0wRkTQqbO4wi72yzr33mwr1eJ2VQqXElNawkxVjLwZCWfHnAx2CBtRLcUlMoKB31DdyDtozPvHrpWCa/WEUiggrZWsEALW2STuJtdyUKECUJpnyAl1hEQNqr0TVKoEW53dSpyg1aV5oV6xtDyjZfGQVOxDxuyoZaYlmbKphMFdbKuRJaI118Ml7bzAZ/G2VMWl6POBzgBHMSfGGEZKrqWuK90Fqq4081eG8QO6BaI0RRK+tC9cvhA5ALtbgOW9TSZ8sBSs+1QXykQEtja/MKzCH+8jnqCokZVsgJamfdyLSHLX6i7O6BAXgmSZmECeN23suWNaHREtMpqqOqbjkfgaxYBfa4qglRGOhCjQ2wOQcbLbzj6+Jruf9rExpsq1qznOpRnBMBDFHEliQvIXUN9cujGOvwmYU89EXxmIU2x8i2cmXwfGDT2cMhFczTD1C2zJGbtL0rq5YvBxBLoYSy0HI+WZiA7/D0tIxsNqXBg17XWgMmBWBUQ9w5DTWSRoWhiHRSy094S7+GBbYptQAfRgO1cENjXSWmdvncnNIzMrPGZ0+YOGly1bJqEFPAsSyrmj4+mJqQnqk+Pv5MsT8T0rIQgz/Z6TU0HhoVHFNDy0OSSGVwB99ZLU0mkiuVj5Idq7SRB3vZIo8Jc9OkSKD0Y/bS4SVJznW2yBEDugD42bBjO4r4Ey2ekco70ZHkF+8ySdETV/qj
QZ0ZHysqY65W3rghcOohIMUKNgBfgDwK1qAhkr+LXkDLAvmBskBxXqC8gwydPLCKEs5jPCelOVXrpOA2NTJAhSRCXCBtCFGbe8xmtrJEvXIVBNfNUjaAwxpALLnHI8Ah8mSX07Y2BqXPPGU6rI501DhS9Oj0ptZ6aWsK2VtotKwqYmOUwVbtzzFPro5mwhSWPJa3d2hduZROgl0yzY4RPtAJH712IgnGWySzy0rmlUYkLfWXVRRUFLjCgFTlK/aDU/cXqtNnh2xVpBWKLpYinuXhmwEUcQoUuREpj67l4BTUS6kkRzqJpEwJmE/+ou+40BamyCXHL8cNIOAQAe5eBdkcTthD4SS0zfGxRUeZsHOFHliu2d0A9sk93IgzLbWH7HIjrnf45oU8GVeHWrZ0NaZHyN09t2l6Xr2YCgMlDRTYis5Xm14s4cEORX/l2S4gOUY6oLFaym3r7LA1r67JsUqAljbMG2mAopsD9AkmGBSRog0wK0JSZjSvoQnYqxauQH0w7KitxkeKajOqkvs70sKwKy2RfLsktEI2va2QoDyAlN3InSV95pcps2oVUG9rQ2tz5BZyBHflMApRUBQWapKxm3ljMKT2uSq563gHR20jRTi5ocGGFq5B1CpSo0I73TVXgbWrmIdCOPl5s1Pa+Mi3er06ra9UXu2kwKVfp/IdUgxkfTMaqcjzaPme6B1tCovcRJwCRzHd0SKvDLadplHSr/Ymtc0YqEH18bD50AWOPAk5RwB8/B32RcXkPRv4Nkd4z7dlOtROnLS1ttRkTIA5ryLfMVOlpZoF7nkXRm6pVfJlHobhvIaGlbUhph2DtlWuTeTK7jLZGXkDg6lrl0/1rQKjiWULpK3c8nHdzh6xs2mD+dUSqg/yYlzDW1/OLQgq
8i+sLPXPDlTmlcwrrshJX1ejfs78aQphUskxnCntQWhHSJpXfYcFUI6Gxmo2AHHSPEFFLGL7LJCMQW5XFbiyahdmnCMF964AKTk6aXV2vKiEP+Duq91VGDxbdXgZVi7Z98vsvl/m9D0sxSEqZDRBmenVUzLT2VwmTSZu2ATVUL02SEVVK0H5AFcGqWVFc0t9EBZ566p2RUNDkPeh0EoCbqgPMsuSLy1MdcnNVwwi79dI7g9IhPcG/TAa6oIktzD544K4cxjCfk0h5mGDtKg2hG8d+G/7ykOljMW8gLKoY+cxfG42ImHtiLQOB+6dxVDH7h2jYvGW+6vonbXKwhVXNvRHqBWmDUaq05W1ZiU+lZV1gEWu2oYUn21loxUgBSsIL3yrGtUyzrLkcDoDDpioDrGHXDacLbGgzWE51JYMltAPaxhHAYTqW1jCl+e0fV4I72U8wZ3YUmg7cs8oHBAlTNhJDFdisJMwXlQrpeAvCLwW6eEcq0Vf66sNtZPMJJtRWKZcEomoAQ4F1TkKr82wh++ZwKGkcaUwzQZeZcOSLxFBUlpHbkhGBMsCFIkWDItFKm9Fi8neZe5fivnYhwSSoAp2fhdAhpSqa1NTfPVMjMjdA1KbMM3zZEpe84/VzXLNsEeoXS87QZ2NgBPWvIIvnNi7u1XNzYAyyYdJ+tbeNwKBFb3D5MoFhXcpeVOlMUZZTphTRXS8c9BZZ2/zSoDkxRIWd7lU2xmruIdqm32uuJekgNrLJlF+SVmgYHZx+xraoXV8eK6kc2wQ4ixRgNySj2JOwr7tCEl1qBn27cSr3fGouzutFhbMs9owpDWyAJU6vrIDoqRuIiRb+SZdWNR2LR+wcyPqZJpoWVF10O+cvLTWu7RNpwMjJfs5sNq+icLLXcc7
Vs3ORq6EcQcGw36RPeIe+9u0cIfTYW6bveGseLFg5CywD/18fHkyTF7Y99/8QQyzPAJkWyMXZIfwUi95K2lhFhefLP6EudtMFRDmfSkBGlxuamZGFXSQud7UzHTY021/2+5g2ZaqloSgTUUkuN5Vzp3ayoTmSng7QqkO3eQMxjK1t+mbkSHlt2ckROJgluxg9Mv0Q5o6qfXxcp+DWCuT8LGl9MFSR52z+soDFS5Bgsj2yjQyQUmAuSEjfyILpulz+CQkRUJQTsLcFF/LsrpK1xGZU4oPGcA3UvrsZ5YgYeenC0mPWYTLfHbCbKXKM7WoSO5xvpSBTEoOxwE7hIVOSfE5E403fuRxEM+45Q086yJZQUnMy4UBMCxxSRBkV1NtY4uUfqdlTM0x48PgLC/58IFac8RwcqyEJpudllfMoi4Cp0ZcmHXARUFLgqSJUtXtGTfjiKqn+iIaRAXFSWlpack+RJcbXjZC4RIT2sdNaC4sKK/wlc+bCVwPFA+vsgCL1XXwTmguz/MX+ss6iRvpY0v0RQxDhFCS2jRI4VGYwnGa1laDxqwm7kmqgg6v15W8jV3D98KUYL2yuhfa+YBO3niVluoGZUrBD2ljyQ9p4Q1LaZGiD9ImRRlUBo50gfKXYgLKWhVUFvSVyqa5tl4lAa+kfFqqlIX3BJ1EdU51VriFr3DTr3DTKVtdw3JV66pgZjBk29WuhLSXtjaF7HYyDy+tYVpeOUPLM5HcKb7aLqE+0ykgI101AxoYCaRUNWXk5GBmVFP56rrAulC1TW7L5JSQNr46oZn3KattDJfa3FQ9zrZWYRVeXrVKrmepWeMnp2ekp49zRYfc22XNacioeRzY+brVQIp1desSqmMI2jm3vgEN1TS7AVWh5XUNy4iPw3lD
ldS5jLTO5I/kT6i2bhlvd9fVLqNVoVVBRGtoqaLQmlp81QXWKt4I5/VhFvrb3vCQ1trq+qooARa1MrloXrmcBy0cd0tTK19Nd5zO5o/tLK3CkJUre21dHcreAH5W1rCKVjXz187euf3NcjoFFYFKqpT3HiqZquGjQtBCPFWBE5ZgENKbT6JltfVBdSDIl907uSSspGoj5OGL/BV5cyLOTO0IS5gzgoE/KgzkV6QWlUTMcMorKSoFwzrLp5z+4kUd7/9EUHx8TiMPX7FsRZCH7e561Dark7GI+x5V9Z0J0CsGp9OQCNIuhryvw4Z1GlzoRyvRpRWBsqJyX0m+y7SRs/nItxEX8kHLQll7dF9Bnk/uRPoLfdGSyhER2gWkrjo1IX3CwskgLRaquxaRFy2IrwS0uwRaV7WMD7AdAoGvQ1B+QVl5BXGVKbAwL1BaQcUlFcTdwsxlYYVkKNnAkmofFlPRPCStLCkqqOAxZKOwgL9S7JmTzVbJYPCwu9fdgLvLK8pA5xH3elk5uNxONneZaWGm3Kf4YPfgX27H8qqOmVsBjCE1pSZUxFh+w1cUKjrImrJf5C6UehbCXgwjLgHU23fv7Z0chj5F1lY4t2zmF5RVzMOoKbl6+K8AX8MTr4m5J3U2wxKFCSMr3H0Dp2bwl76RLHT75ypUHLvnK8sCefPKygvmByptafNyChRzyZX5FeVZlQAhzIE5gfKCcu50GVCYXy7vOJTb93HKO4iLl7fb50PsiK0+WxQ8nMwO6yRhAcAv4J/FIB+RgSOvWk4AYwCwv7BgMXpqeDmAJxUTAqChnM5dFyWfL6dSQXFqSWmgzF9RUmYHq0tb5QF/GTAOWAe73ztGL0J/FaSq3OC0sV9FUemsgjJn8GYWloBQUNcryZ/P
XxsfkJyzVIxyyL5HKokKkJoR2zEgGMkmJiX5q2jI9gna7ZLZqe10lOJblwbDvo0wJlzMXIe8lZtA7TNhcRbJe+X4XKrVdXeWMoI0hg+iqdO/pMSEhLSEICikxBT4J/tOP50zxFedRCbBMyVjrDqgTYpOo1IkJ9vFy0PWHJ9Nc8sOCdeIT4Hk9cjGqpYVU3yyxRXzShVKJBeufYCgUiovriqmufwJrzGcGLjJ58/j0xpi7FNZWOKfVQksFiguZ795xfz1yaWGL1/QzMBsfFOAFnxzCmbNCsBuc4W2k6eEO7kY0yqZJvIV41NaRGWYZkXkL4o+neNrzvIYLvJsLvq9DA4mJ55EnrZFjnKGO8qJCavdi/SJdj9K4QGwH+raiHT5CspVBrKJPj9sPoBwobo5ZUsx25eUy0oKC2f64StXZVJTRc0eB1kUl5QVyWlI9paLDbI23FBCKybmAucmbV6hH8scxqgw4IdZXJLHxswAL5NwFQfkShFQK0WA5IykjAmF0n+28oeBeaOmcMR6Scgqzz+Lo88MgAKYRXJ+Uwk05in6qpIXvfzCkgXAfX54BsrznF7ktySUmFyl7KQUlntawxLW9UHHJ8LKzF77fg/WNjm9rqTUcnwzwnusKMDn/98tz7lDpcZ6hlu0CuXWprSvhgxKUbVxi/ulBfl+Tkns/Il8cyJyylBpF2EKF1UCvgpL8ogvQNPMmTMpV96HlMysy3XK6xhKilrJNDjrJhZ6JVedKg+zm2c4CA04Pt9fUNi+Qjy/VHVSM/iJEdQquo7cZukfsWXQPgNuLQ9/rJRA9zM6vwkX9pd3uiO7zBZfcPpM0pzh6ApXRHUxaGwnsow5IwWq/YryMwfZKQa8b5KMkPyLc+i84M7QVYeksXs6Yg5xj9tT
Bbb2M9HufLb/b0/6yKJ+Zm//98mcxsib4Eljkn9JmnaXMGMUbL8ylfhz4nYGozJuCvQ05uqm07RlUqelpU0bB2vqdNbUzJwhXzZpziG5nc2bJbDLWz6hpuWhHJpG6mkO5ihKOu7UqSUmKVHSookpCXP5j7f8EuYmT41+xq89+CU5gNcJC5diL5uMfmLk47Q6KSYfmKKmc2d5FORLIiCwEJxNedTcTYqVl5rrx6iQPe5qpjp5MDZz7ZHzxvFrD/1uQEcfORe4AikRFUsKLyfJqNgxd1TtrVNJ0KU4tB0TAww5xVE7rr4K9lGUabGKKh+QTFTZLgzvYickJPrsCzaJCxN98sezSuWm4ELllthhAzyxA7XKJaUkBMdmTEr2BQrLbZo4gPxsGjW8/Qt2ubCQG1vfwOf6stCkqDZgtYmqheu2uZtEdFjEpWoARTuAcEB16k/E4nE/ZhwHWI+dEcPfVOCHY0VyEMNU8stHZaJA0MUaIC6L/UUA0BLfTyZSS1a7FKounUZ3l492KdzOipFKIkVfx1Sy8zpL4+K1dmnczqQp6jGWKVIKagqlTg5NnjyZJqelS3Nsqq9rl7BQIy1tTU9Pn2zLZU5iSYVJLJ4gP6mTXDaCtzVKyirLQV7njE+fPMENkCIaYW+W2pjvBz8sKfJ5RTMDZTlZmRMnTAjLc8jIE7KzsyYoeQhbGoIas8N7HtHXRNWjk3zkwMmyKb/QP7s8QvwOUcJyACxJ3u6wSO3+Z2RHnkGNl6/GUuN4tyXgmAOV+cxEVOSMZxHjCeNtgUO28DkZTEUBVpaX5INR4/2hnIz0zPGRGWdRuX9+oBScWgXfZ8wih3XhkVIeiudQjsasyM0OasyU285ydzuTlBhnZbC2qpolaaubczLDI7KoOG9O
WUlxybzyCN8F/sJ2IbxHnZOTBXSibJlyJDoO36SMyZnOchz5qF0Hjh9+Gc4dsIxOqojACjCyeZXogTKskwV55fBj/qhS3pOAQ9UkwxHHmZDxs0nhaEo2NcNt+Akl88qKufFoiz0yCI3mLlzKxF/uq67vnITyhYUp1ZrlPJhc3zIdpYcZA3tJS0jwMQRwnuA1MiXP4ZPl+9zikyJIVl6Sfg5llOwb62aQGEVtNKclnn66ZCHkwpB8+umJvvbSNdExVHHNaVF78xH7G87awIuFIwaV5BwjpmQkT093WYHVdaryUds3x8qPKzBtemK7nR61kRKjrI4glS5hdkFJ2YmBssqKOcw0l8PTBfr2ARy7qMhfqiA7HDHSz47tz2fH5MzMrKyJmelZEyZlj584MXtSOmWmZ2anpmemZkzyZWRNyZo0JXuSb9LErOD4UObE8cvGT540KZg5IX1Z1aSs7PFVkydmTMrKHF+VUZ05IWPSxKrxVcvGV2dUV6dnZk6sTs8KptdkpIcmhitSmufPmxPADCmoKF+ck5mujphkvdXbHIFZQCwSOUtP51ShUo1DTjb8Z6S7gYXzioqRS3q4AJW/bGpqVAAjCN4TknssEkuhIDujwMLSMmCG0oo5YT97S7a9d/68YrllVekvm6185UKiApkoAmapwOJVXFkYKJ6NlNlu6PxZMwOVJaU5mdLLTaOiZaSnR/qWzy3sJKSTK8X2VUX3sqz7KKuzBqSnpatVIC1dntEA2ZflVLNoWGom/OA7rrGpoXpcc6iuZlxNcBxhelJxGqWmUgrVNzSvrG1srq6qH0PuK4xjqHlDzpL01MknjaEk55GT1ITWZEriXX1pm6lesZaSGKipev88J6HVPTvOSUpoTUFMPih37BR1qTWJQ1ma
Rr6hpbblVmAxwrrHQe1eBZe0nhSPTql3BKVTXBpXutyca+tbeK9T+iZ3oN7VWwARbxvYEp/19isBfLQlzXasUBTJZXNCHK0z7sCJJyOEd0XbS7vI4KJA2eyAr9Os2iEXRS/D1aFz5GvXKeo2vs1wS8Y6xedcqU3+WbvMHS84JtkCHSk+fkdBoUJFd+dEbh3HptST1QlsUkJjCh8wJhP3MgznBFc6QCJEXthnSQk+G5Q3caRsVhJAp3ZV6yr75UdOE/iF8ZkDXZYc44gwyVn+YkZwjsV+UUdGXQuVm/NyHVHsWIpkzKQORphuN0vIZsY1mhdrz4K5nJBveI4vkvmJZAA7QAyma4pkclNkhaowGUAZpah3rlNYooJj8PZ/CpOg9ha84kqVveMMDTWtYloEjQTRro72UnwN1UpgHySvElxVEquxMuHDr7lOafbuhuNyAzCYvL8OWKqekews4WEW3yFLVOqf2mgZnoM8ygKlhf68QNRkdwgYe67LvT2lYsSXrFU4duexXD4nMmIKACx2LaJ3UOzdkuRwBr5wJ7iURyRpZidM7nxjUBJkKb6MdgivPVUVQYkdm0hC+qREPodMTAmz3gDIpPYUVFieK5nWNjXUL+/s7WL50opzNmy/op2UHPlMnCMJPEWKcEWEJDRHnCrzMvozS1FxW+ubq2pC7uN10s+lkds/HeDe94p4rE6msB+D/dnxnaPvqAPlmO2VQeFbLVH/8UH94wR5hpPk4iwWaPlfwFkZydHj70tyRz7Fp2DBrUJH0ZqYVZCgkiTlACMqoBYjuxYZySmRiC5ie+vYW0c+X8f/oyBL6tBeTI3EyPtFaFF6srthJnet3ApE7Fy5HaFmgi88FeRkX5eWWJ0QTFidmPzzdlzd7lR7rukpiQ7e
dN6x6ySrhLlokosnEuUF3UQXVWT6xvjkneykDGCADjuTqZH79snoMDnzkzqcfEfzmOr3U2d0Nh8JrjOZuiZT5ME+SwkklPuSfiljpta9GIf5dmdGHeV32LZUsgH8z2k6Bh1jz77TgwReCY55GnOM4wen5TN86vg4ktX3jfMlMVeO/p+RfKzEjPZ9UYy8r/P4/1WHOdD4c1JHTkTmUziH4RFZuOFRPR8ZIzEhbczqRHnxxZ40FF0NV3hB5iFlNKRFEfbSeoyDlP+CnvsZiKkdtTw8pxPKrBNiWeGmn0X5OUMdxnkRTxCof/yUKJnhMfaOfFNVbXMoyT+zpKwiJTHGI66JybGy4tVqjPvIbqd5Rt3bZ4bK5s0T7d39qMgRYhkd68CIVA2WLQ8ZUZ8kiQKd3o3dZnR0x0AuMVZY+xb+F4Dh/BsuZylJ/iWUvC2TFBHRltSyr/cg+n+xjrtVSuREif871VJJl1Ym0Cga2f5KXIcrchGeUTDBoxrG9TKWv9hfuGhxIMInUhDQhbVUGcElgFg6QUYONrQuc+QSgu3kFqaoKMg1bUzzCIp8as++Lx1xS9hnx0qo5j17SpJfW55OPVAqfdpLxPrqGhoaeSZExrdXaX4IrMMjPiqi+/Zp58HuPx6TsNB5HEX+Sasj3SfFORxKVF1cRw0i34hX8e1/aCafoubLzrxi2c+CRl00U7Gj6eROIkRLHVYp3trdc+FJJ30iUrQTebSLCcuERr8zPiWqGPl8j/tYx5ToDKM8owTO5c6JHbC0swQVsRJUMAjR2lBoZRBdK2+fq+ci7H2xWudKsc19jORu4qBa9VSSHejc31Ly++qZLifIeVUyyhO52FYlLiAF3vjtgGBqQ01qk7xTKzuJ7xvytRJSb5QhHf9fBPfP
ebW83ZPL1E5W1vaNFonrBDP+D2MWJ87PItXDLElyjlxa2lW3E6z5/7K6Ge1ra4+ElO+W8ugsm+tskERvlJAsifJKysoCTD/Abj+rQhW8GZbQ6vzLPR8/RiRvz7UPgU++/W/aOgba/0Gkmv/nCkJTUwE1G7i6JDEt5fpQB/wopSs+veJh0pgxY9q9wO6DV1eyf8GuIp6omQyTaDkJfRhtIMMiWk1GF6K5ZCDmWjJ6EFUTeYkaoElr7UpItQ46XizEl4waEoIoREIbRgF8e9Bs5NaDamX+9YhBlEDkIWqMp+4kKojiiMqJuhE1dRU9nfqED4v9M/NAqnR4ESd1XTotTCf/Td+IuC16aF0j069Zmany/xquRMm6YVoeb5eucd269+gZ36t3n779+g8YOGjwkKHHDTveN3zEyFEJoxOTkseMTUlNGxfOfsrUaTnTZ+SqUpavqD11Zd2q+obG1U3NLa1r1q5bv2HJ0pNOrjwldvhpp59x5lkbzz7n3E3nnX/B5l9d+OuLLr7k0i1bL7t82xVXXnX1Ndduv+76G2686eZbbt1x2+133HnX3b+557f3/u6+3//h/gce/ONDf3r4z488+pe/Prbz8Sd2PfnU0888+9zzf3vh7y/+Y/dL/3z5lX+9+tqe1994861/v/3Ou++9/58PPvzo408+/ezzvV98+dW+r7/5dv933/9w4MeDhw4fOdqGMeBxEKz4w3+/QrdeCP1rHidTNwWUBsVme7fWTnF4pPsu5FEDfTyZ4mTkXoH88+EeM2MJJVSiNP/D34k4U/CP/LthP2gJ2ki5hI/96+b+bI+u8qd18uM0uRvHyN+ITn4yee7/419ZwP6HTQot+SWtG1ikpHsLZhfjOzuwsLTQbwv3g0Dwz/QrLMh4I5+J
9ln8XFEZO0GUL8wrnKeYo6LSkjJ/2aKCcvmavnPUry5+FATKgfU4AHhPXjwp8xeXK+Fu9f4OIvJzd5wdS4bLfVh5wwXexRUl+fmgT9VWBb/zWMxi/2gFnwjKY2gQ4Cz9DX/3LSUl61y2yP4HMAFbukAdI9riiyUVc5CYz7XLbdlkyXAwS2QzVgpr5s0r47sWlUwwFRQVBWYVwMJC50zpSMlr9JkiNRUada8+qM4KOLv/iuZSOyr2ArnAv6iceSa5lNiC8ZKelVcUpCwLcHVZift2UdQVKFS1Qp1zqss5zuXqvLKS8nKn2hUFRYHyCn+R+yImyxIgodoyUZvG8mqQ+1Amr3f5PFzIsiBf7r/Yt3nQZRhTXuydJ47lRSBHmKOsZAF6fiafyQZmyQ0IuSgpSXu+pQQALFkwcxGf8KKHChfZ0mnkf+WwiNuhaaQBd3ehHsDafWkADYI6joaDL0imNEqnbJpAU2k6+SkPyLsYaH8+LYY6GUg/RLXUgCXgNKnOpLNpEzDKJXQZXU5X03V0E91J99KD9CeoR+gvtIuephfpZdpDb9Lb9D7tpa9oP9QBOky66CJ6in5QQ8RQ4ROJYqzIFJPELFEkSsQ8sVgsFdViuWgS68UGcba4QFwsLhNXi+vEjeJO8Vvxe/GQeFg8Kp4Sz4jnxD/Fq+It8b74THwlVZvwanFaT62vNkTzaclaqpauZWsTtalanlagFWrztMXaMqgarUFr0dZrZ2nnaOdpm7ULtUu1yzXyn90m4i4XHo9pWEB7lke3LI9H92qWaRh6V8NjdTFg79LF8OiaYVhxluYxzS5WV8PSdA8sSGV2tUyPYXqQEBbdg0TduhjIAKYXOVkeROpimpZudOmuaYZlec1e3TxdkB1yMAxgWK9ldDG9
hs6xkLPWRfdgsduoxY34TLfxZa4yPnfcvLbi94NO/r8h4myJafe6oSr6F65byO+XjturjK/ccIWo9yG37WdrcR4Z/Wu4fsMujV3fwPUIXAN46advdTdfmdd+hL7JcWW1vofrc3b52PUdXIfgmi0rdcBOqdkl/6hH1oDooB7VQDrkuOOVcRi5vXCOFmex+wgcb7GDCzoKx144ntNkQc9fO5X1bpAfnyCP/ajqxj981IPtTAmV7kKKs1QY/9i4CPpi6EugL4XeAr0V+jLoy6G3QV8BfSX0VdBXQ18DfS30dujroK+383ogRl4PQv8R+qF2eVGMvHgo/hQjr4eh/wz9yM/Mi+v1KPRfoP8K/Rj0TujHoZ+A3mWnfdI2nyL/s+dpcebTsD9D/j2wD+L6vAz9CvS/oF+Ffg16D/l3nK/FeV//l/mj7+bq10AJwDm/fG4h87fq35T6suiniLX24Y6bTe6LmQXFEsndd4EWd771+DxMicUAkhKQI6VEt2Bkp4HEGD8GHQH7k5MB1Clo6Ciif6LwiQirSiS6GfTLygkA4ylEn4ImfXk0UXfY2zKQHulORNh0mC+BKn6yABMH+VvI/xDsG5FfGcIv7k50E9LcCt08FUAFevZV0M/bEf4hzM+h70fY7zFBAgDCv8D8BPl8hzz+Cn0XynxqCkMiygfEPoz456TCRP20PgBO2L+ALkScRxH3BNDjJbDPhlkG80/wuwVx74HeizIfRf470c7fB4hSkomGJRGtRz3j04iGo92HQYp/tIQoB23sjbD+8P8O+e9EX+yYRPSbTLQTk+4L6A+hTx2HQUf770M5oxAvDX5voo656Nt45NsH/Wkij3eR9wiU34T4mYjTgro1oO++RJ4fQPuRx9to3xPwvx15vYr4T0M/
B7+v0YeHkWY3xmkownLRtnOQ79OwZyOPI+BQVqOMf2GML0QZT6J8Qt2Pyya6Iwdtht8VyGsf0p+KMRiBNCmIfwfyOBX2rqjnIbTvW+i1CH8Zdfkz6tEbYUOhdyDeHsSvQtjfYe5HXW5C2U3ox18jz3ikWzwbE7Yv0W/RliykH4l+/APinov2Pow2XIi+ORPxyxH2K9TFQN0ExsQ8CdwV8j8Lcb+Cnwfx98LeG+ZJqPdOhH2L8q6A/XT4PQVzOPTrqPNM1O1+wOUE2MdC+6B3oazeqLsX/msxhi+inrWIf+lE8u+8WIvLbCsGMALAlkE/NMfGzyADNHxBmmtCi5c0Orvi4+M5wH/2JVrcuYLnmOW1FwW4NF3HumTyWuj1dunStWtcXLdu3bv36NGzZ3x8r169e/fp07dvv379+w8YMHDgoEGDBw8ZMnTocccNG3b88T7f8OEjRowcOWpUQsLo0YmJSUnJyWPGjB2bkpKampY2blx6ekYGi8KNH5+dPWHCxImTJk2eHJ8LjO3fcqkWl/1nTIyTUP8bYGplREUlpFCGpWq3Ex1ROhYm9HDy0TAaSoOBapB2+PXo0MEAkPfQOd/A/hA6tzyNG6STSRYWKv/mLVocMyk3w9wkzG49e/cbOGTk6NRszruKglBNsDVQI6igBrhCcDVShvxmym+W/I6XX07G8VZBhcDwtsBdi1QcVoWcHL96xGmhVrDcIRnK+bYgRi3VAZNt1eJeEhdhNB8ExMUBak5aSlQM/XfM1oXQ8zHi7wBCh8KsBNRPTnNWRD+dLcTZ52IEdV30Fs/hJwrwe67gceH3s8Zv9Gj/yLizEUOPkz+O6wcq1TQvMRxAMVPP6ynYLwDZMB8voPDIzR3t/ii3d25uvCQtYMbbVEYp5RoG
5ZZySLxTKyzNBgbl4su1uK658aW5yErr3Zv8d8Ij+XVEeQP6TXuNeQv639BvQ78D/S70e9DvAyK2YWWfjSkl0NKb4Oj/BHpB6+vSL/R3wL9+BeAfgaPjMAGNvmFS4mXEMuMnCYfGOQkDaCHyPs7Whz70bCP/xivg2I2p7cVs2ALHhBPG2dmQpF5oxyzltptHhQCxLvGjHfqFvMDVXVHB3Uhc03+Ak1it3BbgVBtI5Ox1LEHibvHjXLprHurU/YqJbh2LejjpVRNv7Gu77RiFAMUefdHgK1HTFNS05+qxhpN4BDKPr3I7h8qdzGzisbCrrIx/41VIfEo/Feik/p3dTCf1dGTWK36I5WRWg3HojWbuROL+fXvaOdu98DrGoQ/Ir3c558+A/PpW9XPbmIWc+lWNNh33syrccho9FM3ovxojfDWGYjvmwICtmBXsWIMyB25BmXD0v2ai27Wyznci5mAEvssxl6BpQ5BsHxzmiejUoWjmNUhVi8KPi+/idvCvEDZsOApDoFVpp7qPHU0IOR4QsROO0RcgmS8imWk6hSswmG7XeR8i52+dFh50rtp5vWy3AiBaHW+7bRDqM1ZBsZP7lcApw7lrr0WFi+xxsceMTkeOIwCb7yLQmo8OGYmY+9hxHYZ3FOB543Z0+nfo1IQqrztcp6MBo4f3dN2vqHCPU+afgbsSGZCQ2MpFGUkGQJgdQYBwMsp4F46EabNVbRzq/LMxqupOvq3owTGYONdpcRdom+EAc+cOfIqd2GESGIfdAzy3GNOtN1bNFajTs2j7RdBb00EVIdyHUc4Hkn8E4cMZiWOe3gXoKp8dDvsjwj4eQXQ+qIcnEsPptgOEhyD+CaZyJ6eo+IdBEX2J/J9FXUoQnoPap8P9EnpzV19VJ44/
GOXNR5rb0lQdl9g49+qp4Tgboaeiuw4i/X6M++/Rj1f0UMhlD1qpa1hebrpBi9umVSw9v6z2OAJHPW8OZY+c35PGVE1YdEEf5jOSzqb+K8Gd02mlVGyRf/nltLkZtaLFA6kXDckfMNicdkn9BipYMntrzroTsALFJdNq9OGqrg0tZ/TIPB1rSO/1Wyad8+uF5QnDziSqyzp3I6FPNtGy0YnUN7UV60h16y2JU5PPmDX8vBm56drMHaMH/jp+7U1xm25eena/fmOzyrtfWDm+T96G9F9ZQ1vW3jqnS991V+cHzi1efErStnRz7Zmn64PL1vbwZVxz0uUjj19/Q1OvkHfLxnHGsNnLPBennnPR3KobrywYclww5fyFZ/XMHJXTNWFtKDR/0Zh5d5xQseDStVf0vuzEk2+/am23osIlF2wtKb1t+gj/5tPI/9RNWtx4gzAFTm1SCIQ5mu6kWJy14xURNZ0upPMA3hiAIg6aSuPIf+7NmJkBCVqX6TSFxIlyV5J/Z9EKyp05Q9rTKB5L/f2IPHxuiBr7efKo5JQ1RICO6hSaSIVU6Rs+eRDvaS4AmCPeb7Tjhto/j4f/Ovw8Pb2m0X+gt1fvfn0HxA2O192f2adbj+6W2v3s+MOK2gXJNW/s8KFdhw4aOuT/7m9Yew/ut2m2onbmNHs6T7O//m070LXT6KeU/6+Ip0vbG7DN/ekUv1T5371di/tPRtuRtiPU1tZ29OjRI4cOttGRNjp0lI4cbTtKhw8eBSd15PDhw0eOHDp6+HAb7NRGiHjkyNGjSHLkKBzUdvTHQ4e+B79B8Dt8lH443HYEf21H2374/nDboUNtbeAjkAFx5EMHDxw8iIgo9dARzvDoYaREgXBx1jIbQmEH2Th6+IdDPx459OMB
Orr/h0MHUCgdOSLTosZtRw4eOnD44A+H2g4dsX9oAip3+OAhbk3b0UP4O3Lo0GH8HeUND6Tej8qgLJRwVJZ68NDBo0cPfYfWIj80FsmP/nDgIPJAAYcPHlFVPfjjwbYDbYcPEDeL/xCKPjl08DD3FRxHuf9QXza5Ew6xF+Khc9AqeLTJH7eMa0bS0aZM9ePaoW7IFx3PtbEB5wtPF88hT9AMmtNFT7HHHG6dav1VY/WBNl04iuQmwjWGComlfhA/iAaQ06/T8WKp4K29d22VBKI7V1SIv4hPxVztDO1DrZe+Xr9Yb9P7GOcZ1/wM9VvofmYy1Bitq2eN59g1+Z9RF9LTUeohMBR3UQLadRUNk1uXP+o/6su0T/WTxW6pTtD4kOdG743e+Tqrl8QfNaXmGHOMyXqCVqJv1pdpP0d9Iu7X70fcWoM3U5uNZuMZ/Rn9CoNzD6ta7QjUw9qj4kltm/apdlRcpZ3SaQmPUqySZuuslP1cQ5mVxjuwFZjt4yYaX4oiY6RQKtEsMooMj/6UUWneY27Xcsx7jRxzu/kP2Ldr/L3X2G520b/VLzXnaKx+NJR6zHzMbNQPmrcbs41d1i5rE5Tm0TybrMutK6wBHsPjs9Uma5TnNvhdYd0m/W+zWLPvzZZXhk6SX2X7yGJ1vKcYil0fSxf7PWaVen6wfrA4dj9PP89wqK+t76wmuL+0vraOWIR8z/JcCnW9VNE93V4FyGuUUEhUmX80tojvzDy9UBjW9aZukdXNGmdVWFXW+dYF1oXW8VYv6zLrffPXVrE528q2LrG2Wgutq6yrLd0cZF1v3WQtsL42/+R51HO3Z5jnAc+Dnt96fueZ6kn35Ht+D3W/J8fzsGe656+ef3hmekrgM9dzhec+mDM8N3lu8dzq
2eFZ5Fnh+YunzPNvz9ueFz2rPbM8t3n2eO71bPc85qnxnO35wPO+5zPPaZ5zPXs9Oz37PQc8bZ4fPS973vJo3kc8wuv1vuk57OniJe8lWE/jvb283b29vX29z3lu8AzwDvQ+7unhHeK9wzPI28fb3zvUO8z7hudLz0eeft6vPB96RnjTvCO947yp3nTvaO8Tnl2e8d5B3mzvRO8kb453qnead4bX7y3y5nlneQPefG+B9wTvTO/rnlc8//K86in0lngXepd7V4BG6yf6iwHia/oGjOYu+g8023cBp/wb38+BtXeBaO2D0DFC2V+kf9Gr9CIY1zdBcLwIP7apb6L8ThZjKYVSKUeMAxWXQZmURePlIctEmkSTQa30sUtR3zZpqpp8hhKBK4X6vgHXPpgqP2/M/HqK40V/GkDLQfrU0qm0kupoldxqaASl2ATlpHyEHqW/0F/pMdqJ7wJ8F9FTqM8z+E4XzwBrDkKNXgTt3hMtjZWfqs8uilWfadTPbt1r8jtJTBY1lE9/R5/8A+6jVCTbuAFfJ81U+C6EezF1F/voJHzbl9pTxKrPZNFKa2gtcp+LclMxXvxVPRorjVPuZYir2nNCzPacjjjTolLPgk+snHdLKIgVegt9SgPBRJ1N58SMswvqNVJtWgd7HzoNdTiD/oGUJ9D3qMsEMVGcB3OiKKP+sjwhOF6BtKv2vBizPQwr4XgTYsbbSGU2jKq6DBfTYP4aTMtolKbmA8OvLgxRgFxjtUfNFkd/FjPedDFDcO41aBnb/40WqZIH2PA0WbQhtzaMNJvchy9iXhyFJuEVzkheFbNF38vZ28edgQOkKSQGWGPPwaMETg0tPUrDJZS+6M7AN2LmG6tFM1HSG2jNOlmOGsVp9Angvw/1pcHos/NQ
zvGofRcbhhfL2XISShqFVsbKl7cQVW2nyTDkBtvxaM/VaFWL3WuJtB7+c2zX7XQHemwrfUFf2v3UNyZGmSqmiS0UQr7XIrfrkK+qAfur3JrRDmXbRM9iJk+TYSrfePFL++la2o5Srqcb6BU5Qv3RihC+02Q/TYON4UKV158OIfSIdO0ClTQKpR9rJk2TUDcNtqHADINg84kBshf6y1n9qV36HBlPlaG+LXY/dYnZnofoW+TI/TQNsbbY/RSZRzOgUdnKUIMNtv2nMOhP99N6O6csEaJsQH5/OUcGoSYjZV/tAq5gczdsa5DHQ4gRu5/SRYYooo/APH9CeRLjcM9tRp4L6UTA5MX0N+BkVfpuSgSsfStL5P4MY5Igxe6nGjrFxbT7YsZrovPpXODkQTRMrEMbN9hz5ky7tZPR0k3IJ0dkwZYtjjXuNfK765jYuAij70CIo1U/LkYLb0Sbb0YbOc6n8P+U4u3V/lsbTi3hEcqnJ2ArS3yKOqk23hSzjapGa36yL1QLOa5HdEOqYooTpXa9s7DeZ4uBwISDRFcxRLYrVhvHIG0cRqsNELHrGOsWj3muS89wT7MtR5yAcd+Fcd8l4YL7YRr6Z6DbX7tcm1rVbkF9+0h33E/2RR+0/wPUTMUbFDPeBeivX9GFdrz+MeO1UlfxUysr8KLYJSm3XceM5/TELtoSMx5j9Ty3/ZeRavc+rN5HMXtI0jC7MHvaaL7dO7voNtmPl1Il8OQg2Z6uMfFLuI+7HRNfDMGoeKSQzz/pZZmiRX4/AMReLiEgUdIHfVFWf6zesdozChCwNaLU2P1zLfrxOkCCQ006vfUU9DPApVxaMb6l9uq/C/hvi6wd5or0GeeWw/TDLjIlrIcoTYyz5xSXyrYrgUO5p5sBIQoP
sO8GxGDqTdEh7PM9wnPw5XbusteM7oIpo674Rs7xUYgVxqUtdg37gxLIiMABTPekil1yzdglqQXl+5AN/efIdvaPmAGR3MB813eJrNE1NqWmYoQi4IvbOcrNfTra6VBc3MIN7XLntWZDBM7aZffRJmnOceupwqZFtHO+W4aq0SURNToHNWLzUol1VY0ekj6XII9m1EbViKFsA9oywBYkC5vT5HcZvmuogua5IXNQgwGoAYd+IEuPrBG3XxNco5FipthFjlpj95FSX5KaSQ/Z7hEi3Ef75bq6K0JpQqnH6TtKEXuot/iBeogeordIgjpAbwNvPw3dW+Qg7AB9HFEjPqPQ6AfwgiZ4QFaXUFfgz27UnXogjSV60fPIlfsvBXPpIcQ9BPUdfIfRaPLBvBrw2h/9N5b2UhL1hs9XUL3ld4h4DmO1F3576TmsMM/TAVtNoxnw6SN6CaX7Yw2cTe+g/57HN1kki+epBDFaMJPegvkWlJ8SxCjxIUq7HWv3+4DLJnzfoWq08Xn033FiKWKNF+Wy/zjFNPEWfLuh/z60++8d8osN1E1cAVjrL+HieZg30mBxPkK20UBxuZxJh4HHBtELaNdh9MUhehJ1Pkg/wrQi+u8legLqVuhMkYmZ/C7a9RrUS/L7Gr1Le6AMuOeQTtx/O4APBgBPDUAZV2P157XlUtQiHphIwHYuZsS5lABsdzU0qxDcrQgbgbHhdpnIpwXrTiElA1IDdrt4HDcgNxM+lyC8b8Q4DkQ7e2HGmKAs+qNdsyLC0O8I88HsH9GuJNRvFtoyDGl9VEVDEToLfgmoRRJGtL89FwbAtgzlPSTtI6T/IpoNWyvwH7sLoUrAe4/AOI4A/p9NJ8McINs9At8SmbJMfqvR/ktlHoNkznGyVoPs
MLZvRlms2K+nlPzOE+3V+a4fj+PPD8sTt3aS288J+/+feoT+byn/7j1a3Etjz8GE/wyTdLBIN3O1IeYLYjhUrjbfOgPfdDNHy9UytetFX9OycrT3RKbWTXtB/E2kaWUArtf00WKtyAIh8Q2QYA7t0dk32WIiawmQ/AvGC0aiMcY4DuoCkF+bbXW98EH9kfj7nhiosalqcp/I0bqjxBwtFd+uKP82lKnyG6fFyi9JvCAuEe8Z55NS50FtkupcEEy7xC4x2BhsJBljjY8NBu58TaPPjYB2pfG5caXhF9eL7UBS6dZ2Ok000nsix3xWjMU3Vn6qPt+IWPV5wDhZFya3aohsaZwWp71v/Jpmah5oP1q11eA2DsPXSXM25Wgj0eatxndkWvxtX2qaiFWfROsB40HjAcNDr4rR2jNoD39Vj8ZK45Q7WPuP3Z5Deqz25Bi52gNGZOqTwLbEynmr4K2RWKFvmHeLOLFQvCwKY7ZHABYtUm0SgMPrRZs4LA6JNuNk1HK3eMBI1BK1g+JZY6SVguWSIXC7jJcq7ao9vWPCyyXidIMhVcVLjAmnC0WKhNG1QtXlJdTpWSNXTNReQ2lqbuRq04RXfExpYFBitWec4NIc9eeY7U6zfBrn/r5xqp5mnS7OxEiqklfYsyXJStWmmqmAo1TtiLFHLBY9tD6oSQpq8pD42FQtejNmi15CnE/NvpqagXdgdWNzu3SdqiuIydHKAZcPGMrM0dI1ZwZ2N2PlG6tFX4gfRDeTR5FLUKP4gLEU8H0aTdL6CIMOYsZ/bGZqJ9ot3WqM0kZhFphiKloZK9866qep2j5g7BSPoZ9+Yz4pXtPX6KfQdOslQ+W1R3/ZuNvM1pTrQ+qq/dPor2Wb2XY/3RWzPa1iqvU3Pd64Xrxi
3ALdoK8HSfuAzv4qtw0o+Unh154UK8XNwjCaZJjK90XxS/vJwM8yPMZImqKxeoruEPHG0yiD++kBlokDXKiSk2gToG+jaNJN4w6xw5iqGTExXy/Nh/ryfHzAmKHtRT9dT0+KT8WtRpaZZZo8x/Tf2aVna0wKqDLU9982ZnglJjztMNLBznE/PWD8i57XexmynyLy2ADiV/VTCn2MkpSvynfD/4d++rsNL8OteGO9eJXOMNZbA7T11oPifJ37ymfVCTavEwXCNDzaDkOn2P10mnWp2GpkiTP0LKFrjEleBX6/D0mGahfoW43f6ZsRrkq/UoxB2ZkocYN1vdhgbQWJqdqTIGL302mGhjqpeO/FhLs/gAi4XwzRGuh9s7cYKVqEqTUIQ7Ps1o623gO85WJmDLd81vqYmMRn5WqnAWt/QrnasbDxVuP3yO0hCSGOWoK0l6LN42gdbTVasVpnim/EH0XIeJFKJW7fbmbQ44LVQnOqmEtzUUo6YGuE9Q9ab8NMc0yYyZW0w0M2DEyL2RfDrXPEeok5/yFqjHirSPxDlAhV7+HWzSgpnnLEueIesVzigFhtXIF+mGt0pb9g3cnVelux4vXFuF+rq/7K1RLQC5fT5aBituuvGN8AB+RqH6ONSdpxWHee01+TuHwm1HYzj/KoH9R8Y77xlSgGk3W9yKZssFuqjWuPQQlNMo83/2rH+0/MeNO1Z4079Tv1X4HVWAJWI1a8ftpvBa8KsdqYqz0nPqUFYrt5Oca0hxU73iyhxuljTqPHhDOoEdosMDHMUiVj3gTAKFUKC6vIfXqmdq24BmX9Tn9CDNcMoYOdztVuIJ5fb9N1xjviOZ3bfW/MeZMPNRsqV6sxluAbK95y43Yq08v1Cl0zbxVzwBbWUQHUMLNG
XGcwBGSgZMalX2LN+SRm/0zVxmv9tYlyS2wSyovdP6XGp1SKFWCmpajJXG0yTUYKP8K2U7a23fxQVMEeBB05laYiJIWe0ydrt8LvSyltZIoT6AQ6Eep40A+guU1m6uKNHeJPYDP7wodxaRFUFb0hV/8NdIaNS5mhM1CmV3PokC1gDN8Q/6G3jLcFtzNXU2vGd5IyegRrfDEVgwmeDtawhKZqMyJw6S1iBs1AeSMQqwuVQq1D3luQ7iPxDL7PoJ25WkDMx7cB8XYY37DYNr0uslHOAPjcTXfTb6BytQVgSucIP/lpmFZO5XQZ1HGy5+eh5yug7oTK1eJRwjbaBlvQ5HZO1Y5g7nVFCXeinbmaameulozVjVnTu6BytVvAoMdr6/Vm8aS4Wm6RXEXV5hV0Ba2iJnElWGiu0buCc5pP85FilhFu5zDtfRnyT3G8rFGpZdBCqHlQb2K9HU/j6W06T9+kqxrtMKbQFNpPXqxi63VVo4v0i3XDSBFLxAHRQB5RK24jFiDKRR95xIv62UZXMct4Q39Tv1f/jX4GRixbKzFW6CXGjfRb/TjzDOpnRdZorjho/p1+NI/TvhXZ1mdiqTjFPEVUC68RQo2WixRzqFkvsiQsrMNqv8q81iwzB6KPTjZVje6gG03D6GKSud/41vjOKLBKTD7+myIuFt3oC3qXLjYTxWbzbPMys1x8ICrEEbHELLSWmlvNt4xtIlV8QOEa+a07jafFIjHEHCVWi7fNf5s9xEVQvxb9xK/EYnORuUTvbv2ZuP8+JwMr2wWCN2TfoTjrK3rdmC1uF6fQW7QL/fcAPUr54hXxL8Hbu9+LnfQ4TdB+wFhdaX4unqFDVEODxGXiLXGF2IPWfC2O0CVmd9pm9qDLzb/Rf8yvaT9gbJm4
SiylSvre+B0dJUsbS+PMNkozU80HxJfmyWK0uYI+pDP0xdafxMNikXW12EfxZjf03wTRXfQye2qPCu6/RtHTnGIttCaKJnMDJdj9t0akYERWmxcBf8Xx0al2NiC1haaLG8RYq57+Zg6SVHm+OVYbQ3naVC1g3mucJfqK88UeOk8eoIb77x6apX1tPC/2GjeKm8TDdB1m7FGzzfwtHTEPm4tovHiP3qdi/V7AxVPidfTfTLGXio1rqdA4QTxC99Ezxrf0F7peLxPf01LjCfo93SX+QL8Ry+hJqpZ3PeKN+6nSWGIcoB+J23UrDaSDdJJ41dgHuKiw6VIeRwPQOEo8S4fpOTpJD49jT/pOLNGbEEbieRqj/RgxxsvpK1qizxaDaHAEXOSLU8VRcZr+Fa0Ss4XQNuu1lC120IM0hMOoi7aSbjZSjXONXnSO8RHaNVQME13EC5gBlxtf01D6p/6Cfhwl01XGdozjFcYwGkvHk5e+pmsNH202dlOCNhwz6Xc01UgzxlKKkW7skwcFIyhDW0NBo6fIMEZRb5qmdTFq9X10OiXQHXq86CXmWg/RNXShuNu4y/ikg7pBODYex58f9gnG8RMjlnpeEJ1lsXrZ/MhYAK3UyyYrx8Wq1Ww1vZYnyi9S/dMNGWONscL+Q6zBtutMxDgvIv0r5r9cl8fqYn1gXmT+2rzQ/JX5vVlrnmuebm40/2HuNl80a61/ma8g7lnm78zHzHtj1uF/Xj1k/tX8i/mo+ZT5iPkn8/fmfeYfzPvNowg5ZGRE1OMB02Pead5h3g6/J8wHzcfNnWZPq8Qqtj6Mqm1kz/y0WmmqvvRIs86sM3WoBrO/VWwqtQD62Hl0s7pa/13byzvNeQ5y+9qcYZbbap6Za043i0yv+YWx1rrU
3GRWQLdY55iXQvG3Aq6B5slWH7NVqpW2aoB6CaFFKGettdY6yTzJXGOtgfmhWWNdbY43p9jqJPOAcQ78apAr+58jNft+Z6622HxTupQtU6pEWXt2DZQu9puGur9jvmNy7PHWeGuduc48A7V4Fe6PjDPM08z1yHeMeaJ1ojVbqtOh+lsLAPdKLbAGm4PRVq+0R/ZLGVy9rI/Mqp+EzqExxuN6pPzU6NMh9HzzAnNZu1yvsN1bOpTWHJV+v/mtjFF5jFr1/4XzacMx40+2Gt3wU926zOk0zTJrpnkDQm42D8P1jfQj6kL+nZv0uD9Yj2HB/SvxgqvUTlc9Rc9gMXiOnoViCeG/Q/0Dajf9U6qX6TXaQ6/HVO9DvQ31LtR/bPWBq96D+lCqF+hj+sRVn8tzo71QX0DtlKdYqj4vSvW1fOBhP30jJfu+kc/PfEesBJZBVnwW9wP9QIZgRsJRz9PztA+qi1DKtJUlVRxIMo/gk7VPodRJXDfB6kcsnQehDttqpzw94/M9Vjupp1CKa9hbhFUfES94weklukK9SUq9IdWbHVRnfv3Em9S56g9S4k0aAHIi0pc354dADRJewfLwA8VA1GqoGCreAdH1GdRx4jih+nIYltzwSLNsyU4wDiOkUtLPCVC8xZ8oTzFH24rL+VIqlXKMGBORD6uxtjtVjBPpgiV9ukONlypLZItv6VspTzjJVZOlyhEzoHKhWCbfDzVTqiPUV7CaBjVVvCFlSlmqlNUTUj0JtROw+TcoPo9lyHwF6iUoBYkv0EdQHwO2vrAl8DSMeB/Bfcy9dbyr/kWjQOpwm/kENAUqTbCEQKZU3cUE1Jf8G3+tx32g8yWgUdSVToaZjQl1AfGVKwFmQl6th08cJZIGppRY9pRmgvmfBaY3
376d8Ags9/D9NJj7E4h+m0Z0KIVoYzHR30uIWqE1w2upK29NDWsr1bvVFAzVN4cqm6rqV5L8NIaaqkP1LcqHn12vDNY2t1B9S21diOpCVUGqq1pO9OVTxJKwYKNJ1vFHuBdHuI2no91d4D7JtrNff9u9wHb7nlb5OeGjnw7nz3rs09Hl5flnzQrMJHptsrqWdwU6JgsdNblU9cfCdUTXFxA9jPY/DHNpibLrhu4xDH65qUsXr9fj8ViWZZomU5zqJpT9flN9y4pK+YYe1dQ2NbfY9imTnFuBfNOPLzfekc9jQfQOvxHAj1GMRt1gDuzfbwBG1Dew34D+qclJYxJHj/KRf98lelzvbRie56DHQY/mi4Sj+dq4HteLn1FgPdE2p5D/PvgPr69qaW2qqgvVtDS0toTkS2r8on5tfT3GqqmhuZn87yHeKA+I5qSupq+Hmd7HmDTAFENNvsX43BT1ZsabFpv+LVtQ1HiA0lnytrgmb0VuQFHwH6nJu+BCzxRegJpGdQBuZRfyfY4Kvnf+LmKO1uCDmEa8fEdLA4fgoRvRGad71XXH4wf26tWnL4rbqsctno9I08DerEEFKnQhoZbtXUhds3x/sbpH+rFtPjNJXcrNs6v+mO2earvnLlGjcOIS8h9AAQVcm6B9kxe1kvXkX0N9Q01NVV1zaH2ouaWpNbSupamK+46v4xtduvXsq2kg0AzTEPLNAF0j/yuX6XH9/o2KPMRPJaDAhEpVKFq+H2HiP+TfdLkeN+TJdFWJdXwZdrp6DebeLHV91n8fYhz3WKJqzmZL1ezyWerOKd/p30j+PYhjCpXzJ7CDI/YfgJnwTzvnA0uJevTA5Lab23dp+Hou0ty5DWk+JP+fYHZP7RZ+kYYfMOOwjzBWHJadHr7L
jbADHPYx+Tdfocc9bwW7q8C/tH1g7Gwrbjux7SYaZ1xKc9p+hZXkLay5ZW0fYv2KB46bJdLbvqHPj77eNpcGaQP1MXqKnteWps/Qb6Uq/T59rT5Hf1LPNgJto8Rpbb3FzVqadrc2RE/We7cNbGNdIP7nVKr2rPag/rT+nP43/WW9wDjRKDHWGOuMrcY24/fG/cYLxuvG+8aHxsfGFyBVfjA0M84cag4zfSAY08088wSz0Cwxy0AQLzBPNk8xQyAmTzPPBDF8Pliai81tYA/uMn9r/tHsvPzP2qra3hSj2vZro8HYFujPawViDc0VJ4mV4lm3pVltrH6nVbSd2fZMW3/9YhGvfX10M1VoFdpizIqu2nHam21/0+bqL+kt2kL9Ff0dfbJRbDQYU42T23bTZ8Zg/e62G8HCzjNu1Cr0Qn2HfhXIrnfFdUYQ9MnXxn5jJxiO1rYcsVDMoHJxh8jSTtd2aKn6Rfpl+h/1CcY04wQwByvMs8wbwRRtFz+YvDkgLNPih528YOXirO5WD+tt/SIweT2teKuv9bjR3xpgDbQeN88zh4BM9llZ2ghrpDXKSrBGW4nWreafzS/NT83PzM/NvebjxpdwHTIHW2nWU+Z75sfmEfMTsIIa2KkvzK7WV2Y/6yXzOGso2KJMKwuk/PfmAbO31cdKspKtYdZYK92aaO0D8TvXWmqlWKnWKVaGNcGabM2yAla+NccqsGqt1dYJ1iRrCoj9qVapVWiVWUVWMxiQadZ0sCNnWU3Wr6wt1sXWNqvV2midY51rnWmdZ222LrKutC61tlvXWNdZN1g51gyr3DrZutXaYc0Ey9dorbeutW6xNliPWy3Wjdbt1p3WHdbfrTest61PrE+tz8FSnGGdbe2x3rL+bb1jvWt9YL1k
vW69b/3Hes/aa6mJNXkd3zYHfneWX16OeVn+RyoW+ev0uG2i/RORdVXuykLdpGjP8TSV1k12FhlL/QcnLCMvY53cOMNaVVuPFYBez3qvgqhxprGioZWvH983ed9c4PKAHqxaz+kWH771BNp552xzVQPWMaRckTKHxg87wVgfquL49EEof+c1+07s0rU7FqWd1+tx92r86KKwP7/0918l+r/8qy3QTQ8/tpFB9Edg99oCr3QPNZS7vliXeHV6sRwxWj3XkO4c291crtyTlNv/442MvOU7lf4tN+nyQZZ9N+txWlw3YNZb9DhrWUs91TSR/yY4rhScRw+sDiOzFYHmQIkDKZH6HBNldFdETKTmNyvnQfNyugB6IfQi6MUi8n00EEmwLIU+Cfpk6EroU6CroJdBV0MH+dFT1HnnrXrcZdqekUQfjlSpz59B9MI0ogDMhdAXotnJqPUn8PsOcW7HWlc4hugVfvwAtMptqSpdC+iheejdTxBejxXHHE90EPbV6kI7tWE9vRX5DAJ8p03mFdjs2rPvoEGDMjODIDm8vYdnFy/f+IcPalCz5dArhFrpamGeCr0Sug56FXQ9dAN0I/Rq6CboZugW6FboNdBroddBr4feAH0a9OnQZ0Cfybto/Jaa3WVnwzwH+lzoTdDnMZlzmx73z/68dHo+wVxE0eP2CvLcA1pjt0b6Hph7oQ9DL9VJvAX48cZRjzlx5NkWR+KBODr7UZivdCdxoDtp8T1IDIXe05O83t5krehH2qj+JKb1p4mz+pP2wgAygQH6DxxI2rqB1C9lEBl3DiKxE7p0CPVcOIQ81w0hbf8QYIqhSAc9aygN2TmU4q4eRl3uOZ6MPdALfdSlzkf6Nh+ZO3zUcyfsweEk1g2nIVtGokdHkf7J
KOp9YBR5ZiWQsTkBZSSAMB5NYt9o8hwYTdrQRNJTEtEusByboZ+F/gR+RhLiJJF5IAlxkhEnGXVIJm0nzFfgNsYgfAx5D4whfehYhI9FeuidsBspCEtB/ilIm4qwVNIWQm9ORfnQ3jTkm0b6wHFkJI1D2ePI+8I4pEtHmnT4Z8A/g7QK6M0Z6HeY3kzkmYnwTIRnITwL4dCbob3j4T8e/tnwz0Z+2fCH+QFM7wQSSRPJmjaRxMKJ5D1lIunPwv7kJPLsnoS8J1GXoZNJWzEZflPI2j2FtL0wfVPpeGMadds9jQY8mUNx46fTqOB06nlgOnWfNIP63pNLVpIfY+AnfR30Zj/GDO4n/dTNOxNjNhPjDnNvHnVrKaKuucWYs6WkPbAI5mLS6haTfs8S0ucsJfPZpaTNOQl9fxKN3H0yGadUkmippJ50Cokdy6jbxiB124mJQyHAVoh67awhzbecRqxbTubSFYChFdS1opaO21iL9tSSZ+OpZN10KmCsjnrtrqORK1aBqq2n7pvqqcfVDWTsa6C+WxrJ3NtI2oHVYKqaaVBuM+C4GX3TDOZzLeKsJbH/TNIPQ48/i/QW6AfOAkyehVpsJOvOs8n8BDrpHBq88Rwannsu6NFNZHTbhLptAhxvIn3hJrLWwb4N+jroHdB/QvgnLNJ6HsbqPPTTeRSceT7K3AK2dysVN14GwnYbtRrX0cPlN6DffkvWtvtJf/R+Mj64H/W9HzD0INr5IJVsfAj98icaTH+mRXV/plfB4Hfb+Rjy3kmDfDvJc+dO0vbsJH3/TjKCT5DYCL13F2m5T1PXhU9jdjyDVfhZGnbnsyRynyPfxucoMel5mkF/A8p6AUzfRDEx9zJNO3C5po+/Wot/9BpNnH6t5t25XRtA12na
RuhRN2jCe5MmBkKn3KR1uegmzdgDvftmTaNbtF67b9G0SbdqvTfequnv3qp1vXqH1n3obcjnNs2g27UhL9yuaevu0HrsuFMT3e7StPS7NKPxLk1/6y5N7IXeebemP3u3pr0FfeBuTRi/QfzfaJ57YL7yGy3uot9pgk7RtcOroBt0cfgsXazbq4sde/X4Z7/UtQP7dW3fD/pgOqB7Nh7QR+48oPcp/VE3bvoRcQ/pPY3DumfFYd3ae1iPqzuCOG2656Y23fygTWd5li5vGUavD0yjW65lpOV6DHF6D0Pk9jTE0v/T2neANZV1a78nCYSigIwFHJWiolJUsEvkEEXEXrEXECIiEJBiL7GDFZFR7F2wM1bUqNhRsTcs2B0dSwICioXJXTsJELjOd+9z/z8+y732ft/d196ncM5ZDqQ3EHE/G4horxAJqjcWiZo3FgmfN6a0xiJT7yYUNhGJX7uKhPAW1XzuTWFHkXVmRwp9RBbrfOjavDPpviKLbF+RqHoXUdU9Q0WizOWipj4njUSSU0Zf4C1uBB/x4W0+Yl/4iQehh5gTDRNz4SQfSQYMF3N3SSQjxJySpMFIMbeNpMoosSDzhNgVmeLgzEyxpeKs2OL8WbGl6JzY0uec2M77vFiSeV7sknlBXDflktjFO0tsistigfdlsQOyxcaZ2WLfJ9ni6rgubqi4LjayuSGuprgh5nFTzOGW+IjJLbHo9R2xF+6KRbgntvG+J/b9+EBsXv0htfOROBZPqJ1oG6BA2zyIym4k6D868ZMOOsVMpLCofRjeXCYsauXAQkznVs09OM64HcdZdeO4ppO4WG4yxWdyY7lZdG0+m+NE8zlXbgGdhSVwzoJFFC7l7LllnBOXyDXmllN8BefMJXNNuZVcS24V15xL
obR1pK/nWnMbubbcJipvBydhT+ZxOyncQ+E+CvdT+CfXXnCQ6jjKeXEZFFeSnOcE3AUKL1GYxf6WR+FVjrN+SpJP+mfif+GmcF+5+VwxxzW2F8g5RwFn3V7gy3nS4bKDIJzzEvhwUtI7CcZxPoI6XGdBPc5XwJl1FjbgooScaAIdUucLrbl4oRVdxtTmlgptBMuFFtW2Ci1MzxJ2QyjibgoXc7eES7l7wiTuvjCRyxFyNnnCeC5fuJArFM7mioQK7itxvwlTuO8UlgjlZL6OVlYiC/sAEee4UMS1zhQZc2dEnMVNETfY3aim0yarjk6XrDpy10hQj1u5tt5cbkO9AG5TPS7AxG6liY3dSuPGFLYl8SN9iN0qk7Gkx5OkkKSRZNitFBy3myFQ2iVzp+yCuSy7aaJs0nMo/ZHdJME7Ct/bTRB8tEvhiu2iBN/togU/CXdyGM05OwznXBxGch4OVbgABxOrOXToPtLArDZcazYLoEPoaNfBXJDrGC7YdSgX4soZR7gO4OSuA7lI1z5clGs/Lpo4cSQzXHsJFK5c8AdXTvSZ4t47uKaKHZyNYypn4ZHKeU1O5UTTU3twM1I5s0Wp4JakduMSKW0TxXel+nEOGova0L9SYkJHHSvaUevAHg3hhMZozp7cQGd0QW86fsXiCu2O13AdN3BLe8uU3QR+qL0RLRYG1Gns7OKsHJoz9GfcmXsv7r289/qe8L7pfdv70mfHn0lfbn3541Xt/MJ/OmhG0CWyQjNbs0CTqFmn2ajZpTmiydSc11zUZGmuaG5qXmreat5r8jVfNcWab5qyr5qJ24o7iYPE8eJk8VXxO3GxuIqJl8kkkw0mOSYqk8amvU3TTDNM75o2MAs322P21Ky2eS/zheZp5hnmd81Nqiqq
RlkoLBItNlkcsSi2aGvpZznYcqylwjLNMssyx9LMytmqm9U4q4VWu6yyrHKsiq3aVvOrNrTapGrx1VKqiWxa20yyibfJsalrG2o7y9Ykr06eX97IvJS8XXlX8t7lFeeZ5NfLH5w/Nn9S/uL8jPys/Ef5P/ObfpZ/3vX5yud3n4s/mxW4FowsWFdwpeB9gUWhX+HQwkmFiwvTCzMKMwuzCs2KmhbJi3YVZRf9U9T2S7cv474s/XL9i9lX56+9vsZ/3fBV2/3AIFmoPDJu8uTAoGCZTPd9f3kk+7h/3MTJUyLjAkMj44pehIRFqseFyF8EykIjo+NiYscGytSR6smlYxg4+lVw8BvZmzEhY8eG/h0W/jE8Qq6Oiv4cHVMQG1c0YSJzEzA2duLkwBcvXsjevAmNVKvVcUVF+vzzOZ3QHoR4vSSQLCSh/QiLSZaQLCVZxq6TlELzI1yIP5AxBvg9AuhDEkHyRA60ofB2P8BlJJ2ThwAnSX6yz1z1AS6R2FI+RX9ARdfAZym0CgJWUFo/4r2nfLaU5hpSftXUleLxVOaeEXRtEgYcpXwriNeDwhLCqvWmdtD18wXi9KKwG2H+I3Q9S6QW0w6KJJIVJMnU+vRTdJH/B0VWkqwioe0Uq9k9NwL2Gl4Wl36K9F+vm7Xr6z/j2vwou8gu/1+gh583Yn8doOYb6W4ubrTS3RFfb6X7RHRNJ1oi7OahudaJBf701KVzEhZKt2Xqrl3TKbz//73x8T3YHUkRmtG8CTkhDndloQBnerBrOw7D6Sp3DVFDqbFrOd2HDddxuk6t53SN7kRpNRsAuZYUWuiatYHTyUaSTXrZTLKFZCvJNpLtJDtIUtlV7lmh+UvuOV3MpdtxmEVXn9XtOe3dUt1XVXUvoDrSrJ8N
pFx0jb8+ALg5jGyW0g6OoqElXUJpXbsDn4bS1eNw4AjF/6BwIeEdqIfTCOtL8WAKl5NVlVCeYcRZQhJFcoaw+xRyVEc/knokWylvCLWnDXHHUvw94XVZXaTHEfaARmwYtaeQLLM1teUSpfWjsvdRum03sn4SE4pfpbhjH5rH80LzU6ISa50rjaPUSXdXnU5Hb6Tr9WPsjsBw1n8Ox9mdAAO9c3Md5wTp3fU6HfXRV6+fJP1bOx3/FOketXTpp9k8VtfpmaT/o2/DGcbR13uW9D/1+jnWNjOdfp79FUFfPp1ZoIdev0h6P71+ifT8Zjqdzjpw1kmnX+Z0HzJkOns6xj9Ap18l3auBrp3Z7D6Bvt5rzL5Mdfp10r+00uk3SG/ZVKffZPceGuj0W6SfaKZbDLdJ/9FCV+Yd0guMdPpdvS4s1R116fdIf6/X75Nuqa/rAWuzvvwc0r2b6jgP2X7jpNMfkW7nq9Mfk35Y35cnpHcT6+725NJ/T1lb25fHn7F5bqeLP6f/XrC8ruXxlySubcrjr0g8DeKvab0cuCw0b6f9WLmAfU9XZGREmrH24+WCso/e/zsuzbsiNM/UPp/2//L7n+7pVXa6Uvo1w9L82i/yk2Uo7C1IsrR/a1Kws+1ijfYLb7pu5OnvTxXzZfddb97o9KGkhxekJ7KF5nHewoyX/D+zXWRdaoToP2jathPN3z8dm0443d5zg3LN1yonT5aw8/hnvGSAP/0u8Mtdat3w99/O17q5LaRatVn6srM6qtuxfH/xDc7P1pw8fZ0/XFjlgUnYHj67j+/t3Qfm8HPb91r7/IE/D+mpa0LzD/XyePnp+Nq9PddKWrX4sbPDFzU/4knOut8CxisDFRO91nxU87fGLLCaMjJROW+m/F2NV2r+
ty8hrfrdXiyJnVfjTvpDNf996bf6iuuLlE+/5DYJu6nmA7P+Cuz1NUCStTbOpvMlNb/6Tothr7cmSuYUXLzidUrNR0ydM2LHmlUSy4Rv4YMPq/mf6pKk2oeXSr52iXZJ2kP1rWsW1eGUl2TLrTseH7eqeXN5YkJL4Tjl73f+2T9mrZq3ONnMud/AP5R9h1nf5Faoef/3vRarFX2U2e7hmScXqvmahfeO1b+8XPncbee+NbPV/H7/4X+/uqOQ9F26PStlipr3W7H9fY3fFcqpfadLMqLVfAePp/55dsuU75csbvttnJo/3f83fnHCIknc1cgPw4LUvNOHahPWPVypvDtcNPf5MDUf0Ky919ePayS7jo11XzBAza9vO//q7LfLlHUf/nTs01PNLzm3w0cauVByf/HoeE9fNT9d9DrdaIpCsvLJ9OVdeTWfnJb2qmTpSknb0XHyKW0J94v9bDNygYTfcaD3dXc1//mtXYpLF4Ukd9pLWWcXNT/SZDw/NWOlclZQ0YtnDdS8+27TiBdfZ0tePLUrWl+Pxv90ZO21Dh2UiQ8f3Zxpo+YPmVWJnt1mkcRc+HrHPGs1v+zq9YSk6nLJwGZeO/dXUfNHdqf3jOs5R1LjqLvZP8Zqvkfsnpdcx/kS95weP6M4Nd+t+M6IdrnLJJqawQdMfqp40bClnoqt85X5G5NGXfii4sf26Z79qVuS8urO9m1S81X8Ure+vxeLVyvH5BhF7Puo4m+3TvZ6d2u88uvGNy0fv1XxNX6/ftDWdrXyTdpv59xeqfiIHs6pfhvnSRxbWvfY8VTFLwxtPCXAeoWyjmKPqPMjFT8soZbfstTBSuemXx3M7qv439d0DVnrOk25Kq3Pw6JbKr7anrMBn4I6SdwSAgNMrqt4dbCx
p+mYlZJBqPtJekXFTxZufvQiWy65KTlzeMtFFd/c2pJfqlkheXrnQZ7zORWfvn/KieuJEySNnFvfe3RaxU98PuDDyborJFVzS1YfUFJ/to5Hy+RlylTX9RMOHFPxXbeueJL9dIGy45gbWx4dUfGj2lqevPh0knJ27/UDXQ6p+C/Dp370tZ6vtEwacWXbn5T/QYmNUasVkkeNDrfusl/FG61d2OxoylRJyaVVd633qnjTAXVevghKlDQZ4Jcr3q3i31+07TPvUkvJUd8hC512qvhWmcEuf3kkS/wc9taITFXxGyesDuz2erHS9MmEYy+2q/i0nmrPCy0WK+f5t0+fsU3F7/vbJWFS/7lK+3PZLX23qvjBgwdOyr2+QtnQ0X922y0qPth2hmKX1SBJzM4ed/03q/jGjiNPqw+uUF7znDlmwyYVP/tYywV7rccpTz8yj7OmuGpnRIY6JEjZrLZMcmCjiu8b/3xAhycK5dzkvt+mU/yG19AZwXaTlLGjPr6Lo3j69EWZ3VTzlbGztvutofjCv/zredjOV14O6TjwA8Xv3DUdeXVdooQf8bR3KJVfd3vPY088pioXcB9iqlN7wjJDBpR8TJZ4nGnOfaK4f/j93S8+yCSje91oXUDt73jjYLMLm+OV1rW9BjSi/rZs45l/JHSF8rfrPVYn0HjU09i2nztSodx7qb5vbRov+aDonD53k5WfknzWPkxT8VhoMSxkb6Jk9ZiFDy/tUvGH3uedaXZ0ieTxJueOb/aoeM3bC+sCjsiUi30O1/Sg+fIZVTBkzpepktYTa6zeR/M5p0O9VDvTFcqLmuXmw2i+m9QLX5Sxc4TyzYVr6W2OqvghxxKnfasfrrTsl3XV57iK3/Wt0LFTpyRln15PN84+qeK7Lx3z
IPzKPOVx8ZWo/EwV3+j6cpef+8dLEvO2zl5+XsWfiDF70ep2hKR+/Ve2QVkqPshxtKPowgKl7M2IqWOyVfw995ev5tdZJGnh1u3j2pu0nk4o79w6sVw5oqHXAeE9Wm/uqnXu2YmSwQeb/7bhoYo/ODRGPjd0ruR0yWT/MFpfh9YvXXXt2WzllII7p8No/S1ocTVpYu3Fkr13hq7e+E7Ff394q9uyqYnKMUeWNBGrVPzxfU8GPjznr/xRo3fGlgIV7/1lRweLbYnK9kPeLIn+RuO/Ym/bwvtjlV1G/vg8QUP2unBw2EvVcmU3483N043U/LXcUWYPNLGS22e6J9aj/WZPStL3HyeXK03rPRh2lvajg1X2N98nj5Gs6zcvd60t7YclG4d7vFoqmXJTM2q3PfGHmN5a9nyupPutQU3zG6n5kNq92u6/FiQ5/NY4OaKZmh9rmxTuGhYiCU1UP7Fvo+ZvH86eY7NQofx+boS/Oe2vkd81/Ii9y5TTEsTd3Lqo+a4749ruq5qo/JxQ1WRBbzWfKu6wY97WWMmCbT+e2AxW85aO3vYbls9Wpsy5XPNVANWfdOZen6FLJfM8Hgv/ClXz3cO4PUPaz5UEHOIKHGLUvJ3XIbHDvdnKUWuntlg1Tc1frtrF85hzgrLJ5qLqvvPV/J349gGiI7GSL/yit00T1fz46PV9P16YI5nT49KPvmvUfN7yO8usvy5TPkrctmX/Ntr/Y+u/TNm3RJkfstTNb7+aN7HfJVWeWyppNDRQ9ftxNe/xYee5ZJe5klXHw9q4XFDzqnm33HcGL5R4d5YPm0DH20+vPF8fb7NUWf3Uur0lj+l4dG15T8+EiZKcxA2zzrxV8wnZAdIzRv0l+eOXuZwtUPO9Iu1LPbbqHM6ERsrR
NTxcFhIYbq91FhgjGx8nkwfJ4BMZERgq19HRTxYTFx6r9dwZLYuKlsXI5FovqOjFfHnax8ZORh9ZtNb7Z6TcPlgmD5UFo3cU8/YaqnWdGmsfxfDYWErvpXdZOiY0XGZPbQkOjZYFxUZGTy5DoqIjg2QxMfBlDNmk0JjYGAzUejuOjYy0Dw+MDtF5VWX+G7WOKrU5owKDZPbsUSZ7bRsmhFIvesdp/YhGyCJY+dSNyLhoYo2Oi5mMrvJY6l1clNbh7uSYWFmEfVBgeHg5i3nhjIwOjA4Nn2wfJw+cEBgaru10V/mEwPBQyiSThaETe0rKTVedfXioPIzyBwa7Rcopk7aHuqLhU9pL7WhQyTRmnSLlckpkQ8TGNJamgMZJFm0wdLGhEdS8yLjYiuQxcTE0kn6RMbH2oTH2wZET5WUR5vw1MGistqXS4GAqWOu9lTKgYzTzBWsfFUoj1rVZb/3klo66vg/MqbAuGzqGRwaFlaZHk2VQH4Ir8fUmUD6JXWMqRAfIJsXqBkI76J0nyYJKnR3pqi8dTZrVOObAF1K9Ys/8fepmPFIegv6TI0ZHhocGaQdZ665Yax9aj6hlpAGkRATKJ9tHRlFHWbXazuvngFqubUmwLCYoOjSK2kdtLZvWjoHBlWGWQ+tYtMwkGal0eLTmWWaR5XWzBsawrGz4DGsos6xgMhHt2E6MjKPCI4OC4qLRP5a5aNWtsaDICWQBLE+faBrmyLgYe5pjGVssFVZWUCCt1XBK8o2TB5WtNQNnyKwZEdRY5iuVFgJ1jc2hbtF0pYUaGzomlIqNpgUygdg+urnWuuhlXqhlgdpR0y608n7oWcw2mWXqF5mOHsNMWdvLGPRgMzU2MMZ+tIxmI0ZGfaI6+kRHxkYGRYbr55+NqL6F
uhEtH342daMDmTtsGhm9ocXQsMliqQkxsaFy3SDo56PcQnvqO1w+N2V16lwbl/ll1pdWBms7XtbPCskxcVG0G7Ah7a/NpCukItKrQqws+5jACLaHVOSWrs1fgdqNQJ+7jFixbb1ksRMjo8PKln9p3HD5/2p/ket4hljg6NLW0xrVOnXW7aXllel7HMq8VWuzlY+C1mN2WWInnW9rOj4E612T60bYPmZsXKy2neW2GxhOLQ3W+p2mvoZol1Q5aphKK4PsQrs2xwbKg7UrKSKSFkv5JtY3LpJMVDYpSCYLLrX64NC4CJrlOHkwBmmnXZ+kNf6edEALHRsZZR8Yy/Z51vh+evvRemyvONrdKYUZsmxSlNbCSuNaw6YVSvuqLnFiILPDcdrRYMMdI4vW7pLSAx/ZozrbBcOQxx02WmzUkJtjXFeYLNLgktBdaG6s5JZxM4VXRC54ZLwfHYW9hE84C1ENbDauyiULzAVtjYMFSoFGMEL4VmQuviG4aqQ2emz0QlDPuLNgHmYLwoWRonwUCG2MHuKRsIfxAMFUbr3wpIj5K64hOIGDwghouHmiZkbfRG0h43y5jThqnMbFCPqz5zY/Cc2rOJQ5ymkmgDRFRa1qJeoiGiiCdB9FBJtIOUuKo69RgJHcKNAY2htbut9l47+NvxnXE7cTdxWPFEOaR8SA3icCjUL25PI2bj4Dfjj8za/9Muu2OZ1H6eLf+JeyZo4zXaZIxMOrt3DaMUty8mrelHhxlD6+XFKaTx+evu3QYua0hwJvfZgJ6TO10PxdDYWOYOqtDzOF+kdZmbA713O+bYFPLzl+NqmBW4MaIbdlEUY/zoRk9R+QJnZCUN9/cOLpbhwNvID28ga43bMjuho/h+n7pqiTdAsf6v6DJn/WwTuv
VBS1mg2fE02x7u+5OOQUBemMUbi/vB36z2mHdYXtsGjUXDT+dhLFdp54qlkFyxQjVGumhtnQRYiwi8CNGa1herURfHsfxYYxPNzej8LxRnF48+ESOkzNx9d2YiT1W4gfYe9h9+comIxYgubCgZj60xd5u8Ngr7yB1oVr8GpnXYwMXA6T3//CvNUybKo+Cku8x0KRo0GjmJ4wNnbHlYE1cDktBlNfBiBscSZsz3fBtZBzMH33BEPmOGPRhPPYUWclfPbnwnbQLWz3MoKRWIMWM3ic9XiHlN5PcWK6B5w6nEO9MDU2Fo9EK7v2mPn5CvIX1MW0RAeMazAN9+Tf0dxtImp4dsLh6hdxznY99p4/C9eeUlTBCMyf7otX492w9uIatBgNHLo9DYdSV6GN/z088PqCrVY26DnhJ4LXOyPqwW4ETSvGlPRBqFXjLTK7DoTn/YdIndsWDepfxf2FEzF0QH3A7hjyzX6H7fVn2OiuwZh647B6UCD2/OiCGTNz4Cg7Co93CfjrdADU568hvLUpRvB3UfPpAwz2fIqna5Nw27ExGs9/h5eDe+LiFQ+YvKqJ59OvolZmHxTUTYXN82Fo+ltLzLEejTl+HIqWDsPe9Jmo9/dn+HXrBKuQO9iVm4N9ozpiXOB1mDXehjurD8F4x2cMnzgTW8/OQaAkHgtjJmH/4qGIfHASbjuCUHj6KpbMUsPpTAj8r3TGlYet0TjtNs4GLoH15YkQOVWHte9anB9yHlkXfNDzwHKgVgHudtqLJl3foOSeFXDqJ+olZyPqugq/eRXhY74CB9+ew6XixlhhlIwz473Q1PQgzDsXIN56HXbbT0XTwxvRJekspno0QxX/CESnJiLsrR3cr67E5JrdIJ38EoXPEvAueRVe/jUXq91X
If5TGEaNao0TJRbwW3MIIdvCMT66I5aM8MDGGhlQvjHFEveG+BrbDs2N6qBqFQ7dTcbCVTUYXXYlIvatACfvN8DX6Tsg94vGxppqLE3egUPLv+BW/764YfYZ9iktUNR9Bg4EjUWu1yh4jxBiXsJM+PdrgjbBmYjIsYKHnweG9YhDr/F30XmAHOamZ+BcFIrqY+6hkXg9Roj64JDnY7yfcAELvtVC17DpqNvoOFaGNsHF7D3YW30AEl+OQ/zDBLhG94Fo2ylMFCejoHkU8LMR3o9Pw5izXRH8vANW5c7BVn4VOiWXoOr8xXCXPkVSu/XIjVqMWkffwuSZJ2q0ccFwxSYMVayAVbUkWL7LQbhiPx5ruqNtoiWG2EzA6O01EHj1BC4lHIOV90nc/ixC17hG+HDkCx47noBZ9V1IcGqG4DkTYOrZAhbJtdG3/S7U3XoW+z/tw3Ana0Sc7Qm3KeuQOXAVhPwcmOZ9gYv3YkS4r0a7Q2JUsa+BnHPDUJR0Hhf3dkevK9uR2uYa/trZGruTkpHbcSxsg55iwmI1xi7qh5+P22Df5t14VsMdpKDKj0cI7jkGn4yOoomsOQYNPI0umvYY9+0Y4k4VoPGKZ9itaI4xi79AdLUGvjsa4+HruuhwcBsG/b4Mra+ZolfHv/HbqW1oUf8w8nbVRm9ZGm6f2Q5z3hLDJl1D/W8TMHWRCAm1onFxR39Eyl9C/QFY220wzj86il1jjmPCjRu4JaiLP/PdsHj1GZzbOxHz/R7h64hNuKgoxJ68Zsj9uAb8cCVuPo1A4iU7OD8+gq0N2wP712Bv/xU4MkiEJm6H0F0xA4/EqZiwywJTh2xGTWtnPDnqhu9vSpDw+B8knCrB6wnhMN75E16KKMyT10DJAg0ae4kRGNIC
zjbz0fPke1pP+7EsQo4/QtrB/fQwzH3gh+bPauKSWyc0DGyFy1HX0fxqBk6Hl2AbtsAo/DWG5m6CQ2QXjLa+jWPD5yIqsCvCBj7H6n4c+vi3Qb17R9Ei/zx+k4/CiOavMa/pTtQ9cA6bPVrD5Og2vP+T9qivDlgW+hqNNBNRRaigfd0Nva9tgv321Ti45Q6ajTDDoW8dUe3RVUw/dRNrH5/B7loncWXLLJiMG46m/rXQCP6YWT0PL8TzUd08GCulS7Dg1FM8KnFGWMMjmJrQEkYF/+DY6Q0YO643ujmnoff5oXArVuLB0BQUXvoDVXsugX37Hdg2aBSq839C0fYPZNtzGJ87H5efHsHpgCI6264GThyGxel7cCDzJvr6+6HeDwv8EX0OW409kendCsZPpuJ552z0avId969k4V2BFNOCn2JtcA4ennLHtlXnMHHwXYS+uoC8R7/heHsJfG184R83CrdPFkGedBF7mo6Ahc8n1PHqiMDzC9Ck5G+8vV8Ax2lXELm8FUyeX4DmwRLIx71EeslFrDA5g2kjYhG29wCuydfDK3oqLlYbh683dqJJzDMcvnwcR+ns6OWBqog93gBvpgcgNmchqtZwxSybKpgxJhlck5rYOGUCSkpOYWBnNR7Ssfvjw9+w6PgxnF/1E+5pjZAvP4fkC62RkzYQh9IO40a2BawT3BA5qCVcByZg9fVXuG9/DGEjd8HLeR2qjcpGiXk3vCj8gaWeEXg53xV/352Ln4d2Qq26haatLqNZu0C0dfDB7w+zMOunGX50G4dmdXLQ/9Bc9Fq9GAMcs+Hs/wSZF+/D3HYlakdlIPSPYDgNDQDfT4WZ1SxReLgafl4tQkulG4kK70ZkI3dkAEKWrkVSCzUu18pA4OC1eDFIib5z
LiLHywq54/3gVicX+202w8HVF0MKHuDhlBRsGJCJ3vO/Y6DxT7yZvA8Jjq3Rdq8jQlY8gf+7XZjt1BZX3q5F36rbsLrFn9j5wAKhRn6QHcjDzPhUxPdYhW+3WsMh6SCmzu6GlBsO8N74BE+6+ONFbHuEfOiIf9Y/w8i7ozA1ZBuO75kC/y9b4BJfH9Lj/hgiN4GD83y06zIHCa/+wpsNd9H1hzc0A/9GHcsruDBkIZK/u+DOmQuwvHADj4fuQ5cL8zGv02g4zPeE6+RkWAUugHOPqVC41kan09aId0rEJEkC0s6/xpvHU3G+/Vk4Fb7H1xCygaTTkG11QYcVf+LkNHNs6/sEjXKDEPoiF2uSbZHW5A+Mvd4Ypp8OwWejPXqlXEHU7CDMmFYflsc8kFq0FNUHvoVDvgkO0zlN5Iye2G7bF4e/7cbsZ/exMjcQNVsLqM6NmLNlM6I/RaDdkimYnbETYR7D4dtoGNDyE25jIn4W+oMb0hPPxysgvTNPZJ7KebOTZ3bW7eYTy14PU6T4FjPvYwF9syd5svic35nHX3jbN5zCHgdUOM5+1Zrx6xaEthJoIApmrhdFGo2V9s/EHDQajv6xH1fpH/uZaeyJIaSYSFMP4Iy0qUGASRDeCQWljxqyv9vqc+gfPZQmLBCZc3TZsJJCn1IQnD2dmCsoe3m1TDPWiDUmGlNtTEkXO9pmaRsHlBf5nhVZHdKF8SLzeoxgVlYfK0z/92OdLj1OJL8KiaXvqpW2WKuVPy3Jfo31ReqLNqj7rwSRub2uyZxBBt0YsV8VTVWiJS8Umbf/i6ph8vZfxBD/q6JI86iAepWJ7FcavmVOFBeLzBuyC52WBu7idxoBPlOA6aTP0Pr9070PSNzOs0ifzS6GwNwggvkPxHwS
9kJwvN77uWFZgWQyfv+9rPQl/4eyurUBevz3suKX/h/K6tz0l318TmV1+Z/KKnX2qrcDZl7MpR0rAukire9s3ZuMWYk6M7vLwu+QzllOoTfNLYUmLIeG5ZIeYsl0uZtJoXyqK7Tfyma/Wq2AjXo9phqwSa9H0MnKZr3OHjnaUnoBTfpWvZrfAnQ2ofsluwHb9fp1avqOUs++1JaMJJG5oGgYpOdJsZhGuVL16NQWkD5h6EdC3zF0BdWbpkffEqpYITIffZI5D9Unyqn3u/S6VQNgt143I32PXjen4dmr16fTRrNPrzs1ojMwvW5Herped2kE6UeqyKmNB/CnPvE8VXpAr3+vChzU62vc2HunIvMhL5yAHJI3JB8Dy6a9zBXvff2b6Vmltx5IrpBcJclmQ8OGiuQGyU095xbJbebAWGRe081P5zub+dI+2KPMn7Y0ncBq2pdc/c6XvfD0jjkuFpnbJhobvARLuLAcL2Z4SauKuKAc37SScJP6Bi/KEi4qx7MIt2woMsDtmTlTKvc37QUMndyhEhq/itD3kKZQaBtR1QCtkomg8rIzGW5lZNC2ivg7hse3/9f8iSmEWxsZ4CaKsrH5QCbIcHc3g/Ir4s8N8dL8gnI8fjXhLpXyG+DphnhpfmE5nsNwj0r5DXDFGhq9UryENnoHwqUplMp9JHOjUNrPtbx0BytFmXfoTyQqErU+XsorLaW0l1ROMZXTprdxxXK4fynHkDeLtSZjLbUmj+yAQssd7oYoc9/M0HyyA4batC5HpSxv/DpCP1OPKLRsYvAy9hmGpjO0gKyAoRbNK46SNIehhWQDDP3hWPrSgB5VrCe0iCyAQsuN7pXQND2awVBXi4rzI73J0C/UdoYq21XKW8zQr9T2DYSudKqUdxOl
csXUdoaG16qEZjH0G7WdoWvaV+pRnh5VbDRAy/KmbNRt5WkMLWxQCc1k6A9qO0N9KqPvGPqT2s5QdaX1IE3cRGgJtZ1Cy09GlVqVoUezDNGS0tF4ztB/qO0MbacfyZ+laPxmQumUIoVCy0UWhiVn0hgxlK1yCgXnaP/MJkXIsaPhQwaxt/9ZxrqGC4ihii2UgcGJpFge9i0vV7s+0hjMHDVnMOW+Ox1htrCC2c5zc4uuzucM+upMG3wZVMySqHpp/FYq9ZZnpXHYRKkCEXsgmMEFzStPLYONCM5hShwdo15vLe1NHksyZp802UbKt/aQLt5WiqWwJDH7aAFTnGvRQbkMy2RJJuwBalIsG+itSVg2qww2Zfe/GexS2WAStxNsxk61SLHc41t5Xhlszs4VGMzVr1T481I4zxAuyx2/Qw+nkGLZwr1S7vRSONMQLpvAHEq1q0LRqnqxIPnqWnmaU/UsS70w1qimlVhpxLJmLCu9MNb75jTpBPTnuPItsRoB1nr5jb3pa1ahqP8tjwY0jRpWnWOuJuk0iKQWSQtD82asrP8VK49YTSqzwt3LWVVpPNOm6M9IqLs76ZCRajCZRoTvKcdvMvxZ2/L5qIQXE25Zipfbyi6aLxtmK6RYjnc1XMe0UjN26VZNFoW2D9pVRI3Kj7d5DM91/1c8ZTeV/lSPm2orn0vGQqkCW2YsDG7looPFpXAOg2uzzYDBe9pUghV7CP6dbQZ72AHI1NASCU5jcB22GTDY0cXQjgm+yeC67KVmpuwzgrRwj3b5zaKS95Jl1WMPG+uFfYNIdQHSdXtLKWmMwh6Yd9DLSN0nf6Tnyyg3GcWRoPp6Gan7CpD0YxmlmFEaENRQL06c9sNA0uR9pZRNpNk1ouTGemnC6b4VVG6Y
xMpiLGeKuujFldN9QagCK4+x3CjalKQZSXO2cq4bGiaxUvYTy509os7MVt9uq0uVyspkrJYUbWXAql2Z9Y6xGNLCgOV0sVKNien/gSUsZWX8J1ZZjc9/xXKpXGP8n/+BVVZjOrGsf8GS3mSA9sSgsQLxYt0pU2u2ZxJQO97I4MzBgNCG7ZoHiHC8+a8J7ONXmYzwssWvCe3YYmCE/a1/TWjPlsNBImz4F4InWxCM8EdrgyExIEjYkiCC4A0dPj8eLDtGsqQO7Bh5iJTU1mSih0qxTSzJix0gmaJ2glRZhmWxJJ4dHUmp/aiFwWzFK8r+CuvNDpGHidCwcQUCTAwIaYxwwdfwrCyxrAQpO1gywnijigQTA0IxESynGVWsQpp4hJrYkW2BpFj+bGYwLgzOKIWzDOGy3M8Z3IlNPSm1JzY2qN2ggz5s6o8S4X7VCoSyDjJCJiO8qlqh/rLXjhjhHSPk+ldsoMCAkJhBhIf+hlWUD1FnNvWM8M20AqGsDYzwnBGMzH49yL5s/o8R4WTVXw8yI6QzwuVKvSgtoQuzBEYY1LxiL0wMCIrjNNCjm1ca6BRKFfgxO2CwlajSNGWWwjdJqW1leFlq0IOuzAoYIarFryeKGdqmE0RI8vj1RDFCFiNs8Pj1MHdjtsAINu1/PcyMkKJkxl6RwIkM5iGTET5VqVhCFQPCOyJYfqlSaZAUJ2kUujNLIMVS2rrSIKWVwhmGcFnumwzuwayAwUs8K+UuLoXjT4nMt3CleOUx7klaL5LeJH2YblSRZ/IvvFEVLkDKy+vL3ngi6a/npVStyDP5F96uqtTP0yJz5zSK7GQJ+iJ3U7iHZC/JPpL97PUg9hoWdW1d5i8yHPgPGYopgzC9Yd//AsI8u48C0QoA
`};
  }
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
