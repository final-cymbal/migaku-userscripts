// ==UserScript==
// @name         Migaku Card Badge
// @namespace    local.migaku.card-badge
// @version      1.10.2
// @description  See review history, find leeches and prioritize tracked words for mining in Collection.
// @icon         data:image/x-icon;base64,AAABAAMAMDAAAAEAIACoJQAANgAAACAgAAABACAAqBAAAN4lAAAQEAAAAQAgAGgEAACGNgAAKAAAADAAAABgAAAAAQAgAAAAAAAAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAVoAABNaAAA2WgAAXloAAIBZAACXWQAAo1kAAKNZAACWWgAAfloAAFxaAAA0WgAAEloAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABBaAABHWQAAkFgAAMhXAADqWQAA+VwEBP5gCgr/Yw4O/2MODv9gCgr/XAMD/lkAAPlXAADpWAAAx1kAAItaAABDWgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAATWgAAY1gAAMJYAAD1YAkJ/3ctLf+WXV3/tIqL/8mrrP/Wv8D/28fI/9vHyP/Wv8D/yKqr/7OJiv+VW1z/dior/18ICf9YAAD0WQAAvloAAF1aAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAABVoAAExZAADBWQEB+mwcHP+cZmf+0LW4//Dm6f/9+/3////////////////////////////////////////////9+vz/7+Xo/86ytP+aYmP/axoa/1gAAPlZAAC8WgAAR1oAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAVWgAAi1gAAPBnFBT/o3Bx/uPS1f78+vz+//7///78///++////fv///37///9+////fv///37///9+////fv///37///++////vz////+///8+fz/4M7S/59qbP9lEhL/WAAA7loAAIVaAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACZaAAC1XAMD/YRBQf/VvcD+/Pn8///8///9+v///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f////z///v3+//St7z/gTw9/1sCAvxaAACuWgAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAALVkAAMdXAAD/fDU1/+vf4v///P///fj///z4///8+P///Pj///z4///8+P///Pj///34///9+P///Pj///z4///8+P///Pj///z4///9+P///Pj///z4///8+P///Pj///34/////P//59bc/3csLf9XAAD/WQAAv1oAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAkWQAAxWALC/9rGxv/Yw8P/8morf/++f///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///++f//wp6j/2ELDP9uFB//YAcL/1kAAL5aAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABNZAACwXQcG/66Agv/Unr3/Zw0W/4E8Pv/y5u///Pb///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///89f//+/X///v1///79f//+/X///z2///u4On/ejIz/2wTHf/ag8X/qlJ7/1wDBP9ZAACnWgAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwAAAloAAIJZAAD9nGhn//nY9f/+r/7/m0Nl/18JCf/Tt7///ff///v0///79P//+/P///v0///79P//+/P///vz///78///+/T///v0///79P//+/T///v0///79P//+/P///v0///78///+/T///33///LrLP/XAUF/6RNc///rP//9qLy/5c/X/9ZAAD7WgAAeFkAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAQlgAAOt/Ozr/7dfk//+4////rP//w22i/1oAAf+4jpX//fb///ry///68v//+vL///ry///78v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///32//+vgYf/XAED/8x2sP//rf///6z//+qV3/96IjL/WAAA5loAADoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAANWQAAtGMQEP/PtLb//87///+p////rf//0Hq2/1wBA/+ufob//PX///rx///68f//+vH///rx///68f//+vH///rx///78v//+/P///vz///78v//+vH///rx///68f//+vH///rx///68f//+vH///zz//+lcXj/XgMG/9iCwv//rP///6r///+s///KdK3/YQgM/1kAAKxaAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABTWAAA9ppkY//85Pr//6////+q////rf//w22i/1sAAf+3jJb//PP///nv///57///+e////nv///57///+/L///ju/P/s3Or/4szZ/+LM2f/t3Ov/+e78//vy///57///+e////nv///57///+e////zz//+vgIj/WwEC/8t1r///rf///6r///+q///6pvf/kztZ/1gAAPNaAABLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAlZAACxZhQU/9vFx///y////6n///+q///+qf3/mkNk/18KCf/StMH/+/H///nu///57v//+e7///rv///36/r/0rPA/5hdZP90Jyr/ZxMV/2cTFf91KCv/mmBn/9S3xP/47Pv/+u////nu///57v//+e7///vx///KqLT/XAUF/6NLcP//q////6r///+q////rP//1X++/2MKD/9ZAACoWgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAADZXAADskFVU//vp+f//sv///6r///+t///XgsL/Zg0U/4E7P//v3/D/+e3///js///47P//+e7///Dg8P+mcXr/Yw4P/14ICf96MDT/kFBX/49QVv95LjL/XgcI/2QQEf+pdn//8eHx//nu///47P//+O3///nu///r2er/eTA0/2sSG//eicz//63///+q////qv//+aT2/4oyS/9XAADnWgAALgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHlcBAT/xKWk///e////rP///6z//+CKzv98JDb/YAwN/8ahrv/67v//+Ov///jr///47P//8uL0/5xja/9aAwT/fzc8/8qmtf/u3fD/9+n9//bp/f/u3O7/yKOx/3wzOP9aAwP/oGhw//Tk9//47P//+Ov///jr///57f//vpWh/10ICP+CKj//5I7V//+s////rP///67//75om/9bAQL/WgAAbwAAAAAAAAAAAAAAAAAAAAAAAAAAWgAACFkAALVoFhb/1r6///Cz5//gidD/s1uJ/28WIf9eCQn/rXuH//Xn+v/46v//9+r///fq///46///tomV/1sFBf+JRk3/59Hj//rt///46///9+r///fq///46///+u3//+TN3/+FQEb/XQYH/7uQnf/46///9+r///fp///46v//9OT4/6Vvef9cBgb/cxon/7dgkP/ijNL/8Jvo/9J7uf9lCxH/WQAArFoAAAQAAAAAAAAAAAAAAAAAAAAAWgAAHloAAN1bAwP/axob/3AYIf9kCQ//WgEB/3EjJv+6j53/9OT4//fp///36P//9+j///jp///w3fP/fjg9/28hJP/exNb/+ev///fo///36P//9+j///fo///36P//9+j///ns///avtD/bBse/4I9Q//x4Pb/9+n///fo///36P//+On///Lh9v+1hpT/bh8i/1oBAf9lChD/cBUi/2oQGv9bAgP/WgAA1loAABgAAAAAAAAAAAAAAAAAAAAAWgAAOlkAAPJ5MDD/i0tN/oQ/Rf+TVV7/toiW/+PK3//36P7/9+f///bn///25///9+j///Tk+//04/r/yaO0/8+svv/36P//9uf///bn///25///9uf///bn///25///9uf///bn///25/7/zKi5/8qmt//04/r/9OT7//fo///25///9uf///fn///36P7/4Mbb/7SFk/+SUlv/hT9G/4pIT/91KS3/WQAA7VoAADIAAAAAAAAAAAAAAAAAAAAAWgAAVFgAAPyugYH/+/b+/vLg+P715f3/+On///fo///25v//9ub///bm///36P//3cLW/5FRWv+eZG7/69bq//nq///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+er//+nS5v+aXmj/lFVe/+HH3P/36P//9ub///bm///25v//9+j///jp///15f3/8uD4//Tj/P+fZXD/WAAA+VoAAEoAAAAAAAAAAAAAAAAAAAAAWgAAZVkAAP9zJyb/2L7H//jp///25v//9ub///bm///25v//9ub///bn///z4vr/klRd/1YAAP9ZAQH/rHmG//fo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//9+f//6ZwfP9YAAD/VgAA/5ldZ//05Pz/9ub///bm///25v//9ub///bm///25v//+On//8ehsv9pFhj/WQAA/VoAAFwAAAAAAAAAAAAAAAAAAAAAWgAAbVoAAP9YAAD/eC4z/9zA1P/46f//9ub///bm///25v//9ub///fo///hyN3/axwf/1kAAP9YAAD/gDk//+/c9P/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///7Njv/3kwNf9XAAD/WQAA/3AiJv/lzuT/9+j///bm///25v//9ub///bm///46f//0a/B/24fIv9ZAAD/WgAA/1oAAGIAAAAAAAAAAAAAAAAAAAAAWgAAbF0EAP+DOAD/XwoA/4E6Qf/jyt//+On///bm///25v//9ub///jp///kzd3/fjg5/1oAAP9YAAD/cyUp/+nS6f/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///69fs/5heYf9lERH/WQAA/2cUFv/cwNT/+Oj///bm///25v//9ub///jp///avND/dSkt/2UIDP+KITD/XAEC/1oAAGEAAAAAAAAAAAAAAAAAAAAAWgAAYVsBAP+8hgD/q2kH/1oBA/+LSVD/6dPp//fo///25v//9ub///jr/////v//4dHR/2wcHP9XAAD/eS80/+zY7//35///9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/P+//38/P+sf3//WAAA/2saHf/hx93/9+j///bm///25v//+On//+HH3P99Njv/XgMF/7tCYP+5QV//WQAA/FoAAFcAAAAAAAAAAAAAAAAAAAAAWgAATFgAAPmyeQD/+b4o/5wvPv9ZAQL/llhi/+7a8P/35///9ub///jq/////P//1r/A/2UTE/9WAAD/mV5o//Xl/v/25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/L///bx8v+cZmb/VQAA/4ZCSf/w3fX/9+f///bm///46P//59Dm/4dDS/9bAQL/rDhS//1wo/+qN1D/WAAA9loAAEMAAAAAAAAAAAAAAAAAAAAAWgAAMVcAAO2ZWAD//8wf//JxjP+RJTf/WgMD/6FpdP/y4Pb/9+f///bm///56///y6i4/28fI/96LzT/2rzQ//jo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+On//9/G2P97MTb/cSIm/8youv/46P//9ub///fo///t2O7/klJb/1oBAv+gMEb/+Gye//5wo/+TJzn/VwAA51oAACkAAAAAAAAAAAAAAAAAAAAAWwAAFlcAANJ+MgD/9csN//+Hh/7sY5T/hh4s/1wGB/+seYb/9OT6//fn///25v//9eX9/+LJ3v/mz+T/9+f///bm///25v//9ub///bm///25v//9+f///bn///25v//9ub///bm///25v//9ub///bm/v/lzeP/48rf//bm/f/25v//9+f///De9P+cYm3/WQID/5UoO//0aZr//3Gm//JomP95FR//WAAAyloAABEAAAAAAAAAAAAAAAAAAAAAWwAAA1kAAKRmEQD/3rQB//+eZf7/cKn/5V+L/3wXIv9fCwz/t4qY//bm/f/25///9ub///fo///36P//9ub///bm///25v//9ub///bm///36P//8d/2//Ph+P/35///9ub///bm///25v//9ub///bm///36P//9+j///bm///35///9OL5/6hzf/9bBQX/iiAw/+9llf//cab//3Km/9lXf/9jBgn/WQAAmlwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAGJZAAD9tH0A//+8Of7/cqL//3Gm/91Zg/9zERn/YxET/8KZqf/35///9ub///bl///25f//9uX///bl///25f//9uX///jo///iyN7/kE9X/5ldZ//q0+r/+Oj///bl///25f//9uX///bm///25v//9ub///fm///25f3/s4OR/14JCv9/Gib/6GGO//9xpv//cKT//3Gm/605U/9ZAAD7WgAAWgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACRYAADegTYA//TGEv//g4r//2+m//9xpv/TU3n/awwS/2kZHP/Morn/+d////fd///33f//993///fd///33f//+d///+C+2f+BOkH/WAAA/1kBAv+QTln/6cnn//nf///33f//993///fd///33f//993///je//+/j6P/YQ4Q/3YTHf/gXIb//3Gm//9wpP//caX/8WeX/3sXIv9YAADYWgAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAJZAACUXwcA/8mXAP//qlX//2+l//9wpP//caX/yUxv/2UIDP9wICf/16TI//rS///40P//+ND///jQ///60v//36/V/38zPv9cAwT/ojFH/5YpPP9ZAQL/i0JP/+e64v/60v//+ND///nQ///50P//+tL//8qUtP9nFRj/bg4U/9dVff//cqb//3Ck//9wpP//cqb/wUZn/10CA/9aAACLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAA2WAAA6YQ6AP/zwBr//4CP/v9vpv//cKT//nCk/75EZP9gBQf/eSg0/+Cl1v/8xf//+sP///zF///cn87/eio1/1wDBP+sOFL/+m6g//Rpmv+cLUL/WgIC/4g7S//mrN///MX///rD///8xf//1ZfD/24bIv9nCQ7/zU5z//9xpv//cKT//3Ck//9xpf/xZ5f/fxkl/1gAAOVaAAAxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAAADWgAAmVwDAP+2fgD//65L//9xo///cKT//3Cl//xvo/+zPFj/XAME/4Mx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ADtWAACYYgwM3HkwMPiUWVr/qXp7/7SKi/+ziov/qXl6/5NYWf94Ly/4YQwM2lYAAJVWAAA4WwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAAB9XAACSaBYW7ZlhY//Rtrn/8ejr//36/f///////////////////////fr9//Dn6v/PtLf/mF5g/2cUFetWAACOWAAAHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAA7XgYGyYpKSv/XwMP//Pj7///9///++////fr///36///9+v///fr///36///9+v///vv////9///79/v/1bzB/4hGSP9dBQXGWQAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWQAAQ1gAANxvIiL/5NPX///8///9+P///Pf///z3///89////Pf///z3///89////Pf///z3///89////Pf///34/////f//4MzR/2wdHv9ZAADZWAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAADFfCgnXomZv/4AvPP+vgof//ff///z1///89f///PX///z1///89f///PX///v1///89f///PX///z1///89f///PX///z2//+qe37/hCtB/6FJbv9eBQfTWAAALQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAARWQAAtZxjZv/7xfn/vWaZ/4A6Pf/y5vL/+/T///vz///78///+/P///vz///78///+/P///vz///78///+/P///vz///79P//8OPu/300OP/DbKP/+qb3/5hAYf9YAACwWQAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFYAAG56NDP868Pg//+x///XgMD/dykv/+nX5P/78///+vH///rx///68v///PT///31///99f///PT///ry///68f//+vH///vz///l0t7/diYs/9yGyP//rv//6ZTd/3cfLvpWAABoAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAbXgcH0cCYnv//wP///6z//8pzrf96MDT/7d3r//rw///57///+/H///Xo9//XvMn/vZWe/72Vn//Yvcr/9en3//vx///57///+vD//+rY5/94KzH/z3m1//+t////rP//vGWX/1wDBc1YAAAYAAAAAAAAAAAAAAAAAAAAAFUAAGF9ODb88s7r//+u///6pvf/kztZ/5lgZv/47P7/+e3///rv///iy9r/klRa/3MlKP+AOT7/gDk+/3MlKP+UV13/483c//rv///57f//9+r8/5NXXf+YQGH/+6j5//+s///wm+f/eiEx+1UAAFoAAAAAAAAAAAAAAABZAAAEWAAAqap7fP//yv//8Jno/6hPeP91Jiz/27/P//nt///57P//5c/h/4E7QP+MS1H/2b3O//Hh9f/x4fT/2LvL/4pHTv+DPUL/59Lk//ns///57f//1rnI/3MiKP+sVH//8pzr//+r//+mT3b/VwAAo1kAAAMAAAAAAAAAAFoAABpaAADYfzg6/5RCWv97IjP/fTM5/8+tvf/46v//9+n///ru//+te4b/hkFH/+vX6v/57P//9+n///fp///57P//6dTn/4M9Q/+xgIz/++7///fp///46v//yqe2/3swNv98JDT/lTta/30kN/9aAADTWgAAFgAAAAAAAAAAVgAAM2cVFe+kcXT/qHR//8CXp//o0uj/+On///fn///y4ff/2r3R/9W2yf/iyNz/+Oj///bn///25///9uf///bn///46P//4Mba/9W1yP/bvtL/8+L5//fn///46f//59Dm/76VpP+nc3//oGhy/2UQEuxXAAAuAAAAAAAAAABYAABHYw4O+Minrf/67f//+er///fn///25v//+On//72Sov9lEBL/p3F8//fn/v/25v//9ub///bm///25v//9ub///bm///25v3/omp1/2YRE//BmKj/+On///bm///36P//+er///nr//+7j57/YAkK9lgAAEEAAAAAAAAAAFkAAE5dBAD7cCEf/86svv/46f//9ub///bm///15P3/kVJa/1UAAP92KzD/69Xs//fn///25v//9ub///bm///25v//9+f//+rU6/94LTH/VQAA/5JTXP/15f3/9ub///bm///46P//xZ+v/20XG/9eAgP5WQAASAAAAAAAAAAAVAAASXUlAPmeWQH/dyks/9e5zP/46f//9ub///nv///Os7T/ZBAQ/3IlKf/p0+r/9+f///bm///25v//9ub///bm///25v//9un6/8yxsf9mExL/jUxV//Xk/P/25v//+On//8+tv/9zICX/pjNL/3QSGvdUAABDAAAAAAAAAABUAAA2cB8A8eOoHP+fNTn/fDI4/9/F2f/46P//+u///9vEyv9lERH/lVdg//Tj+//25v//9ub///bm///25v//9ub///bm///67///1Lq+/2cVFf+ygpD/+On///jp///Yus3/dygt/6o1Tv/jXon/bQ0T7lQAADEAAAAAAAAAAFYAAB1iDADc1ZwS//Z8gv+SJDj/hD9G/+bP5P/46f//69bt/8GYqP/jyuD/9+f///bm///25v//+Oj///fo///25v//9ub///fn///hx93/wZip/+3Z8P/46v//4Mba/30zOf+dLEH/+m2g/9FSd/9gBAbXVgAAGAAAAAAAAAAAWQAABlgAALCwcwP//5lw/+5jl/+IHi3/jk5W/+zX7P/46f//+Or///fo///25v//9ub///fo///fw9j/4sjd//jo///25v//9ub///fo///56v//+On//+fP5f+FQEf/kSQ2//Npmf//cqf/rDhS/1gAAKpZAAAEAAAAAAAAAAAAAAAAVQAAaoI4AP71qT///3Ol/+dgjf9/GSX/mFxn//HX8//44P//99////ff///54v//0KrB/3QmKv96LzX/2LbN//ni///33///99////jh///t0e3/j05X/4ceLP/uZZT//3Km//Nomf9+GSX9VQAAZAAAAAAAAAAAAAAAAAAAAABXAAAiYAoA2ciLEf//h4f//3Co/99bhf94Fh//pGN5//bJ+P/6zv//+s///86Yuv90ISj/pDFI/5wrQP94Jy//1qLI//vP///6zv//88b0/5pWaf9/GST/52CM//9xpv//cqf/xEhq/18DBdZYAAAeAAAAAAAAAAAAAAAAAAAAAAAAAABWAACBgTcA//GgRP//c6L//3Gm/9ZUe/9zFBz/smiM//q5/P/LhbX/cxsk/6w3Uf/6bqH/92yd/6MwR/92ISz/1I/B//m3+v+nXHv/eBUf/95ahP//cab//3Gl/+9mlf9+GST/VgAAewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHJaAgD/qGQJ//yRcP//b6b//3Gm/8tNcP9zFR//m0Zo/3MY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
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

  // SPDX-License-Identifier: GPL-3.0-only
  // One read-only snapshot on demand. A suspended tab may resume with a
  // blocked IndexedDB request. Stop waiting and close any late connection.
  function readSnapshot(session = {}) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('srs');
      let tx, ended = false;
      function finish(error, bytes) {
        if (ended) return;
        ended = true;
        clearTimeout(timer);
        session.cancel = null;
        if (error) {
          try { tx?.abort(); } catch { /* Already complete. */ }
          reject(new Error(error));
        } else resolve(bytes);
      }
      const timer = setTimeout(() => finish('timeout'), 12000);
      session.cancel = () => finish('cancelled');
      open.onupgradeneeded = () => open.transaction.abort();
      open.onblocked = open.onerror = () => finish('sync');
      open.onsuccess = () => {
        const db = open.result;
        try {
          if (ended) return;
          tx = db.transaction('data', 'readonly');
          const q = tx.objectStore('data').getAll(undefined, 1);
          tx.onabort = () => finish('sync');
          tx.oncomplete = () => {
            const data = q.result[0]?.data;
            const bytes = data instanceof ArrayBuffer ? new Uint8Array(data) : data;
            if (bytes instanceof Uint8Array && bytes.byteLength) finish(null, bytes);
            else finish('sync');
          };
        } catch { finish('sync'); }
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
      const hasTokens = lang === 'ja' && card.has('words');
      // Mined cards can carry dictionary tokens even without a complete
      // CardWordRelation index. Accept only Migaku's framed word triples.
      function mergeTokens(links, raw, head) {
        if (typeof raw!=='string' || raw.length<5 || !raw.startsWith('\x1f') || !raw.endsWith('\x1f')) return links;
        const rows=JSON.parse(links || '[]');
        const seen=new Set(rows.map(([form,reading])=>form+'\x1f'+(reading || '')));
        const label=String(head || '').replace(/<[^>]*>|\[[^\]]*\]/g,'').trim();
        const original=rows.length;
        const hasTarget=rows.some(row=>row[3]);
        for (const token of raw.slice(1,-1).split('\x1f')) {
          const parts=token.split(/[|\u25f4]/);
          if (parts.length!==3) continue;
          const [form,reading,pos]=parts.map(s=>s.trim());
          const key=form+'\x1f'+reading;
          if (!form || seen.has(key)) continue;
          seen.add(key);
          rows.push([form,reading,pos,Number(!hasTarget && label===form)]);
        }
        return rows.length===original ? links : JSON.stringify(rows);
      }
      // Current snapshots already contain both searchable custom-card labels.
      const localTitles = card.has('primaryfield') && card.has('secondaryfield');
      const text = ['targetWord','primaryField','primary','title','sentence','secondaryField','secondary','pronunciation']
        .filter(key => card.has(key.toLowerCase())).map(key => 'substr(' + field(key) + ',1,500)');
      const sql = `
        SELECT CAST(c.id AS TEXT), CAST(d.id AS TEXT), d.name, d.lang, ${field('suspended', '0')},
               ${field('relatedLessonId',field('lessonId'))}, ${courseDeck}, ${field('created','0')}, ${words ? 'w.terms' : "''"},
               ${includeWords ? 'w.relations' : "''"}, ${hasTokens ? field('words') : "''"},
               ${hasTokens ? `COALESCE(NULLIF(${field('targetWord')},''),${field('primaryField')})` : "''"}${text.length ? ',' + text.join(',') : ''}
        FROM card c JOIN deck d ON d.id = c.deckId
        ${words ? `LEFT JOIN (
          SELECT cardId, substr(group_concat(dictForm ${word.has('secondary') ? "|| ' ' || COALESCE(secondary,'')" : ''}, ' · '),1,1000) AS terms
            ${includeWords ? `, json_group_array(json_array(dictForm,${relation('secondary')},
              ${relation('partOfSpeech')},${relation('isTargetWord','0')})) AS relations` : ''}
          FROM CardWordRelation WHERE ${relation('del','0')} = 0 AND COALESCE(${relation('seedDel','0')},0) = 0
            ${includeWords && word.has('language') ? "AND language = 'ja'" : ''}
          GROUP BY cardId
        ) w ON c.id = w.cardId` : ''}
        WHERE c.del = 0 AND d.del = 0 AND ${field('seedDel','0')} = 0
          ${deckColumns.has('seeddel') ? 'AND d.seedDel = 0' : ''}
          AND (? = '' OR d.lang = ?)`;
      const result = db.exec(sql, [lang, lang])[0]?.values || [];
      // A missing table/column means tracking is unavailable, not zero tracked words.
      let tracked;
      if (hasTokens || (includeWords && word.has('istargetword') && word.has('secondary'))) {
        const list = columns('WordList');
        if (['dictform','secondary','language','tracked','del'].every(k=>list.has(k))) {
          tracked = db.exec(`SELECT dictForm,secondary,${list.has('hascard') ? 'MAX(hasCard)' : '0'}
            ${list.has('partofspeech') ? ', CASE WHEN MIN(partOfSpeech)=MAX(partOfSpeech) THEN MIN(partOfSpeech) END' : ''}
            FROM WordList WHERE tracked=1 AND language='ja' AND del=0 GROUP BY dictForm,secondary`)[0]?.values || [];
        }
      }
      const index = new Map(result.map(([id, deck, name, language, suspended, lesson, course, created, terms, relations, tokens, head, ...fields]) =>
        [id, { deck, name, language, created:Number(created)||0, suspended:!!suspended, course:!!course || !!Number(lesson), lesson:Number(lesson) || null,
          terms:terms || '', relations:mergeTokens(relations,tokens,head), fields:fields.filter(f => typeof f === 'string' && f.trim()) }]));
      return {index,tracked,localTitles};
    }

    // Inflate in small chunks. Reading a large Response into an ArrayBuffer can
    // keep multiple full copies alive at once, particularly in mobile WebKit.
    async function unpack(data) {
      if (data[0]===83 && data[1]===81) return data;
      const format = data[0]===31 && data[1]===139 ? 'gzip' : 'deflate';
      let cursor=0;
      const stream = new ReadableStream({
        pull(controller) {
          if (cursor>=data.length) return controller.close();
          const start=cursor;
          cursor+=16384;
          controller.enqueue(data.subarray(start,cursor));
        }
      }).pipeThrough(new DecompressionStream(format));
      const reader=stream.getReader();
      let bytes, used=0;
      const chunks=[];
      for (;;) {
        const {value,done}=await reader.read();
        if (done) break;
        // SQLite header fields are big-endian. A page size of 1 denotes 64 KiB.
        // Old snapshots can have no valid page count. Fall back to collecting chunks.
        if (!used && value.length>=100) {
          const header=new DataView(value.buffer,value.byteOffset,value.byteLength);
          const page=header.getUint16(16);
          const length=(page===1 ? 65536 : page)*header.getUint32(28);
          if (length>=512 && length<=512*1024*1024 && header.getUint32(24)===header.getUint32(92)) {
            bytes=new Uint8Array(length);
          }
        }
        if (bytes && used+value.length>bytes.length) {
          chunks.push(bytes.subarray(0,used));
          bytes=null;
        }
        if (bytes) bytes.set(value,used);
        else chunks.push(value);
        used+=value.length;
      }
      if (bytes) return bytes.subarray(0,used);
      bytes=new Uint8Array(used);
      let offset=0;
      for (const chunk of chunks) { bytes.set(chunk,offset); offset+=chunk.length; }
      return bytes;
    }

    self.onmessage = async ({ data: {bytes: data, wasmBinary, collection, lang} }) => {
      let db, step = 'unpack';
      try {
        const bytes=await unpack(data);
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
          const {index,tracked,localTitles} = collectionIndex(db, lang);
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
          self.postMessage({rows:reviewed,tracked,fresh,localTitles});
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
    // WebKit can fail to read even a local Blob while the network is down.
    const decoded = new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'));
    const lib = await new Response(decoded).arrayBuffer();
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',lib));
    if (Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !==
        pack.digest) throw new Error('library');
    return {lib:lib.slice(0,pack.offset), wasmBinary:lib.slice(pack.offset)};
  }

  async function load(session) {
    let url, timer;
    try {
      const bytes = await readSnapshot(session);
      session.cancel = null;
      if (session !== active) return;
      const {lib,wasmBinary} = await embeddedSql();
      if (session !== active) return;
      const code = new TextDecoder().decode(lib)+'\n;('+workerMain.toString()+')();self.postMessage("ready");';
      const {rows,tracked,fresh,localTitles} = await new Promise((resolve, reject) => {
        session.cancel = () => reject(new Error('cancelled'));
        timer = setTimeout(() => reject(new Error('timeout')), 45000);
        // Only the bundled worker code goes in a URL. Wait until it starts
        // before transferring the snapshot, so a failed launch loses no data.
        function launch(inline, retry) {
          let worker, ready = false;
          function failed() {
            worker?.terminate();
            if (retry && !ready && session === active) launch(!inline,false);
            else reject(new Error('worker'));
          }
          try {
            const src = inline ? 'data:text/javascript;charset=utf-8,'+encodeURIComponent(code) :
              (url = URL.createObjectURL(new Blob([code], {type:'text/javascript'})));
            worker = session.worker = new Worker(src);
          } catch { failed(); return; }
          worker.onerror = failed;
          worker.onmessage = ({data}) => {
            if (data === 'ready') {
              if (session !== active || ready) return;
              ready = true;
              worker.postMessage({bytes,wasmBinary,collection:!!session.collection,lang:session.lang}, [bytes.buffer,wasmBinary]);
            } else if (data.error) reject(new Error(data.error));
            else resolve(data);
          };
        }
        launch(navigator.onLine === false,true);
      });
      if (session !== active) return;
      if (tracked) {
        session.tracked = new Map(tracked.map(pair=>[wordKey(pair[0],pair[1]),pair]));
        session.fresh = fresh;
      }
      if (session.collection) {
        session.localTitles = localTitles;
        session.items = rows.map(cardRow);
      } else session.cards = new Map(rows.map(row => [row[0], row]));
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
      :host([data-detail]) { position:relative !important; margin-left:auto; order:1; z-index:2 !important }
      :host([data-detail]) button { min-height:32px }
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

  async function removeTrackedWord(channel) {
    const reply=data=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify(data)}));
    try {
      const {word,path}=JSON.parse(channel.dataset.selection);
      const app=document.getElementById('app')?.__vue_app__;
      const valid=()=>!channel.dataset.cancel && app && document.getElementById('app')?.__vue_app__===app &&
        location.pathname===path && /^\/collection(?:\/(?:deck|course)\/[^/]+)?\/?$/.test(path) &&
        !!document.querySelector('.MIGAKU-SRS[data-mgk-lang-selected="ja"]');
      const url=valid() && await studyModule();
      if (!url || !valid()) return reply({error:'Open Japanese Collection and refresh.'});
      const {default:api}=await import(url);
      const result=await trackingWords().untrackSaved(api,word,valid);
      reply(result.flags ? {error:'Still tracked in Migaku. Try again.'} : result);
    } catch { reply({error:'Could not verify tracking. Sync Migaku and refresh.'}); }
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
      const pending = new Set(one ? [one] : JSON.parse(channel.dataset.ids));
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
            if (!pending.has(id)) continue;
            const related=c.relatedLessonId || c.lessonId || row.lessonIdForCard || lesson;
            if (row.isLocked || c.isLocked || c.del || c.seedDel || lockedLessons.has(String(related)) ||
                (user?.isFreeTrial && !c.isSample)) {
              rows.push([id,true,null,null,deck]);
            } else if (c.isLocked===false || c.isLocked===0 || c.isSample || user?.isFreeTrial===false) {
              rows.push([id,true,[c.title,c.subtitle].filter(x=>typeof x==='string'),related,deck]);
            }
          }
          if (rows.length) {
            for (const [id] of rows) pending.delete(id);
            send(rows);
            if (!pending.size) return;
          }
        } catch { /* Search and exact card lookup remain available. */ }
      }
      // Request only unresolved IDs. Never page through the full collection.
      const ids = [...pending].filter(id=>Number.isSafeInteger(Number(id)) && String(Number(id))===id);
      const limit = 128;
      for (let offset=0; offset<ids.length && !channel.dataset.stop; offset+=limit) {
        const batch = new Set(ids.slice(offset,offset+limit));
        const hits = await api.CardMgr_search({query:'', queryField:'', kind:'CARD_IDS',
          cardIds:[...batch].map(Number), deckIds:[], typeIds:[], offset:0, limit, lang});
        if (!Array.isArray(hits) || channel.dataset.stop) return;
        const rows = [];
        for (const hit of hits) {
          const c = hit?.card;
          if (!c || !['CustomCard','CourseCard'].includes(hit.type)) continue;
          const cid = String(c.cardId ?? c.id);
          if (!batch.has(cid)) continue;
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
        if (rows.length || one) send(rows);
        if (offset+limit<ids.length) await new Promise(resolve=>setTimeout(resolve,35));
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
      #word-filter{max-width:185px}
      #word-filter.active,#deck.active{color:#a6f5e1;background:#1b444a;border-color:#469f91}
      #deck-sheet{height:fit-content;min-height:0;max-height:85dvh;width:min(440px,94vw);padding:14px;gap:12px}
      #deck-sheet header{padding:0}
      #deck-list{overflow:auto;overscroll-behavior:contain}
      #deck-list .row{flex-wrap:nowrap;border-bottom:1px solid #34365b;padding:3px 0}
      #deck-list label{flex:1;min-height:44px;font-size:15px;overflow-wrap:anywhere;cursor:pointer}
      #deck-list input{width:18px;height:18px;flex:none}
      #deck-list button{font-size:13px;border:none;background:none;color:#b8bcf7}
      #apply-decks{margin-left:auto;color:#a6f5e1;background:#1b444a}
      .tracking-tag{font-weight:600}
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
      #notice{color:#ffcb84;overflow-wrap:anywhere}
      small{display:block;margin-top:3px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
      tbody tr:hover{background:#22244a}
      .yes,.easy{color:#60e1c0}.no,.hard{color:#ff879d}.medium{color:#ffbf65}.neutral{color:#b9bfd7}
      #empty{padding:25px;text-align:center} [hidden]{display:none!important}
      footer{padding:13px 22px}#count{margin-right:auto}
      #more-filters{display:none}
      #advanced{display:contents}
      #modes{gap:7px}
      #modes button{padding-inline:9px}
      #modes label{font-size:12px}
      #modes input[type=number]{width:60px}
      #reset-filters{background:none;color:#cccfea}
      .recovered{font-weight:650;color:#60e1c0}
      button[data-mode=recovered][aria-pressed=true],#reinforced[aria-pressed=true]{background:#194248;color:#acffe9;border-color:#469f91}
      .mining-info{position:relative;margin-top:3px;grid-column:1/-1}
      .word-actions{position:absolute;right:0;top:0;display:flex;gap:5px}
      .word-actions button{padding:2px 9px;min-height:32px;font-size:13px;
        border:1px solid #469f9166;color:#90ebd5;background:#1a303f}
      .word-actions b{margin-left:3px}
      #untrack{color:#d5d3ff;border-color:#595783;background:#28294f}
      #untrack[aria-pressed=true]{background:#494679;border-color:#aca7f8}
      #rules summary{display:flex;align-items:center;min-height:32px}
      #rules>div{max-height:21dvh;overflow:auto;overscroll-behavior:contain}
      #rules[open] summary{color:#eeedff}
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
      #rules{color:#b4b8dd;font-size:13px}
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
      .word-action{display:flex;align-items:center;gap:8px;padding:7px 0}
      .word-action p{flex:1}
      .word-action button,#remove-word button{min-height:40px}
      .word-action button,#confirm-remove{color:#ffc0cc;background:#42263e;border-color:#824365}
      #remove-word{width:min(380px,92vw);height:fit-content;max-height:85dvh;padding:18px;gap:12px;overflow-wrap:anywhere}
      #remove-word .row{justify-content:flex-end;gap:12px}
      #remove-word [role=status]{color:#ffb6c4}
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
        .list{min-height:108px}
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
      @media(max-width:1100px),(max-height:500px){
        #more-filters{display:block;color:#a6f5e1}
        #more-filters[aria-expanded=true],#more-filters.active{background:#1b444a;border-color:#469f91}
        #more-filters[aria-expanded=false]+#advanced,#guide{display:none}
        #advanced{display:flex;flex-wrap:wrap;gap:6px;grid-column:1/-1;padding-block:3px}
        #modes{display:grid;grid-template-columns:repeat(5,auto);gap:4px}
        #modes [data-mode=all] span{display:none}
        #modes button{padding-inline:3px}
        #modes input[type=number]{width:58px}
        #modes:has(#more-filters[aria-expanded=true])~#guide{display:block;font-size:12px}
      }
      @media(max-width:680px),(max-height:500px){
        dialog{width:98vw;max-width:98vw;height:96dvh;max-height:96dvh;border-radius:16px}
        header,.filters,footer{padding:6px 10px;gap:6px}
        header{padding-bottom:0}h2{font-size:17px}
        #launch{bottom:calc(120px + env(safe-area-inset-bottom,0px));right:12px}
        button,select,input{padding:5px 8px;min-height:36px}
        #search,#deck,#word-filter{width:0;min-width:0;font-size:16px}
        #deck,#word-filter{font-size:clamp(12px,3.55vw,14px);padding-inline:4px;flex:1.04}
        #search{padding-inline:6px;flex:1.1}
        .word-actions button{font-size:12px;padding:2px 6px}
        #rules summary span{display:none}
        #rules summary::after{content:"Help"}
        .mining-info{margin-top:2px}
        #modes>button{white-space:nowrap;font-size:clamp(11px,3.35vw,13px)}
        input[type=number]{font-size:16px;width:58px}
        input[type=checkbox]{min-height:0}
        .row{gap:5px}
        .card-actions .track-word{font-size:12px;padding:5px 6px;min-height:38px}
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
          <select id="deck" aria-label="Deck" disabled><option value="">All decks</option></select>
          <select id="word-filter" title="Filter by tracked word links" aria-label="Filter by word tracking" hidden>
            <option value="">All</option>
            <option value="suggest">To track</option>
            <option value="any">Tracked</option>
          </select>
        </div>
        <div class="row" id="modes">
          <button data-mode="all" aria-pressed="true" aria-label="All reviewed">All<span> reviewed</span></button>
          <button data-mode="hard" aria-pressed="false">Hard</button>
          <button data-mode="leech" aria-pressed="false">Leeches</button>
          <button data-mode="recovered" aria-pressed="false" title="Leeches with at least 9 of 10 passes, including the last 3">Recovered</button>
          <button type="button" id="more-filters" aria-controls="advanced" aria-expanded="false">Filters</button>
          <div id="advanced">
          <label>Min fails <input id="fails" type="number" min="0" value="0"></label>
          <label>Min reviews <input id="reviews" type="number" min="1" value="1"></label>
          <label>Max pass % <input id="max" type="number" min="0" max="100" value="100"></label>
          <label><input id="suspended" type="checkbox"> Include suspended</label>
          <button type="button" id="reset-filters">Reset</button>
          </div>
        </div>
        <p id="guide"></p>
      </div>
      <div id="mining-tools" hidden>
        <div class="word-bar">
          <button data-group="mine">To mine <b>–</b></button>
          <button data-group="all">All <b>–</b></button>
          <input type="search" id="word-search" placeholder="Find" aria-label="Search this group by word or reading">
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
        <div class="mining-info">
          <div class="word-actions"><button id="untrack" data-group="untrack" title="Show suggestions. Expand a word to untrack it.">Untrack? <b>–</b></button>
            <button id="reinforced" data-group="reinforced" title="Additional custom targets in the past 14 days">✓ Reinforced <b>–</b></button></div>
          <details id="rules"><summary><span>How it works</span></summary><div>
          <p>Tap a word, choose Untrack and confirm the reading. Untrack? suggests words across all Japanese decks. Every active target passed at least 9/10 including the last 3, with no hard sentences or recent reinforcement.</p>
          <p>To mine starts with missing cards, then hard targets, then hard sentences. Recent misses raise priority within a group. More active examples lower it. Check the sentence before adding a card, especially if the targets are green.</p>
          <p>Reinforced means you added a custom target in the last 14 days for a word already linked to another active card. It stays out of To mine for 14 days unless the new card turns red. The five group counts still include it.</p>
          <p>Hard means below 70% over the latest 5–10 grades. A hard sentence takes priority over green targets.</p>
          <p>Stable means every active target is green (at least 85%) and there’s no hard sentence. Watch covers the rest, including missing links flagged for sync. Counts include new and suspended cards across all Japanese decks. Suspended cards don’t affect difficulty. A card counts once, as a target first or otherwise a sentence, using Migaku’s saved word links. Tap a row to see its cards.</p>
          </div></details>
        </div>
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
    </dialog>
    <dialog id="remove-word" aria-labelledby="remove-title" aria-describedby="remove-help">
      <h2 id="remove-title"></h2>
      <p id="remove-help">Your cards and review history will stay in Migaku.</p>
      <p role="status" hidden></p>
      <div class="row"><button id="cancel-remove" autofocus>Cancel</button><button id="confirm-remove">Untrack</button></div>
    </dialog>`;
  const find = sel => panel.querySelector(sel);
  const dialog = find('dialog');
  const pageSize = 50;
  let mode = 'all', sort = 'no', direction = -1, offset = 0, renderTimer, lastDeck, leechLimit = 8;
  // SPDX-License-Identifier: GPL-3.0-only
  const normalize = s => String(s).normalize('NFKC').toLowerCase();
  // Match Migaku's tracked count by dictionary form and reading, across parts of speech.
  const wordKey = (form,reading) => JSON.stringify([String(form).trim().toLowerCase(),String(reading || '').trim()]);
  const buckets = ['missing','target','context','watch','stable'];
  const reasons = ['No card','Hard target','Hard sentence','Watch','Stable'];

  const dayMs = 86400000;
  const reinforceDays = 14;

  function recovered(info) {
    return info.recent.length===10 && info.rate>=9 && info.recent.endsWith('222');
  }

  // Share the card-to-word join with the mining list. Parse links only for
  // visible rows, a word filter or the full Tracked view. A target wins ties.
  const noHits=new Map();
  function cardWords(item,tracked) {
    const data=item.verified || item.meta.relations;
    if (!tracked || !data) return;
    if (item.words) return item.words;
    let hits;
    let first, single, mixed=false, target=false, sentence=false;
    for (const [form,reading,,isTarget] of JSON.parse(data)) {
      if (!form) continue;
      const key=wordKey(form,reading);
      first ??= key;
      if (key!==first) mixed=true;
      if (isTarget) single=form;
      if (tracked.has(key)) {
        hits ??= new Map();
        hits.set(key,!!isTarget || !!hits.get(key));
      }
    }
    if (!first) return;
    hits ??= noHits;
    for (const isTarget of hits.values()) {
      if (isTarget) target=true;
      else sentence=true;
    }
    return item.words={hits,target,sentence,single:!mixed && single || ''};
  }

  // The picker can verify extra words and standalone kanji that aren't
  // saved as links. Keep those live counts local to this Card Stats session.
  function rememberPicker(session,item,options) {
    // Keep the original snapshot separate. Picker additions are display
    // data and must never become inputs to a later tracking confirmation.
    const links=JSON.parse(item.verified || item.meta.relations || '[]');
    const byKey=new Map(links.map(link=>[wordKey(link[0],link[1]),link]));
    let changed=false;
    const live=new Map();
    const kanji=new Set();
    for (const word of options) {
      const {dictForm,secondary,partOfSpeech,target,individual,tracked}=word;
      const key=wordKey(dictForm,secondary);
      if (typeof tracked!=='boolean') continue;
      recordTracking(session,word);
      if (tracked && individual) kanji.add(key);
      if (tracked && (individual || !session.tracked)) live.set(key,!!target);
      if (individual) continue;
      const link=byKey.get(key);
      if (!link) {
        const added=[dictForm,secondary,partOfSpeech,Number(!!target)];
        links.push(added);
        byKey.set(key,added);
        changed=true;
      } else if (target && !link[3]) {
        // The snapshot sometimes lists the target only as a sentence token.
        // Upgrade the matching reading in this session without duplicating it.
        link[3]=1;
        changed=true;
      }
    }
    item.live=live;
    item.kanji=kanji;
    if (changed) {
      item.verified=JSON.stringify(links);
      item.words=null;
      session.mining=session.indexing=null;
    }
  }

  function cardStatus(item,tracked) {
    const links=cardWords(item,tracked);
    if (!item.live || (links && !item.live.size)) return links;
    const hits=new Map([...(links?.hits || []),...item.live]);
    return {hits,target:[...hits.values()].includes(true),sentence:[...hits.values()].includes(false)};
  }

  function borderline(item) {
    const {recent,rate}=item.info;
    return recent.length===10 && rate===7 && item.no>=20 && recent.slice(-5).includes('1');
  }

  // Apply the small extra allowance after deck, search and review filters,
  // before the user's sort and pagination. Never displace a red card.
  function shortlist(items) {
    const extra=items.filter(item=>item.info.level!=='hard');
    if (extra.length<=10) return items;
    extra.sort((a,b)=>b.no-a.no || b.last-a.last || a.id.localeCompare(b.id));
    const keep=new Set(extra.slice(0,10));
    return items.filter(item=>item.info.level==='hard' || keep.has(item));
  }

  function suggestsTrack(item,words) {
    return !!words && !words.hits.size && (item.info.level==='hard' || borderline(item)) &&
      !item.meta.suspended && item.meta.available!==false;
  }

  function matchesTracking(item,tracked,filter) {
    if (!tracked) return true;
    if (filter==='suggest') return suggestsTrack(item,cardStatus(item,tracked));
    if (filter==='any') return !!cardStatus(item,tracked)?.hits.size;
    return true;
  }

  // The picker checks the live word list on open and after a save. Invalidate matching
  // rows only, without re-reading the database or losing the current filters.
  function recordTracking(session,word) {
    const {dictForm,secondary}=word;
    const key=wordKey(dictForm,secondary);
    if (!session.tracked || session.tracked.has(key)===(word.tracked!==false)) return;
    const remove=word.tracked===false;
    if (remove) session.tracked.delete(key);
    else session.tracked.set(key,[dictForm,secondary,0,word.partOfSpeech]);
    const encoded=JSON.stringify(dictForm).toLowerCase();
    for (const list of [session.items,session.fresh]) {
      for (const item of list) {
        if (remove) {
          if (item.words?.hits.has(key)) item.words=null;
          item.live?.delete(key);
          item.kanji?.delete(key);
        } else if (item.words && (item.verified || item.meta.relations).toLowerCase().includes(encoded)) {
          item.words=null;
        }
      }
    }
    session.indexing=null;
    // Removing one word cannot affect the evidence or rank of any other word.
    if (remove && session.mining) {
      const {result,totals}=session.mining;
      const i=result.findIndex(w=>wordKey(w.form,w.reading)===key);
      if (i>=0) countWord(totals,result.splice(i,1)[0],-1);
    } else session.mining=null;
  }

  function countWord(totals,w,delta) {
    totals.all+=delta;
    if (w.mine) totals.mine+=delta;
    if (w.reinforced) totals.reinforced+=delta;
    if (w.untrack) totals.untrack+=delta;
    totals[buckets[w.priority]]+=delta;
  }

  // Use the newest active custom target. An incidental sentence hit or first
  // card alone cannot be evidence of an additional target card.
  function rankWord(w,now) {
    let targets=0, green=0, solid=true, early=false, oldest=Infinity, newest;
    w.support=0;
    w.misses=0;
    for (const link of w.links) {
      const {meta,info}=link.item;
      if (meta.suspended) continue;
      w.support++;
      const created=Number(meta.created);
      if (created>0 && created<=now) {
        oldest=Math.min(oldest,created);
        if (link.target && !meta.course && created>=now-reinforceDays*dayMs &&
            (!newest || newest.item.meta.created<created)) newest=link;
      }
      if (link.target) {
        targets++;
        if (info?.level==='easy') green++;
        if (!info || !recovered(info)) solid=false;
        if (!info || info.level==='neutral') early=true;
      }
      // Rank on the hardest relevant card. Repetition in long sentences
      // should never by itself inflate the number of misses.
      if (link.hard && link.target===(w.red>0)) {
        w.misses=Math.max(w.misses, info.recent.length-info.rate);
      }
    }
    // One failure on a card with many alternatives is weaker evidence for
    // mining yet another example. Never hide a word just for its card count.
    w.score=w.misses / Math.sqrt(w.support || 1);
    const stable=targets>0 && green===targets;
    w.priority = !w.links.length && !w.hasCard ? 0 : w.red ? 1 : w.contextRed ? 2 : stable ? 4 : 3;
    w.reason = reasons[w.priority];
    if (w.priority===3) w.reason = !w.links.length ? 'Check sync' : !w.support ? 'Suspended only' :
      !targets ? (w.targets ? 'Targets paused' : 'Sentence only') : early ? 'Few reviews' : 'Mixed results';
    if (newest && oldest<newest.item.meta.created) {
      w.reinforced=newest;
      w.added=newest.item.meta.created;
    }
    w.untrack=w.priority===4 && solid && !w.reinforced;
    w.mine=w.priority<3 && (!w.reinforced || w.reinforced.hard);
  }

  // Build the reverse index only on opening Tracked. Yield on slower phones.
  // Card links come from the same snapshot as the grades, including new cards.
  async function indexWords(session, isCurrent, now=Date.now()) {
    const words = new Map();
    for (const [key,[form,reading,hasCard]] of session.tracked) {
      words.set(key,{form,reading,hasCard,search:normalize(form+' '+reading),links:[],targets:0,red:0,contextRed:0});
    }
    let start = performance.now(), i = 0;
    for (const list of [session.items,session.fresh]) {
      if (!words.size) break;
      for (const item of list) {
        if (!item.meta.relations && !item.verified) continue;
        const linked=cardWords(item,session.tracked);
        if (!linked) continue;
        for (const [key,target] of linked.hits) {
          const word=words.get(key);
          if (!word) continue;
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
    const totals = {all:0,mine:0,missing:0,target:0,context:0,watch:0,stable:0,reinforced:0,untrack:0};
    for (const w of result) {
      rankWord(w,now);
      countWord(totals,w,1);
    }
    result.sort((a,b)=>a.priority-b.priority || b.score-a.score || a.support-b.support ||
      b.red-a.red || b.contextRed-a.contextRed || a.form.localeCompare(b.form));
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
    const needed=session.items.filter(r=>r.meta.course || !session.localTitles || !r.meta.fields.length);
    if (!needed.length) return;
    const channel = session.channel = document.createElement('script');
    channel.dataset.lang = session.lang;
    const byId = new Map(needed.map(item => [item.id, item]));
    channel.dataset.ids=JSON.stringify([...byId.keys()]);
    channel.dataset.decks=JSON.stringify([...new Set(needed.filter(r=>r.meta.course).map(r=>r.meta.deck))]);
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
    let changed=false;
    tracking=picker;
    picker.dialog.dataset.track='true';
    picker.title.textContent='Track a word';
    picker.status.textContent='Reading this card…';
    picker.dialog.addEventListener('close',()=>{
      controller.abort();
      container.remove();
      if (tracking===picker) tracking=null;
      if (changed && session===active) renderResults();
    },{once:true});
    picker.dialog.showModal();
    const data={id:Number(item.id),deck:Number(item.meta.deck),path:session.path,course:item.meta.course,relations:item.meta.relations};
    const request=extra=>wordRequest(collectionWords,{...data,...extra},controller.signal);
    request({}).then(result=>{
      if (!valid()) { picker.dialog.close(); return; }
      if (result.error) { picker.status.textContent=result.error; return; }
      picker.sentence.textContent=result.sentence || item.title;
      picker.sentence.hidden=false;
      picker.showTracking(result.words,valid,change=>request({change,stamp:result.stamp}),()=>{
        rememberPicker(session,item,result.words);
        changed=true;
      },!!result.sentence);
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

  function addedAgo(word) {
    const days=Math.max(0,Math.floor((Date.now()-word.added)/dayMs));
    return days ? days+'d ago' : 'Today';
  }
  const removal=find('#remove-word');
  const confirmRemove=find('#confirm-remove'), cancelRemove=find('#cancel-remove');
  let saving;
  function cancelRemoval() {
    saving?.abort();
    saving=null;
    confirmRemove.onclick=null;
    removal.close();
  }
  cancelRemove.onclick=cancelRemoval;
  removal.onkeydown=e=>e.stopPropagation();
  removal.oncancel=e=>{e.preventDefault(); if (!saving) cancelRemoval();};
  function confirmUntrack(session,w) {
    const key=wordKey(w.form,w.reading);
    const valid=()=>active===session && checking && dialog.open && session.lang==='ja' &&
      selectedLanguage()==='ja' && location.pathname===session.path && session.tracked.has(key);
    if (!valid() || removal.open) return;
    const [dictForm,secondary,,partOfSpeech]=session.tracked.get(key);
    const label=dictForm+(secondary && secondary!==dictForm ? ' ('+secondary+')' : '');
    const status=removal.querySelector('[role=status]');
    status.hidden=true;
    find('#remove-title').textContent='Untrack '+label+'?';
    confirmRemove.disabled=cancelRemove.disabled=false;
    confirmRemove.textContent='Untrack';
    confirmRemove.onclick=async e=>{
      if (!e.isTrusted || saving || !removal.open || !valid()) return;
      const request=saving=new AbortController();
      confirmRemove.disabled=cancelRemove.disabled=true;
      confirmRemove.textContent='Saving…';
      status.hidden=true;
      const word={dictForm,secondary:secondary ?? '',partOfSpeech:partOfSpeech || ''};
      const result=await wordRequest(removeTrackedWord,{path:session.path,word},request.signal);
      if (request!==saving) return;
      saving=null;
      if (!valid()) return cancelRemoval();
      if (!result?.ok) {
        status.textContent=result?.error || 'Could not verify tracking in Migaku.';
        status.hidden=false;
        confirmRemove.textContent='Retry';
        confirmRemove.disabled=cancelRemove.disabled=false;
        return;
      }
      cancelRemoval();
      const list=find('.list'), top=list.scrollTop;
      recordTracking(session,{...word,tracked:false});
      renderWords();
      list.scrollTop=top;
      notice('Untracked '+label+(result.syncPending ? ' on this device. Sync pending.' : '.'));
    };
    removal.showModal();
  }

  function showLinks(container,word,session) {
    const links = word.links.slice().sort((a,b)=>(b===word.reinforced)-(a===word.reinforced) || b.hard-a.hard || b.target-a.target ||
      (a.item.ratio ?? 2)-(b.item.ratio ?? 2));
    const actions=wordElement('div','word-action','');
    const remove=wordElement('button','','Untrack');
    remove.setAttribute('aria-haspopup','dialog');
    remove.onclick=e=>{if (e.isTrusted) confirmUntrack(session,word);};
    actions.append(wordElement('p','',word.untrack ? 'All active targets ≥9/10, last 3 passed. No hard sentences.' :
      links.length ? 'Linked cards' : 'No linked cards in this snapshot.'),remove);
    container.append(actions);
    if (!links.length) return;
    let n=0;
    const more=wordElement('button','more','Show more cards');
    const append=()=>{
      more.remove();
      for (const {item,target} of links.slice(n,n+12)) {
        const {id,meta,info} = item;
        const btn = wordElement('button','evidence','');
        btn.dataset.cardId=id;
        const label = wordElement('span','',item.title || (!meta.course && plain(meta.fields[0])) || 'Card #'+id);
        const added=word.reinforced?.item===item;
        label.append(wordElement('small',added?'easy':'',(added?'✓ '+addedAgo(word)+' · ':'')+
          (target?'Target':'Sentence')+(meta.suspended?' · Suspended':'')+' · '+meta.name));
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
    const toggle=wordElement('button','word-grid','');
    const text=wordElement('span','term',w.form);
    if (w.reading && w.form!==w.reading) text.append(wordElement('span','reading',w.reading));
    const reason=wordElement('small',buckets[w.priority],w.untrack?'Stable · Untrack?':w.reason);
    if (w.reinforced) reason.prepend(wordElement('span','easy','✓ '+addedAgo(w)+' · '));
    else if (w.misses) reason.append(' · '+w.misses+' missed');
    text.append(reason);
    const metric=(total,hard)=>{
      const count=wordElement('span','metric',String(total));
      if (hard) count.append(wordElement('small','hard',hard+' hard'));
      return count;
    };
    toggle.append(text,metric(w.targets,w.red),metric(w.links.length-w.targets,w.contextRed));
    row.append(toggle);
    const evidence=wordElement('div','links','');
    evidence.hidden=true;
    toggle.title='Show linked cards and Untrack';
    toggle.setAttribute('aria-expanded','false');
    toggle.append(wordElement('span','chevron','›'));
    toggle.onclick=()=>{
      if (evidence.hidden) showLinks(evidence,w,session);
      else evidence.replaceChildren();
      evidence.hidden=!evidence.hidden;
      toggle.setAttribute('aria-expanded',String(!evidence.hidden));
    };
    row.append(evidence);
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
    const matches=result.filter(w=>(group==='all' || (group==='mine' ? w.mine :
      group==='reinforced' ? w.reinforced : group==='untrack' ? w.untrack : group===buckets[w.priority])) && (!query || w.search.includes(query)));
    if (group==='reinforced') matches.sort((a,b)=>b.added-a.added);
    wordOffset=Math.min(wordOffset,Math.max(0,Math.ceil(matches.length/pageSize)-1)*pageSize);
    const rows=matches.slice(wordOffset,wordOffset+pageSize).map(w=>wordRow(w,session));
    wordList.replaceChildren(...rows);
    if (!matches.length) wordList.append(wordElement('p','word-empty',!result.length ?
      'No tracked Japanese words in this snapshot. Track a word on a card or refresh after syncing.' :
      query ? 'No matching words in this group.' : group==='reinforced' ? 'No additional custom targets in the last 14 days.' :
      group==='untrack' ? 'No words ready to review for untracking.' :
      group==='mine' ? 'Nothing urgent to mine. Check Watch for words with less history.' : 'No words in this group.'));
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
    saveFilters();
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
    saveFilters();
    notice();
    renderWords(true);
  };

  function numberInput(id, fallback) {
    const field = find(id);
    return Number.isFinite(field.valueAsNumber) ? Math.min(+field.max || Infinity, Math.max(+field.min,field.valueAsNumber)) : fallback;
  }
  // The multi-deck option stores exclusions, so newly added decks stay visible.
  // Choosing one deck temporarily takes precedence over that selection.
  const deckBox=find('#deck'), wordFilter=find('#word-filter');
  const deckSheet=document.createElement('dialog');
  deckSheet.id='deck-sheet';
  deckSheet.setAttribute('aria-labelledby','deck-heading');
  deckSheet.innerHTML=`<header><h2 id="deck-heading">Include decks</h2><button id="all-decks">Select all</button></header>
    <div id="deck-list"></div><div class="row"><button id="cancel-decks">Cancel</button>
    <button id="apply-decks">Apply</button></div>`;
  const deckList=deckSheet.querySelector('#deck-list');
  let excluded=new Set();
  function setDeckOptions(session,wanted) {
    const decks=session.decks;
    deckBox.replaceChildren(new Option('All decks',''));
    if (decks.size>1 || excluded.size) deckBox.add(new Option('Choose decks…','pick'));
    let shown=0;
    for (const id of decks.keys()) if (!excluded.has(id)) shown++;
    if (excluded.size) deckBox.add(new Option(shown+'/'+decks.size+' decks','some'));
    for (const [id,name] of decks) deckBox.add(new Option(name,id));
    if (decks.has(wanted) || (wanted==='some' && excluded.size)) deckBox.value=wanted;
    session.wanted=deckBox.value;
    deckBox.disabled=false;
  }
  function chooseDecks() {
    const session=active;
    deckBox.value=session.wanted;
    const checks=[];
    const update=()=>{deckSheet.querySelector('#apply-decks').disabled=!checks.some(box=>box.checked);};
    for (const [id,name] of session.decks) {
      const row=wordElement('div','row',''), label=wordElement('label','',name);
      const box=document.createElement('input');
      box.type='checkbox';
      box.value=id;
      box.checked=session.decks.has(session.wanted) ? id===session.wanted :
        session.wanted!=='some' || !excluded.has(id);
      box.onchange=update;
      label.prepend(box);
      const only=wordElement('button','','Only');
      only.setAttribute('aria-label','Only '+name);
      only.onclick=()=>{
        for (const check of checks) check.checked=check===box;
        update();
      };
      checks.push(box);
      row.append(label,only);
      deckList.append(row);
    }
    deckSheet.querySelector('#all-decks').onclick=()=>{
      for (const check of checks) check.checked=true;
      update();
    };
    deckSheet.querySelector('#apply-decks').onclick=()=>{
      if (active!==session) return;
      excluded=new Set(checks.filter(box=>!box.checked).map(box=>box.value));
      setDeckOptions(session,excluded.size?'some':'');
      deckSheet.close();
      saveFilters();
      changePage(0);
    };
    update();
    panel.append(deckSheet);
    deckSheet.showModal();
    deckList.scrollTop=0;
  }
  deckSheet.onclose=()=>{
    deckSheet.remove();
    deckList.replaceChildren();
    deckSheet.querySelector('#apply-decks').onclick=deckSheet.querySelector('#all-decks').onclick=null;
  };
  deckSheet.querySelector('#cancel-decks').onclick=()=>deckSheet.close();
  deckSheet.onkeydown=e=>e.stopPropagation();
  deckBox.oninput=e=>{
    if (deckBox.value==='pick') e.stopPropagation();
    else active.wanted=deckBox.value;
  };
  deckBox.onchange=()=>{
    if (deckBox.value==='pick' && active?.decks) chooseDecks();
  };


  // Remember controls per language in this browser. Never persist search text,
  // card contents, grades or a copy of the word index.
  const prefsKey=lang=>'mgk-card-filters:v1:'+lang;
  const isLeechMode=()=>mode==='leech' || mode==='recovered';
  function savedFilters(lang) {
    try { return JSON.parse(localStorage.getItem(prefsKey(lang))) || {}; }
    catch { return {}; }
  }
  function saveFilters() {
    if (!active?.collection || !active.lang) return;
    const state={mode,sort,direction,leechLimit,group,checking,
      fails:numberInput('#fails',isLeechMode()?leechLimit:0), reviews:numberInput('#reviews',1),
      max:numberInput('#max',100), suspended:find('#suspended').checked};
    // An explicit deck route must not replace the filter for the whole Collection.
    const saved=active.path.split('/')[3] ? savedFilters(active.lang) : null;
    state.deck=saved ? saved.deck : active.wanted;
    state.excluded=saved ? saved.excluded : [...excluded];
    state.wordFilter=wordFilter.value;
    try { localStorage.setItem(prefsKey(active.lang),JSON.stringify(state)); }
    catch { /* Filters still work with browser storage disabled. */ }
  }
  function setMode(next) {
    mode=next;
    // A recovered card is never a To track candidate.
    wordFilter.querySelector('[value="suggest"]').disabled=mode==='recovered';
    if (mode==='recovered' && wordFilter.value==='suggest') wordFilter.value='';
    for (const btn of panel.querySelectorAll('[data-mode]')) btn.setAttribute('aria-pressed',String(mode===btn.dataset.mode));
    find('#fails').min=isLeechMode()?'1':'0';
  }
  function restoreFilters(state) {
    const valid=(key,value)=>Array.from(panel.querySelectorAll('[data-'+key+']')).some(el=>el.dataset[key]===value);
    const count=(n,min,fallback)=>Number.isSafeInteger(n) && n>=min ? n : fallback;
    excluded=new Set(Array.isArray(state.excluded)?state.excluded.filter(x=>typeof x==='string'):[]);
    // Removed filters (including No links) must not leave the list empty.
    wordFilter.value=['suggest','any'].includes(state.wordFilter) ? state.wordFilter : '';
    leechLimit=count(state.leechLimit,1,8);
    setMode(valid('mode',state.mode)?state.mode:'all');
    group=valid('group',state.group)?state.group:'mine';
    sort=valid('sort',state.sort)?state.sort:'no';
    direction=state.direction===1?1:-1;
    find('#fails').value=isLeechMode()?leechLimit:count(state.fails,0,0);
    find('#reviews').value=count(state.reviews,1,1);
    find('#max').value=Math.min(100,count(state.max,0,100));
    find('#suspended').checked=state.suspended===true;
    offset=wordOffset=0;
    more.setAttribute('aria-expanded','false');
  }
  find('#reset-filters').onclick=()=>{
    restoreFilters({});
    find('#search').value=find('#word-search').value='';
    const pathDeck=active.path.split('/')[3] || '';
    if (active.decks) setDeckOptions(active,pathDeck);
    else active.wanted=pathDeck;
    saveFilters();
    changePage(0);
  };

  function renderResults() {
    clearTimeout(renderTimer);
    const session = active;
    if (!dialog.open || !session?.collection || checking) return;
    find('tbody').inert=false;
    const q = normalize(find('#search').value.trim());
    const deck = find('#deck').value, suspended = find('#suspended').checked;
    const filter=session.tracked ? wordFilter.value : '';
    wordFilter.hidden=!session.tracked;
    wordFilter.classList.toggle('active',!!filter);
    deckBox.classList.toggle('active',!!deck);
    const minFails = numberInput('#fails', isLeechMode() ? leechLimit : 0);
    const minReviews = numberInput('#reviews', 1), maxPct = numberInput('#max', 100);
    find('#more-filters').classList.toggle('active',minFails!==(isLeechMode()?8:0) ||
      minReviews!==1 || maxPct!==100 || suspended);
    find('#guide').textContent = (mode === 'hard' ? 'Under 70% on the last 10 attempts, with at least 5 attempts. ' :
      mode === 'recovered' ? 'At least '+minFails+' lifetime misses, 9 or 10 passes out of 10 and all last 3 passed. ' :
      mode === 'leech' ? 'Leeches have at least ' + minFails + ' lifetime failures. Change Min fails to adjust. ' : '') +
      (filter==='suggest' ? (mode==='hard' ? 'Hard cards without a tracked word.' :
        'No tracked word. Up to 10 extra 7/10 cards with 20+ lifetime misses and a miss in the last 5.') :
        filter==='any' ? 'These cards have at least one tracked target or sentence word.' :
        session.lang==='ja' ? 'Select Track to choose a word, or the title to open the card.' :
        'Select a title to open the card. Use Back to return here.');
    for (const btn of panel.querySelectorAll('[data-sort]')) {
      const selected = btn.dataset.sort === sort;
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = btn.dataset.label + (selected ? (direction === 1 ? ' ↑' : ' ↓') : '');
      if (selected) btn.parentNode.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
      else btn.parentNode.removeAttribute('aria-sort');
    }
    let matches = (session.items || []).filter(r => (deck==='some' ? !excluded.has(r.meta.deck) : !deck || deck===r.meta.deck) &&
      (suspended || !r.meta.suspended) && r.no >= minFails && r.total >= minReviews && r.pct <= maxPct &&
      (mode !== 'hard' || r.info.level === 'hard') && (mode !== 'recovered' || recovered(r.info)) &&
      (!q || r.search.includes(q)) && matchesTracking(r,session.tracked,filter));
    if (filter==='suggest') matches=shortlist(matches);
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
      if (isLeechMode() && recovered(r.info)) {
        const mark=wordElement('span','recovered','✓ '+r.info.rate+'/10 · ');
        mark.title='Recovered · last three passed';
        sub.prepend(mark);
      }
      const words=cardStatus(r,session.tracked);
      if (r.meta.available!==false && words?.hits.size) {
        const labels=[], names=[];
        for (const [key,isTarget] of words.hits) {
          const [term,reading]=session.tracked?.get(key) || JSON.parse(key);
          const kind=r.kanji?.has(key)?'Kanji':isTarget?'Target':'Sentence';
          labels.push(kind+' · '+term+(reading?' '+reading:''));
          names.push(term);
        }
        const role=r.kanji?.size ? (r.kanji.size===names.length?'Kanji':'') :
          words.target && words.sentence ? '' : words.target ? 'Target' : 'Sentence';
        const tag=wordElement('span','tracking-tag easy','✓ '+names.join('、')+' · '+(role?role+' · ':''));
        sub.title=labels.join(' / ')+' · '+r.subtitle;
        sub.prepend(tag);
      } else if (suggestsTrack(r,words) && (filter==='suggest' || r.info.level==='hard')) {
        const hint=words.single?'Track '+words.single+'? · ':'Pick a word · ';
        const tag=wordElement('span','tracking-tag medium',(borderline(r)?'7/10 · ':'')+hint);
        tag.title='No tracked word on this card. Choose what caused the miss.';
        sub.prepend(tag);
      }
      const actions=document.createElement('div');
      actions.className='card-actions';
      actions.append(name);
      if (session.lang==='ja' && r.meta.available!==false) {
        const track=document.createElement('button');
        track.type='button';
        track.className='track-word';
        track.textContent=words?'Track '+words.hits.size:'Track';
        track.title=words?.hits.size ? sub.title : 'Choose a word or kanji from this card';
        track.setAttribute('aria-label','Track a word from '+r.title+(words?' · '+words.hits.size+' tracked':''));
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
    setMode(next);
    find('#fails').value = isLeechMode() ? leechLimit : 0;
    find('#max').value = 100;
    find('#reviews').value = 1;
    sort = mode === 'hard' ? 'ratio' : 'no';
    direction = mode === 'hard' ? 1 : -1;
    saveFilters();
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
    if (removal.open) cancelRemoval();
    tracking?.dialog.close();
    if (deckSheet.open) deckSheet.close();
    deckBox.disabled=true;
    endVisit();
    notice();
    clearTimeout(renderTimer);
    if (active?.collection) {
      if (active.channel) active.channel.dataset.stop = '1';
      active.cancel?.();
      active = null;
    }
    find('#refresh').disabled=false;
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
    if (dialog.open && active?.loading) return;
    const lang=selectedLanguage(), path=location.pathname, pathDeck=path.split('/')[3] || '';
    const prefs=dialog.open ? null : savedFilters(lang);
    const keepWords=lang==='ja' && (prefs ? !pathDeck && prefs.checking===true : checking);
    const wanted=prefs ? pathDeck || prefs.deck : find('#deck').value;
    closeFinder();
    setView(keepWords);
    find('#tracked').hidden=lang!=='ja';
    if (!dialog.open) {
      restoreFilters(prefs);
      if (lastDeck!==path) find('#search').value='';
      find('#rules').open=false;
      find('.list').scrollTop=0;
      const narrow=matchMedia('(max-width:680px),(max-height:500px)').matches;
      find('#search').autofocus=!narrow && !keepWords;
      find('#search').placeholder=narrow?'Search':'Search words, readings or card ID';
      dialog.showModal();
    }
    const session = active = {collection:true,loading:true,lang,path,wanted};
    find('#refresh').disabled=true;
    if (checking) showWords(); else renderResults();
    await load(session);
    if (session !== active || !dialog.open) return;
    session.loading=false;
    find('#refresh').disabled=false;
    if (session.items) {
      const decks=new Map(session.items.map(r=>[r.meta.deck,r.meta.name]));
      session.decks=new Map([...decks].sort((a,b)=>String(a[1]).localeCompare(String(b[1]))));
      lastDeck=session.path;
      setDeckOptions(session,session.wanted);
      enrichTitles(session);
    }
    if (checking) showWords(); else renderResults();
  }
  const more=find('#more-filters');
  more.onclick=()=>more.setAttribute('aria-expanded',String(more.getAttribute('aria-expanded')!=='true'));
  // Keep the overlay's taps out of Collection's page-level handlers.
  for (const event of ['pointerdown','pointerup','click']) finder.addEventListener(event,e=>e.stopPropagation());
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
    saveFilters();
    changePage(0);
  };
  find('.filters').addEventListener('input', e => {
    // Prevent taps on the previous results while the new query is pending.
    find('tbody').inert=true;
    if (isLeechMode()) leechLimit = numberInput('#fails', leechLimit);
    if (e.target.id!=='search') saveFilters();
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
    host.removeAttribute('data-detail');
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

  // A visit keeps the original results in memory. A direct link needs one
  // read-only snapshot, shared across card flips and subsequent details.
  function showDetail(view) {
    const id=String(view.id);
    if (!active) {
      active={detail:true,day:studyDay()};
      load(active);
    }
    const key='detail|'+id+'|'+view.deck+'|'+(active.error || (active.collection || active.cards ? 'ok' : 'wait'));
    if (key===lastKey && host.isConnected && host.parentNode===view.fields.previousElementSibling) return;
    let item;
    if (active.collection) {
      item=active.items.find(r=>r.id===id && r.meta.deck===String(view.deck)) ||
        active.fresh?.find(r=>r.id===id && r.meta.deck===String(view.deck));
      if (!item || item.meta.available===false) { detach(); return; }
    }
    const bar=detailBar(view.fields);
    if (host.parentNode!==bar) {
      detach();
      host.style.cssText='';
      host.setAttribute('data-detail','');
      bar.append(host);
    }
    lastKey=key;
    dismiss();
    if (item) draw(item.info || summary([id,0,0,0,null,''],[],0,studyDay()));
    else if (active.error) draw(null,'!','History unavailable. Sync and tap to retry.');
    else if (!active.cards) draw(null,'…','Reading saved reviews on this device.');
    else if (active.cards.has(id)) draw(summary(active.cards.get(id),[],0,active.day));
    else draw(null,'?','Card missing from the saved copy. Sync and tap to retry.');
  }

  // Refresh only the matching row after a live check or a confirmed save
  // from PopupExtended. This notification never writes to Migaku.
  document.addEventListener('mgk-detail-tracking',event=>{
    if (!visit || visit.session!==active) return;
    const view=detailCard();
    if (!view) return;
    try {
      const {id,deck,words}=JSON.parse(event.detail);
      if (view.id!==id || view.deck!==deck || !Array.isArray(words)) return;
      const item=active.items.find(r=>r.id===String(id) && r.meta.deck===String(deck));
      if (item) rememberPicker(active,item,words);
    } catch { /* Optional integration. */ }
  });

  function update() {
    queued = false;
    const visiting=checkVisit();
    const detail=detailCard();
    if (detail) {
      if (!visiting && active && !active.detail) reset();
      if (finder.parentNode && !visiting) finder.remove();
      showDetail(detail);
      return;
    }
    if (host.hasAttribute('data-detail')) detach();
    if (active?.detail) reset();
    if (visiting) return;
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
    if (active || host.parentNode || finder.parentNode || /^\/(study|collection|card)(\/|$)/.test(location.pathname)) schedule();
  }).observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['class']});
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', schedule);
  window.addEventListener('online', () => {
    // Retry a failed read once. Never reset a working session, an open
    // Collection search or a pending change to the user's tracked words.
    if (!active?.collection && ['sync','timeout'].includes(active?.error)) {
      reset();
      schedule();
    }
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) schedule(); });

  window.addEventListener('resize', () => { dismiss(); schedule(); });
  setInterval(() => {
    if (!document.hidden && (active || finder.parentNode || /^\/(study|collection|card)(\/|$)/.test(location.pathname))) schedule();
  }, 1500);
  schedule();

  /* sql.js 1.13.0, dist/sql-wasm.min.js and sql-wasm.wasm
  https://www.npmjs.com/package/sql.js/v/1.13.0
  Modified by final-cymbal on 2026-12-23 to share the worker-owned input buffer.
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
    return {offset:49066, digest:"22a032e0c0c3433fcb01483059520b37f93733979ff60b472349fd86da43f268", data:`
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
AA==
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
