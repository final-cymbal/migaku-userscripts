// ==UserScript==
// @name         MigakuPopupExtended
// @namespace    http://tampermonkey.net/
// @version      0.9.0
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
  // Start from a Migaku dictionary entry. Never infer a lemma from an ending.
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
      ['ないで','Negative|ないで'],['なければ','Negative|Conditional ば'],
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
      ['る','ている (short)'],['た','ている (short)|Past'],['ください','Request'],
      ['しまう','てしまう'],['しまった','てしまう|Past'],['しまって','てしまう|て-form'],
      ['おく','ておく'],['おいた','ておく|Past'],['おいて','ておく|て-form'],
      ['みる','てみる'],['みた','てみる|Past'],['みて','てみる|て-form']
    ];
    for (const [prefix,label] of [['い','ている'],['しまい','てしまう'],['おき','ておく'],['み','てみる']]) {
      for (const [end,tags] of polite) auxiliaries.push([prefix+end,label+'|'+tags]);
    }
    for (const [end,tags] of negative) auxiliaries.push(['い'+end,'ている|'+tags]);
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
          (/^v[15]|[一五]段/.test(tag) && /(?:する|来る|^くる)$/.test(lemma))) return;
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
      if (!parts || surface===lemma) return;
      const [stem,neg,te,volitional,conditional,cause,voice]=parts;
      // Check the entire candidate. No longest-prefix fallback on an unfamiliar ending.
      function inflect(stem,neg,te) {
        const past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た');
        if (surface===te) return 'て-form';
        if (surface===past) return 'Past';
        if (surface===past+'ら') return 'たら-form';
        if (surface===past+'り') return 'たり-form';
        for (const [start,table] of [[stem,polite],[neg,negative],[stem,desire],[te,auxiliaries]]) {
          if (!surface.startsWith(start)) continue;
          const found=table.find(([end])=>surface===start+end);
          if (found) return (table===auxiliaries ? 'て-form|' : '')+found[1];
        }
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
      const block=/^(block|flex|grid|list-item|table-cell)$/.test(style.display);
      if (block) line=null;
      const token=node.hasAttribute('data-mgk-term') ? node : owner;
      for (const child of node.childNodes) walk(child,token);
      if (block) line=null;
    }
    walk(root);
    return lines.slice(0,24).filter(l=>l.text.length<=500 && /[ぁ-ゖ]/.test(l.text));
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

  function verbMatches(lines) {
    const match=verbForms(), results=[], seen=new Set();
    for (const {text,tokens} of lines) {
      let used=0;
      for (const {start,end,lemma,pos} of tokens) {
        if (start<used || typeof lemma!=='string' || typeof pos!=='string' || !lemma) continue;
        // Endings may be separate tokens. Absorb the whole kana run, even
        // beyond the last tagged word, so an unknown tail blocks partial hits.
        const tail=text.slice(end).match(/^[ぁ-ゖー]*/u)[0];
        const stop=end+tail.length;
        const next=text.slice(stop);
        if (next && !/^[\s、。！？!?…ァ-ヺ.,「」『』（）()〜～\p{Unified_Ideograph}]/u.test(next)) continue;
        const full=text.slice(start,stop);
        if (full.length>50) continue;
        let surface=full, tags=match(lemma,pos,full);
        // Only peel a closed set of sentence endings outside the anchor.
        // In particular, never strip a free-form suffix after a て-form.
        if (!tags && !/^\p{Unified_Ideograph}/u.test(next)) {
          const final=tail.match(/(?:(?:んだ|んです|のだ|のです)(?:よね|よ|ね|か|けど)?|のに|ので|けど|けれど|から|よね|かな|よ|ね|か|な|ぞ)$/u);
          if (final) {
            surface=full.slice(0,-final[0].length);
            tags=match(lemma,pos,surface);
            if (tags?.at(-1)==='て-form' && !/^(?:よ|ね|よね)$/.test(final[0])) continue;
          }
        }
        if (!tags) continue;
        used=start+surface.length;
        const key=JSON.stringify([lemma,surface]);
        if (seen.has(key)) continue;
        seen.add(key);
        results.push({lemma,surface,tags,before:text.slice(0,start),after:text.slice(used)});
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
      for (const tag of tags) forms.append(createElement('span','',tag));
      const sentence=createElement('div','example');
      sentence.lang='ja';
      sentence.append(before,createElement('u','',surface),after);
      row.append(forms,sentence);
      if (tags.includes('られる') || tags.includes('れる')) {
        row.append(createElement('small','',tags.includes('Causative')
          ? 'Causative + られる often means “be made to …” (causative-passive). Check the context.'
          : tags.includes('られる')
          ? 'られる can express ability, passive voice, respect or a spontaneous response. Context decides.'
          : 'れる can mark passive voice, respect or a spontaneous response. Context decides.'));
      }
      if (tags.some(t=>t.startsWith('ている'))) {
        row.append(createElement('small','','ている can describe an ongoing action, a resulting state or a habit.'));
      }
      if (tags.includes('てみる')) row.append(createElement('small','','てみる means trying an action to see what happens.'));
      if (tags.includes('ておく')) row.append(createElement('small','','ておく can mean doing something in advance or leaving it that way.'));
      if (tags.includes('てしまう')) row.append(createElement('small','','てしまう can express completion or regret.'));
      body.append(row);
    }
  }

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
        const lines=visibleVerbLines(current);
        const plain=lines.filter(line=>!line.tokens.length);
        if (plain.length) {
          const controller=new AbortController();
          dialog.addEventListener('close',()=>controller.abort(),{once:true});
          const result=await wordRequest(parseVerbLines,{texts:plain.map(l=>l.text)},controller.signal);
          if (!valid()) return;
          plain.forEach((line,i)=>{ line.tokens=result.lines?.[i] || []; });
        }
        if (valid()) renderVerbs(body,status,verbMatches(lines));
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
