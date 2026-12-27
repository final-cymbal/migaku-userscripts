// ==UserScript==
// @name         MigakuPopupExtended
// @namespace    http://tampermonkey.net/
// @version      0.10.0
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.meta.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/MigakuPopupExtended.user.js
// @author       sguadalupe
// @description  Kanji and AI shortcuts, Academy cards and notes, plus Japanese SRS verb forms, kanji and live word tracking on desktop and mobile.
// @license      GPL-3.0
// @icon         data:image/x-icon;base64,AAABAAMAMDAAAAEAIACoJQAANgAAACAgAAABACAAqBAAAN4lAAAQEAAAAQAgAGgEAACGNgAAKAAAADAAAABgAAAAAQAgAAAAAAAAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAVoAABNaAAA2WgAAXloAAIBZAACXWQAAo1kAAKNZAACWWgAAfloAAFxaAAA0WgAAEloAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABBaAABHWQAAkFgAAMhXAADqWQAA+VwEBP5gCgr/Yw4O/2MODv9gCgr/XAMD/lkAAPlXAADpWAAAx1kAAItaAABDWgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAATWgAAY1gAAMJYAAD1YAkJ/3ctLf+WXV3/tIqL/8mrrP/Wv8D/28fI/9vHyP/Wv8D/yKqr/7OJiv+VW1z/dior/18ICf9YAAD0WQAAvloAAF1aAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAABVoAAExZAADBWQEB+mwcHP+cZmf+0LW4//Dm6f/9+/3////////////////////////////////////////////9+vz/7+Xo/86ytP+aYmP/axoa/1gAAPlZAAC8WgAAR1oAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAVWgAAi1gAAPBnFBT/o3Bx/uPS1f78+vz+//7///78///++////fv///37///9+////fv///37///9+////fv///37///++////vz////+///8+fz/4M7S/59qbP9lEhL/WAAA7loAAIVaAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACZaAAC1XAMD/YRBQf/VvcD+/Pn8///8///9+v///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f////z///v3+//St7z/gTw9/1sCAvxaAACuWgAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAALVkAAMdXAAD/fDU1/+vf4v///P///fj///z4///8+P///Pj///z4///8+P///Pj///34///9+P///Pj///z4///8+P///Pj///z4///9+P///Pj///z4///8+P///Pj///34/////P//59bc/3csLf9XAAD/WQAAv1oAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAkWQAAxWALC/9rGxv/Yw8P/8morf/++f///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///++f//wp6j/2ELDP9uFB//YAcL/1kAAL5aAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABNZAACwXQcG/66Agv/Unr3/Zw0W/4E8Pv/y5u///Pb///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///89f//+/X///v1///79f//+/X///z2///u4On/ejIz/2wTHf/ag8X/qlJ7/1wDBP9ZAACnWgAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwAAAloAAIJZAAD9nGhn//nY9f/+r/7/m0Nl/18JCf/Tt7///ff///v0///79P//+/P///v0///79P//+/P///vz///78///+/T///v0///79P//+/T///v0///79P//+/P///v0///78///+/T///33///LrLP/XAUF/6RNc///rP//9qLy/5c/X/9ZAAD7WgAAeFkAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAQlgAAOt/Ozr/7dfk//+4////rP//w22i/1oAAf+4jpX//fb///ry///68v//+vL///ry///78v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///32//+vgYf/XAED/8x2sP//rf///6z//+qV3/96IjL/WAAA5loAADoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAANWQAAtGMQEP/PtLb//87///+p////rf//0Hq2/1wBA/+ufob//PX///rx///68f//+vH///rx///68f//+vH///rx///78v//+/P///vz///78v//+vH///rx///68f//+vH///rx///68f//+vH///zz//+lcXj/XgMG/9iCwv//rP///6r///+s///KdK3/YQgM/1kAAKxaAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABTWAAA9ppkY//85Pr//6////+q////rf//w22i/1sAAf+3jJb//PP///nv///57///+e////nv///57///+/L///ju/P/s3Or/4szZ/+LM2f/t3Ov/+e78//vy///57///+e////nv///57///+e////zz//+vgIj/WwEC/8t1r///rf///6r///+q///6pvf/kztZ/1gAAPNaAABLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAlZAACxZhQU/9vFx///y////6n///+q///+qf3/mkNk/18KCf/StMH/+/H///nu///57v//+e7///rv///36/r/0rPA/5hdZP90Jyr/ZxMV/2cTFf91KCv/mmBn/9S3xP/47Pv/+u////nu///57v//+e7///vx///KqLT/XAUF/6NLcP//q////6r///+q////rP//1X++/2MKD/9ZAACoWgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAADZXAADskFVU//vp+f//sv///6r///+t///XgsL/Zg0U/4E7P//v3/D/+e3///js///47P//+e7///Dg8P+mcXr/Yw4P/14ICf96MDT/kFBX/49QVv95LjL/XgcI/2QQEf+pdn//8eHx//nu///47P//+O3///nu///r2er/eTA0/2sSG//eicz//63///+q////qv//+aT2/4oyS/9XAADnWgAALgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHlcBAT/xKWk///e////rP///6z//+CKzv98JDb/YAwN/8ahrv/67v//+Ov///jr///47P//8uL0/5xja/9aAwT/fzc8/8qmtf/u3fD/9+n9//bp/f/u3O7/yKOx/3wzOP9aAwP/oGhw//Tk9//47P//+Ov///jr///57f//vpWh/10ICP+CKj//5I7V//+s////rP///67//75om/9bAQL/WgAAbwAAAAAAAAAAAAAAAAAAAAAAAAAAWgAACFkAALVoFhb/1r6///Cz5//gidD/s1uJ/28WIf9eCQn/rXuH//Xn+v/46v//9+r///fq///46///tomV/1sFBf+JRk3/59Hj//rt///46///9+r///fq///46///+u3//+TN3/+FQEb/XQYH/7uQnf/46///9+r///fp///46v//9OT4/6Vvef9cBgb/cxon/7dgkP/ijNL/8Jvo/9J7uf9lCxH/WQAArFoAAAQAAAAAAAAAAAAAAAAAAAAAWgAAHloAAN1bAwP/axob/3AYIf9kCQ//WgEB/3EjJv+6j53/9OT4//fp///36P//9+j///jp///w3fP/fjg9/28hJP/exNb/+ev///fo///36P//9+j///fo///36P//9+j///ns///avtD/bBse/4I9Q//x4Pb/9+n///fo///36P//+On///Lh9v+1hpT/bh8i/1oBAf9lChD/cBUi/2oQGv9bAgP/WgAA1loAABgAAAAAAAAAAAAAAAAAAAAAWgAAOlkAAPJ5MDD/i0tN/oQ/Rf+TVV7/toiW/+PK3//36P7/9+f///bn///25///9+j///Tk+//04/r/yaO0/8+svv/36P//9uf///bn///25///9uf///bn///25///9uf///bn///25/7/zKi5/8qmt//04/r/9OT7//fo///25///9uf///fn///36P7/4Mbb/7SFk/+SUlv/hT9G/4pIT/91KS3/WQAA7VoAADIAAAAAAAAAAAAAAAAAAAAAWgAAVFgAAPyugYH/+/b+/vLg+P715f3/+On///fo///25v//9ub///bm///36P//3cLW/5FRWv+eZG7/69bq//nq///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+er//+nS5v+aXmj/lFVe/+HH3P/36P//9ub///bm///25v//9+j///jp///15f3/8uD4//Tj/P+fZXD/WAAA+VoAAEoAAAAAAAAAAAAAAAAAAAAAWgAAZVkAAP9zJyb/2L7H//jp///25v//9ub///bm///25v//9ub///bn///z4vr/klRd/1YAAP9ZAQH/rHmG//fo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//9+f//6ZwfP9YAAD/VgAA/5ldZ//05Pz/9ub///bm///25v//9ub///bm///25v//+On//8ehsv9pFhj/WQAA/VoAAFwAAAAAAAAAAAAAAAAAAAAAWgAAbVoAAP9YAAD/eC4z/9zA1P/46f//9ub///bm///25v//9ub///fo///hyN3/axwf/1kAAP9YAAD/gDk//+/c9P/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///7Njv/3kwNf9XAAD/WQAA/3AiJv/lzuT/9+j///bm///25v//9ub///bm///46f//0a/B/24fIv9ZAAD/WgAA/1oAAGIAAAAAAAAAAAAAAAAAAAAAWgAAbF0EAP+DOAD/XwoA/4E6Qf/jyt//+On///bm///25v//9ub///jp///kzd3/fjg5/1oAAP9YAAD/cyUp/+nS6f/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///69fs/5heYf9lERH/WQAA/2cUFv/cwNT/+Oj///bm///25v//9ub///jp///avND/dSkt/2UIDP+KITD/XAEC/1oAAGEAAAAAAAAAAAAAAAAAAAAAWgAAYVsBAP+8hgD/q2kH/1oBA/+LSVD/6dPp//fo///25v//9ub///jr/////v//4dHR/2wcHP9XAAD/eS80/+zY7//35///9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/P+//38/P+sf3//WAAA/2saHf/hx93/9+j///bm///25v//+On//+HH3P99Njv/XgMF/7tCYP+5QV//WQAA/FoAAFcAAAAAAAAAAAAAAAAAAAAAWgAATFgAAPmyeQD/+b4o/5wvPv9ZAQL/llhi/+7a8P/35///9ub///jq/////P//1r/A/2UTE/9WAAD/mV5o//Xl/v/25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/L///bx8v+cZmb/VQAA/4ZCSf/w3fX/9+f///bm///46P//59Dm/4dDS/9bAQL/rDhS//1wo/+qN1D/WAAA9loAAEMAAAAAAAAAAAAAAAAAAAAAWgAAMVcAAO2ZWAD//8wf//JxjP+RJTf/WgMD/6FpdP/y4Pb/9+f///bm///56///y6i4/28fI/96LzT/2rzQ//jo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+On//9/G2P97MTb/cSIm/8youv/46P//9ub///fo///t2O7/klJb/1oBAv+gMEb/+Gye//5wo/+TJzn/VwAA51oAACkAAAAAAAAAAAAAAAAAAAAAWwAAFlcAANJ+MgD/9csN//+Hh/7sY5T/hh4s/1wGB/+seYb/9OT6//fn///25v//9eX9/+LJ3v/mz+T/9+f///bm///25v//9ub///bm///25v//9+f///bn///25v//9ub///bm///25v//9ub///bm/v/lzeP/48rf//bm/f/25v//9+f///De9P+cYm3/WQID/5UoO//0aZr//3Gm//JomP95FR//WAAAyloAABEAAAAAAAAAAAAAAAAAAAAAWwAAA1kAAKRmEQD/3rQB//+eZf7/cKn/5V+L/3wXIv9fCwz/t4qY//bm/f/25///9ub///fo///36P//9ub///bm///25v//9ub///bm///36P//8d/2//Ph+P/35///9ub///bm///25v//9ub///bm///36P//9+j///bm///35///9OL5/6hzf/9bBQX/iiAw/+9llf//cab//3Km/9lXf/9jBgn/WQAAmlwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAGJZAAD9tH0A//+8Of7/cqL//3Gm/91Zg/9zERn/YxET/8KZqf/35///9ub///bl///25f//9uX///bl///25f//9uX///jo///iyN7/kE9X/5ldZ//q0+r/+Oj///bl///25f//9uX///bm///25v//9ub///fm///25f3/s4OR/14JCv9/Gib/6GGO//9xpv//cKT//3Gm/605U/9ZAAD7WgAAWgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACRYAADegTYA//TGEv//g4r//2+m//9xpv/TU3n/awwS/2kZHP/Morn/+d////fd///33f//993///fd///33f//+d///+C+2f+BOkH/WAAA/1kBAv+QTln/6cnn//nf///33f//993///fd///33f//993///je//+/j6P/YQ4Q/3YTHf/gXIb//3Gm//9wpP//caX/8WeX/3sXIv9YAADYWgAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAJZAACUXwcA/8mXAP//qlX//2+l//9wpP//caX/yUxv/2UIDP9wICf/16TI//rS///40P//+ND///jQ///60v//36/V/38zPv9cAwT/ojFH/5YpPP9ZAQL/i0JP/+e64v/60v//+ND///nQ///50P//+tL//8qUtP9nFRj/bg4U/9dVff//cqb//3Ck//9wpP//cqb/wUZn/10CA/9aAACLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAA2WAAA6YQ6AP/zwBr//4CP/v9vpv//cKT//nCk/75EZP9gBQf/eSg0/+Cl1v/8xf//+sP///zF///cn87/eio1/1wDBP+sOFL/+m6g//Rpmv+cLUL/WgIC/4g7S//mrN///MX///rD///8xf//1ZfD/24bIv9nCQ7/zU5z//9xpv//cKT//3Ck//9xpf/xZ5f/fxkl/1gAAOVaAAAxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAAADWgAAmVwDAP+2fgD//65L//9xo///cKT//3Cl//xvo/+zPFj/XAME/4Mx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ADtWAACYYgwM3HkwMPiUWVr/qXp7/7SKi/+ziov/qXl6/5NYWf94Ly/4YQwM2lYAAJVWAAA4WwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAAB9XAACSaBYW7ZlhY//Rtrn/8ejr//36/f///////////////////////fr9//Dn6v/PtLf/mF5g/2cUFetWAACOWAAAHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAA7XgYGyYpKSv/XwMP//Pj7///9///++////fr///36///9+v///fr///36///9+v///vv////9///79/v/1bzB/4hGSP9dBQXGWQAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWQAAQ1gAANxvIiL/5NPX///8///9+P///Pf///z3///89////Pf///z3///89////Pf///z3///89////Pf///34/////f//4MzR/2wdHv9ZAADZWAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAADFfCgnXomZv/4AvPP+vgof//ff///z1///89f///PX///z1///89f///PX///v1///89f///PX///z1///89f///PX///z2//+qe37/hCtB/6FJbv9eBQfTWAAALQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAARWQAAtZxjZv/7xfn/vWaZ/4A6Pf/y5vL/+/T///vz///78///+/P///vz///78///+/P///vz///78///+/P///vz///79P//8OPu/300OP/DbKP/+qb3/5hAYf9YAACwWQAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFYAAG56NDP868Pg//+x///XgMD/dykv/+nX5P/78///+vH///rx///68v///PT///31///99f///PT///ry///68f//+vH///vz///l0t7/diYs/9yGyP//rv//6ZTd/3cfLvpWAABoAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAbXgcH0cCYnv//wP///6z//8pzrf96MDT/7d3r//rw///57///+/H///Xo9//XvMn/vZWe/72Vn//Yvcr/9en3//vx///57///+vD//+rY5/94KzH/z3m1//+t////rP//vGWX/1wDBc1YAAAYAAAAAAAAAAAAAAAAAAAAAFUAAGF9ODb88s7r//+u///6pvf/kztZ/5lgZv/47P7/+e3///rv///iy9r/klRa/3MlKP+AOT7/gDk+/3MlKP+UV13/483c//rv///57f//9+r8/5NXXf+YQGH/+6j5//+s///wm+f/eiEx+1UAAFoAAAAAAAAAAAAAAABZAAAEWAAAqap7fP//yv//8Jno/6hPeP91Jiz/27/P//nt///57P//5c/h/4E7QP+MS1H/2b3O//Hh9f/x4fT/2LvL/4pHTv+DPUL/59Lk//ns///57f//1rnI/3MiKP+sVH//8pzr//+r//+mT3b/VwAAo1kAAAMAAAAAAAAAAFoAABpaAADYfzg6/5RCWv97IjP/fTM5/8+tvf/46v//9+n///ru//+te4b/hkFH/+vX6v/57P//9+n///fp///57P//6dTn/4M9Q/+xgIz/++7///fp///46v//yqe2/3swNv98JDT/lTta/30kN/9aAADTWgAAFgAAAAAAAAAAVgAAM2cVFe+kcXT/qHR//8CXp//o0uj/+On///fn///y4ff/2r3R/9W2yf/iyNz/+Oj///bn///25///9uf///bn///46P//4Mba/9W1yP/bvtL/8+L5//fn///46f//59Dm/76VpP+nc3//oGhy/2UQEuxXAAAuAAAAAAAAAABYAABHYw4O+Minrf/67f//+er///fn///25v//+On//72Sov9lEBL/p3F8//fn/v/25v//9ub///bm///25v//9ub///bm///25v3/omp1/2YRE//BmKj/+On///bm///36P//+er///nr//+7j57/YAkK9lgAAEEAAAAAAAAAAFkAAE5dBAD7cCEf/86svv/46f//9ub///bm///15P3/kVJa/1UAAP92KzD/69Xs//fn///25v//9ub///bm///25v//9+f//+rU6/94LTH/VQAA/5JTXP/15f3/9ub///bm///46P//xZ+v/20XG/9eAgP5WQAASAAAAAAAAAAAVAAASXUlAPmeWQH/dyks/9e5zP/46f//9ub///nv///Os7T/ZBAQ/3IlKf/p0+r/9+f///bm///25v//9ub///bm///25v//9un6/8yxsf9mExL/jUxV//Xk/P/25v//+On//8+tv/9zICX/pjNL/3QSGvdUAABDAAAAAAAAAABUAAA2cB8A8eOoHP+fNTn/fDI4/9/F2f/46P//+u///9vEyv9lERH/lVdg//Tj+//25v//9ub///bm///25v//9ub///bm///67///1Lq+/2cVFf+ygpD/+On///jp///Yus3/dygt/6o1Tv/jXon/bQ0T7lQAADEAAAAAAAAAAFYAAB1iDADc1ZwS//Z8gv+SJDj/hD9G/+bP5P/46f//69bt/8GYqP/jyuD/9+f///bm///25v//+Oj///fo///25v//9ub///fn///hx93/wZip/+3Z8P/46v//4Mba/30zOf+dLEH/+m2g/9FSd/9gBAbXVgAAGAAAAAAAAAAAWQAABlgAALCwcwP//5lw/+5jl/+IHi3/jk5W/+zX7P/46f//+Or///fo///25v//9ub///fo///fw9j/4sjd//jo///25v//9ub///fo///56v//+On//+fP5f+FQEf/kSQ2//Npmf//cqf/rDhS/1gAAKpZAAAEAAAAAAAAAAAAAAAAVQAAaoI4AP71qT///3Ol/+dgjf9/GSX/mFxn//HX8//44P//99////ff///54v//0KrB/3QmKv96LzX/2LbN//ni///33///99////jh///t0e3/j05X/4ceLP/uZZT//3Km//Nomf9+GSX9VQAAZAAAAAAAAAAAAAAAAAAAAABXAAAiYAoA2ciLEf//h4f//3Co/99bhf94Fh//pGN5//bJ+P/6zv//+s///86Yuv90ISj/pDFI/5wrQP94Jy//1qLI//vP///6zv//88b0/5pWaf9/GST/52CM//9xpv//cqf/xEhq/18DBdZYAAAeAAAAAAAAAAAAAAAAAAAAAAAAAABWAACBgTcA//GgRP//c6L//3Gm/9ZUe/9zFBz/smiM//q5/P/LhbX/cxsk/6w3Uf/6bqH/92yd/6MwR/92ISz/1I/B//m3+v+nXHv/eBUf/95ahP//cab//3Gl/+9mlf9+GST/VgAAewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHJaAgD/qGQJ//yRcP//b6b//3Gm/8tNcP9zFR//m0Zo/3MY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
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
// Modified by final-cymbal on 2026-12-27. This fork adds Academy notes, review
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
          consecutive = 0;
          if (!card || isLocked(card.isLocked) || (card.typeId != null && Number(card.typeId) !== 5)) continue;
          if (card.id != null && String(card.id) !== String(id)) continue;
          if (card.del || card.seedDel || typeof card.char !== 'string' || !/^\p{Unified_Ideograph}$/u.test(card.char.trim())) continue;
          const ch = card.char.trim();
          let fields = card.notes ?? card.note ?? '';
          if (typeof fields === 'string' && fields.trim().startsWith('{')) {
            try { fields = JSON.parse(fields); } catch { fields = ''; }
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
      const entries = result.partial ? readAcademy().entries : {};
      let count = 0;
      for (const card of result.cards) {
        const info = academyInfo(card);
        if (info) { entries[info.character] = info; count++; }
      }
      const noteIds = {...(result.partial ? readAcademy().noteIds : {}), ...result.noteIds};
      if (!count && !Object.keys(noteIds).length) { status = 'No usable Academy stories found. KanjiAPI is still available.'; return; }
      const updated = result.partial ? 0 : Date.now();
      const refs = {...(result.partial ? readAcademy().refs : {})};
      for (const [ch,ref] of Object.entries(result.refs)) {
        refs[ch] = {...ref,note:plain(ref.note,8000),story:plain(ref.story,8000)};
      }
      if (!writeAcademy({updated,entries,noteIds,refs})) { status = 'Could not save the Academy index.'; return; }
      status = 'Kanji Academy · ' + Object.keys(entries).length + ' stories saved' + (result.partial ? ' (partial, refresh to retry).' : '.');
      if (updated) nextCheck = updated + DAY;
    })().catch(() => { status = 'Could not update Kanji Academy. KanjiAPI is still available.'; })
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
      for (const [ch,id] of ids) {
        if (!Number.isSafeInteger(id) || id === 0 || !dictForm.includes(ch)) continue;
        jobs.push(async () => {
          const c = await api.CardMgr_getCourseCard({id,x:true});
          if (!available(c) || (c.id != null && String(c.id) !== String(id)) ||
              (c.typeId != null && Number(c.typeId) !== 5) || c.char?.trim() !== ch) return;
          academy.push(ch);
          let parts = c.notes ?? c.note;
          const note = personal(parts);
          if (typeof parts === 'string' && parts.trim().startsWith('{')) {
            try { parts = JSON.parse(parts); } catch { parts = null; }
          }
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
      if (!channel.dataset.stop) reply({rows,kanjiNotes,customStories,academy,more:hits.length >= 50,hidden:rows.length < hits.length});
    } catch { reply({error:true}); }
  }
  async function localLookup({dictForm,secondary,academyOnly = false}) {
    if (!IS_STUDY || !dictForm || dictForm.length > 128 || secondary.length > 128) return {};
    if (!syncing && !nextCheck) syncAcademy();
    if (syncing) await (readAcademy().refs ? Promise.race([syncing,new Promise(r => setTimeout(r,1500))]) : syncing);
    const map = readAcademy().noteIds || {};
    const ids = extractUniqueKanji(dictForm).filter(ch => map[ch]).map(ch => [ch,Number(map[ch])]);
    return new Promise(resolve => {
      const channel = document.createElement('script');
      const timer = setTimeout(() => { channel.dataset.stop = 'yes'; resolve({}); },6000);
      channel.dataset.lookup = JSON.stringify({dictForm,secondary,ids,academyOnly});
      channel.addEventListener('mpkt-result', e => {
        clearTimeout(timer);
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
    try {
      const url = await studyModule();
      const app = document.getElementById('app')?.__vue_app__;
      const japanese = () => document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      if (!url || !app || !japanese()) throw new Error();
      const {default: api} = await import(url);
      if (typeof api.CardMgr_updateNote !== 'function') throw new Error();
      const read = async () => {
        if (!japanese() || document.getElementById('app')?.__vue_app__ !== app) throw new Error();
        const c = await api.CardMgr_getCourseCard({id,x:true});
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
          await api.CardMgr_updateNote({id,note});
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
        renderRows(panel,await fetchKanjiRows(chars));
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
  function requestKanji(character) {
    loadPersistentCache();
    if (memoryCache.has(character)) {
      return Promise.resolve(memoryCache.get(character) ?? null);
    }
    const pending = pendingRequests.get(character);
    if (pending) {
      return pending;
    }
    const request = new Promise((resolve) => {
      _GM_xmlhttpRequest({
        method: "GET",
        url: `https://kanjiapi.dev/v1/kanji/${encodeURIComponent(character)}`,
        headers: { Accept: "application/json" },
        anonymous: true,
        timeout: 8000,
        ontimeout: () => resolve(null),
        onabort: () => resolve(null),
        onload: (response) => {
          try {
            if (response.status < 200 || response.status >= 300 || !response.responseText) {
              resolve(null);
              return;
            }
            const parsed = JSON.parse(response.responseText);
            if (parsed.kanji !== character) { resolve(null); return; }
            const info = normalizeApiResponse(character, parsed);
            memoryCache.set(character, info);
            savePersistentCache();
            resolve(info);
          } catch (error) {
            resolve(null);
          }
        },
        onerror: (error) => {
          resolve(null);
        }
      });
    });
    pendingRequests.set(character, request);
    request.then(() => pendingRequests.delete(character), () => pendingRequests.delete(character));
    return request;
  }
  async function fetchKanjiRows(characters) {
    // A cached public result never takes precedence over an Academy story.
    if (syncing) await Promise.race([syncing, new Promise(r => setTimeout(r, 1600))]);
    const entries = readAcademy().entries;
    const rows = await Promise.all(characters.map(async character => {
      const match = entries[character];
      if (match?.character === character && match.story) return { ...match, academy:true };
      try {
        const info = await requestKanji(character);
        if (info) return info;
      } catch { /* Keep the remaining characters usable. */ }
      return {character, unavailable:true};
    }));
    return rows;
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
  function renderRows(panel, rows) {
    panel.replaceChildren();
    panel.hidden = false;
    const list = createElement("div", "MPKT__list");
    panel.append(list);
    for (const row of rows) {
      const rowElement = createElement("section", "MPKT__row");
      const character = createElement("a", "MPKT__character", row.character);
      const content = createElement("div", "MPKT__content");
      const source = createElement("div", "MPKT__source" + (row.academy ? " -academy" : ""),
        row.academy ? "Kanji Academy" : "KanjiAPI");
      const heading = row.academy ? row.keyword || row.meaning : row.meanings?.slice(0, 5).join(", ");
      const meanings = createElement("p", "UiCheckbox__labelText MPKT__meanings",
        heading || (row.unavailable ? "No result. Open the character on Jisho or try again." : row.academy ? "" : "No meanings found"));
      const readings = createElement("div", "MPKT__readings");
      const chips = createElement("div", "MPKT__chips");
      character.href = createJishoKanjiUrl(row.character);
      character.target = "_blank";
      character.rel = "noopener noreferrer";
      character.title = `Open ${row.character} on Jisho`;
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
    for (const row of list.querySelectorAll('.MPKT__row')) {
      const ch = row.querySelector('.MPKT__character')?.textContent;
      const note = result?.kanjiNotes?.[ch];
      const story = result?.customStories?.[ch];
      const content = row.querySelector('.MPKT__content');
      if (story) content.append(noteBlock('My mnemonic · ' + ch,story));
      if (note) content.append(noteBlock('My Academy note · ' + ch,note));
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
    const rows = await fetchKanjiRows(characters);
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
    await syncAcademy();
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
      try {
        const result = await Promise.race([
          api.Syncer_pushSync(),
          new Promise(resolve=>{timer=setTimeout(()=>resolve(false),3000);})
        ]);
        syncPending = result===false || result?.isSuccess===false;
      } catch { /* A local read still tells us if Migaku saved the change. */ }
      finally { clearTimeout(timer); }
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
      ['なくても','Negative|て-form|ても'],['ないで','Negative|ないで'],['なければ','Negative|Conditional ば'],
      ['なかったら','Negative|Conditional たら']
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
      ['みる','てみる'],['みた','てみる|Past'],['みて','てみる|て-form']
    ];
    for (const [prefix,label] of [['い','ている'],['','ている (short)'],['き','てくる'],['いき','ていく'],['しまい','てしまう'],['おき','ておく'],['み','てみる']]) {
      for (const [end,tags] of polite) auxiliaries.push([prefix+end,label+'|'+tags]);
    }
    for (const [end,tags] of negative) {
      auxiliaries.push(['い'+end,'ている|'+tags],[end,'ている (short)|'+tags],['こ'+end,'てくる|'+tags]);
    }
    for (const [end,tags] of desire) auxiliaries.push(['み'+end,'てみる|'+tags]);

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
      // stem, negative stem, te-form, volitional, conditional, causative, (ra)reru
      if (lemma==='する' || /^[\p{Unified_Ideograph}々]{2,}する$/u.test(lemma)) {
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
      return [i,a,te,o+'う',e+'ば',a+'せ',a+'れ'].map(s=>root+s);
    }

    return function match(lemma, pos, surface) {
      const parts=base(lemma,pos);
      if (!parts) return;
      if (surface===lemma) return ['Plain'];
      const [stem,neg,te,volitional,conditional,cause,voice]=parts;
      // Check the entire candidate. No longest-prefix fallback on an unfamiliar ending.
      function inflect(stem,neg,te) {
        const past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た');
        if (surface===te) return 'て-form';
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
        if (surface===past+'ら') return 'たら-form';
        if (surface===past+'り') return 'たり-form';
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
      if (surface===volitional) return ['Volitional'];
      if (surface===conditional) return ['Conditional ば'];
      if (surface===stem+'ながら') return ['ながら'];
      const plain=inflect(stem,neg,te);
      if (plain) return plain.split('|');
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
  function visibleVerbLines(root) {
    const lines=[];
    let line;
    function walk(node,owner) {
      if (lines.length>24) return;
      if (node.nodeType===3) {
        const value=node.nodeValue;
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
      if (node.matches('br,button,[hidden],[aria-hidden=true],input,textarea,select')) { line=null; return; }
      const style=getComputedStyle(node);
      if (style.display==='none' || style.visibility!=='visible' || style.opacity==='0') { line=null; return; }
      const token=node.hasAttribute('data-mgk-term') ? node : owner;
      const block=!token && /^(block|flex|grid|list-item|table-cell)$/.test(style.display);
      if (block) line=null;
      for (const child of node.childNodes) walk(child,token);
      if (block) line=null;
    }
    walk(root);
    return lines.slice(0,24).filter(l=>l.text.length<=500 && /[ぁ-ゖ]/.test(l.text)).map(line=>{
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

  // The generated table is a single string, indexed by initial kanji. Only
  // unpack the rows needed by this card. No network requests or startup work.
  let verbTable;
  async function verbLexicon() {
    if (verbTable) return verbTable;
    try {
      const bytes=Uint8Array.from(atob(`
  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
  `),c=>c.charCodeAt(0));
      const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      verbTable='\n'+await new Response(stream).text();
      return verbTable;
    } catch { return ''; } // Older browsers can still use rendered entries.
  }

  function verbMatches(lines,table='') {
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
    const final=/^(?:(?:ん|の)(?:だ|です|だろう?|でしょう?|だった|じゃない)(?:よね|よ|ね|か|けど|な)?|のに|ので|けど|けれども?|から|ばかり(?:で|だ|です)?|よね|かな|よ|ね|か|な|ぞ|さ|の|と)$/u;
    function candidate(text,start,lemma,pos,stem) {
      const offset=start+stem.length;
      const tail=text.slice(offset).match(/^[ぁ-ゖー]+/u)?.[0];
      if (!tail || tail.length>40) return;
      const next=text.slice(offset+tail.length);
      if (next && !/^[\s、。！？!?…ァ-ヺ.,「」『』（）()〜～\p{Unified_Ideograph}]/u.test(next)) return;
      const full=stem+tail;
      for (let n=full.length; n>stem.length; n--) {
        const ending=full.slice(n);
        const adverb=/^\p{Unified_Ideograph}/u.test(next) && /^(?:よく|もう|また|すぐ|まだ|あまり|どう)$/.test(ending);
        if (ending && !adverb && !final.test(ending)) continue;
        const surface=full.slice(0,n);
        const tags=match(lemma,pos,surface);
        if (!tags) continue;
        if (tags.at(-1)==='て-form' && ending && !adverb && !/^(?:よ|ね|よね|さ)$/.test(ending)) continue;
        if (tags[0]==='Plain' && text.trim()===surface) continue;
        return {lemma,surface,tags};
      }
    }

    for (const {text,tokens} of lines) {
      const anchors=new Map(tokens.map(t=>[t.start,t]));
      for (let start=0; start<text.length; start++) {
        const ch=text[start], token=anchors.get(start), options=new Map();
        const add=({lemma,pos,stem})=>{
          if (!text.startsWith(stem,start)) return;
          const item=candidate(text,start,lemma,pos,stem);
          if (item) options.set(lemma,item);
        };
        // Inside an apparent compound, require an explicit word boundary
        // rather than reporting its final verb as an independent word.
        const left=text[start-1] || '';
        const boundary=!left || !/[ぁ-ゖ]/u.test(left) || /[をはがにもへとのでてくどず]/u.test(left) ||
          /(?:どう|こう|もう|そう|あまり|やはり|やっぱり|から|なら|まで|まだ|また|より|かなり|しっかり|ゆっくり|っきり)$/.test(text.slice(0,start));
        if ((boundary || token) && /\p{Unified_Ideograph}/u.test(ch)) {
          for (const entry of entries(ch)) add(entry);
        } else if (ch==='す' && text[start-1]==='を' && text.startsWith('する',start)) {
          add({lemma:'する',pos:'vs',stem:''});
        }
        // Rendered entries can resolve homographs or supply a kana-only verb.
        // Consider them alongside local candidates even on partially tagged lines.
        const lemma=token?.lemma, pos=token?.pos;
        let anchored;
        if (typeof lemma==='string' && typeof pos==='string' && lemma.length>=2) {
          const stem=lemma.endsWith('する') ? lemma.slice(0,-2) : lemma==='くる' ? '' : lemma.slice(0,-1);
          if (text.startsWith(stem,start)) {
            anchored=candidate(text,start,lemma,pos,stem);
            if (anchored) options.set(lemma,anchored);
          }
        }
        if (!options.size) continue;
        if (token && /^(?:noun|名詞|adjective|形容詞|助詞|助動詞)/i.test(pos) &&
            ![...options.values()].some(v=>(v.lemma.endsWith('する') || v.tags.includes('も + する')) &&
              start+v.surface.length>token.end)) continue;
        const item=anchored || (options.size===1 ? options.values().next().value : null);
        if (!item) continue;
        // Do not salvage the last kanji of an unknown or ambiguous compound.
        // A noun can directly precede a verb in casual speech (particle dropped).
        const before=text.slice(0,start), after=text.slice(start+item.surface.length);
        if (!anchored && /\p{Unified_Ideograph}/u.test(left) &&
            !(item.tags[0]==='Plain' && /^と(?:$|[\s、。])/u.test(after) &&
              /\p{Unified_Ideograph}{2,}$/u.test(before))) continue;
        // These can be independent adverbs or fixed expressions.
        if (!anchored && /^(?:初めて|極めて|改めて|果たして|決して|敢えて|従って|至って|去る|思い切って|次いで|戦いで|於ける)$/.test(item.surface)) continue;
        if (!anchored && /^(?:振る舞|至る所|反し|反す)/.test(item.surface+after)) continue;
        if (!anchored && /なで$/.test(before) && /^(?:下ろ|上げ)/.test(item.surface)) continue;
        start+=item.surface.length-1;
        const key=item.lemma+'|'+item.surface;
        if (seen.has(key)) continue;
        seen.add(key);
        results.push({...item,before,after});
        if (results.length===12) return results;
      }
    }
    return results;
  }

  function renderVerbs(body, status, results) {
    status.textContent=results.length ? 'Uncertain matches are skipped.' :
      'No clear verb forms on this side. Uncertain matches are skipped.';
    for (const {lemma,surface,tags,before,after} of results) {
      const row=createElement('section','verb');
      const forms=createElement('div','forms');
      forms.append(createElement('b','',lemma));
      // A た-form before a noun can describe a state, e.g. 困った子供.
      const modifies=tags.at(-1)==='Past' && /^[\p{Unified_Ideograph}ァ-ヺ]/u.test(after);
      const labels=tags.map(tag=>tag==='Plain' ? 'Dictionary form' : tag==='Past' && modifies ? 'た-form' : tag);
      if (labels[0]==='て-form' && labels.at(-1)==='て-form') labels.shift();
      for (const label of labels) forms.append(createElement('span','',label));
      const sentence=createElement('div','example');
      sentence.lang='ja';
      const left=before.split(/[。！？\n]/u).at(-1).trimStart();
      const right=after.match(/^[^。！？\n]*[。！？]?/u)[0].trimEnd();
      sentence.append(left.length>17 ? '…'+left.slice(-15) : left,createElement('u','',surface),
        right.length>17 ? right.slice(0,15)+'…' : right);
      row.append(forms,sentence);
      if (tags.includes('られる') || tags.includes('れる')) {
        row.append(createElement('small','',tags.includes('Causative')
          ? 'Causative + られる often means “be made to …” (causative-passive). Check the context.'
          : tags.includes('られる')
          ? 'られる can express ability, passive voice, respect or a spontaneous response. Context decides.'
          : 'れる can mark passive voice, respect or a spontaneous response. Context decides.'));
      }
      if (tags.includes('ている (short)')) {
        const full=surface.replace(/([てで])(?=る$|た$|て$|ま[すしせ]|な[いかくけ])/u,'$1い');
        if (full!==surface) row.append(createElement('small','','Full form · '+full));
      }
      if (tags.some(t=>t.startsWith('ている'))) {
        row.append(createElement('small','','ている can describe an ongoing action, a resulting state or a habit.'));
      }
      if (tags.includes('てみる')) row.append(createElement('small','','てみる means trying an action to see what happens.'));
      if (tags.includes('ておく')) row.append(createElement('small','','ておく can mean doing something in advance or leaving it that way.'));
      if (tags.includes('も + する')) row.append(createElement('small','','Stem + もしない · “doesn’t even …”'));
      if (tags.includes('ても')) row.append(createElement('small','','なくても means “even if … doesn’t” or “without …”.'));
      if (tags.includes('てくる')) row.append(createElement('small','','てくる can indicate movement toward the speaker or a change up to a point in time.'));
      if (tags.includes('てしまう (short)')) {
        const ending=surface.match(/(?:じゃ|じま|ちゃ|ちま)(?:う|った|って)$/u);
        if (ending) {
          const full=surface.slice(0,ending.index)+(/^[じ]/.test(ending[0])?'で':'て')+'しま'+ending[0].slice(2);
          row.append(createElement('small','','Full form · '+full));
        }
      }
      if (tags.some(t=>t.startsWith('てしまう'))) row.append(createElement('small','','てしまう can express completion or regret.'));
      body.append(row);
    }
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
    button(actions,'Verbs',()=>open('verbs')).className='verbs';
    const total=createElement('span','count'), academy=createElement('span','in-academy');
    const tracked=createElement('span','count');
    kanjiButton.append(createElement('span','','漢 Kanji'),' ',total,' ',academy);
    trackButton.append(createElement('span','','Track'),' ',tracked);

    let chars=[], index, countRequest, countTimer, cardObserver;
    let parsedSide, dirty=false;
    // Keep only this side's dictionary entries. Never reuse flags or save inputs.
    async function readWords(input,signal) {
      const node=current;
      if (node && node===detailFields()) {
        const result=await wordRequest(collectionWords,{...input,detail:true,path:location.pathname},signal);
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
      const result=await wordRequest(studyWords,{...input,parsedSide},signal);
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
          if (!el.closest('rt,rp,button,script,style,[hidden],[aria-hidden=true]') &&
              el.getClientRects().length && getComputedStyle(el).visibility==='visible') {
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
        else if (attempt<2) countTimer=setTimeout(()=>check(attempt+1),650*(attempt+1));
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
          attributes:true,attributeFilter:['class','hidden','aria-hidden','data-mgk-tracking',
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
      const changes=records.filter(r=>current.contains(r.target) &&
        (r.attributeName!=='class' || r.target===current));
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
    async function open(tool) {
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
        const table=await verbLexicon();
        if (!valid()) return;
        const lines=visibleVerbLines(current);
        const matches=verbMatches(lines,table);
        if (matches.length) return renderVerbs(body,status,matches);
        const plain=lines.filter(line=>!line.tokens.length);
        if (plain.length) {
          const controller=new AbortController();
          dialog.addEventListener('close',()=>controller.abort(),{once:true});
          const result=await wordRequest(parseVerbLines,{texts:plain.map(l=>l.text)},controller.signal);
          if (!valid()) return;
          plain.forEach((line,i)=>{ line.tokens=result.lines?.[i] || []; });
        }
        if (valid()) renderVerbs(body,status,verbMatches(lines,table));
        return;
      }
      const result = await readWords({track});
      if (!valid()) return;
      if (result.error) {dirty=true;status.textContent=result.error;return;}
      if (track) {
        return showTracking(result.words,valid,change=>
          readWords({track:true,change,stamp:result.stamp}),n=>{
            setTracked(n);
            notifyStats(result);
          },!!result.sentence);
      }
      const options=result.words.filter(w=>extractUniqueKanji(w.dictForm).length);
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
        const rows = await fetchKanjiRows(extractUniqueKanji(dictForm));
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
      const show = el=>el.getClientRects().length && getComputedStyle(el).visibility==='visible' &&
        !el.closest('rt,rp,button,script,style,[hidden],[aria-hidden=true]');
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
