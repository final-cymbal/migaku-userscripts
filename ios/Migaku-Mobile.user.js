// ==UserScript==
// @name         Migaku Mobile
// @namespace    local.migaku.mobile
// @version      2.0.4
// @description  Keep Migaku in its dark palette independently of the phone’s appearance.
// @license      GPL-3.0
// @match        https://study.migaku.com/*
// @noframes
// @run-at       document-start
// @grant        none
// @icon         data:image/x-icon;base64,AAABAAMAMDAAAAEAIACoJQAANgAAACAgAAABACAAqBAAAN4lAAAQEAAAAQAgAGgEAACGNgAAKAAAADAAAABgAAAAAQAgAAAAAAAAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAAVoAABNaAAA2WgAAXloAAIBZAACXWQAAo1kAAKNZAACWWgAAfloAAFxaAAA0WgAAEloAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABBaAABHWQAAkFgAAMhXAADqWQAA+VwEBP5gCgr/Yw4O/2MODv9gCgr/XAMD/lkAAPlXAADpWAAAx1kAAItaAABDWgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAATWgAAY1gAAMJYAAD1YAkJ/3ctLf+WXV3/tIqL/8mrrP/Wv8D/28fI/9vHyP/Wv8D/yKqr/7OJiv+VW1z/dior/18ICf9YAAD0WQAAvloAAF1aAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAABVoAAExZAADBWQEB+mwcHP+cZmf+0LW4//Dm6f/9+/3////////////////////////////////////////////9+vz/7+Xo/86ytP+aYmP/axoa/1gAAPlZAAC8WgAAR1oAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAVWgAAi1gAAPBnFBT/o3Bx/uPS1f78+vz+//7///78///++////fv///37///9+////fv///37///9+////fv///37///++////vz////+///8+fz/4M7S/59qbP9lEhL/WAAA7loAAIVaAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACZaAAC1XAMD/YRBQf/VvcD+/Pn8///8///9+v///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f///fn///35///9+f////z///v3+//St7z/gTw9/1sCAvxaAACuWgAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAALVkAAMdXAAD/fDU1/+vf4v///P///fj///z4///8+P///Pj///z4///8+P///Pj///34///9+P///Pj///z4///8+P///Pj///z4///9+P///Pj///z4///8+P///Pj///34/////P//59bc/3csLf9XAAD/WQAAv1oAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAAkWQAAxWALC/9rGxv/Yw8P/8morf/++f///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///89v///Pb///z2///++f//wp6j/2ELDP9uFB//YAcL/1kAAL5aAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAABNZAACwXQcG/66Agv/Unr3/Zw0W/4E8Pv/y5u///Pb///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///79f//+/X///v1///89f//+/X///v1///79f//+/X///z2///u4On/ejIz/2wTHf/ag8X/qlJ7/1wDBP9ZAACnWgAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwAAAloAAIJZAAD9nGhn//nY9f/+r/7/m0Nl/18JCf/Tt7///ff///v0///79P//+/P///v0///79P//+/P///vz///78///+/T///v0///79P//+/T///v0///79P//+/P///v0///78///+/T///33///LrLP/XAUF/6RNc///rP//9qLy/5c/X/9ZAAD7WgAAeFkAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWgAAQlgAAOt/Ozr/7dfk//+4////rP//w22i/1oAAf+4jpX//fb///ry///68v//+vL///ry///78v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///ry///68v//+vL///32//+vgYf/XAED/8x2sP//rf///6z//+qV3/96IjL/WAAA5loAADoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAANWQAAtGMQEP/PtLb//87///+p////rf//0Hq2/1wBA/+ufob//PX///rx///68f//+vH///rx///68f//+vH///rx///78v//+/P///vz///78v//+vH///rx///68f//+vH///rx///68f//+vH///zz//+lcXj/XgMG/9iCwv//rP///6r///+s///KdK3/YQgM/1kAAKxaAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAABTWAAA9ppkY//85Pr//6////+q////rf//w22i/1sAAf+3jJb//PP///nv///57///+e////nv///57///+/L///ju/P/s3Or/4szZ/+LM2f/t3Ov/+e78//vy///57///+e////nv///57///+e////zz//+vgIj/WwEC/8t1r///rf///6r///+q///6pvf/kztZ/1gAAPNaAABLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAlZAACxZhQU/9vFx///y////6n///+q///+qf3/mkNk/18KCf/StMH/+/H///nu///57v//+e7///rv///36/r/0rPA/5hdZP90Jyr/ZxMV/2cTFf91KCv/mmBn/9S3xP/47Pv/+u////nu///57v//+e7///vx///KqLT/XAUF/6NLcP//q////6r///+q////rP//1X++/2MKD/9ZAACoWgAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAADZXAADskFVU//vp+f//sv///6r///+t///XgsL/Zg0U/4E7P//v3/D/+e3///js///47P//+e7///Dg8P+mcXr/Yw4P/14ICf96MDT/kFBX/49QVv95LjL/XgcI/2QQEf+pdn//8eHx//nu///47P//+O3///nu///r2er/eTA0/2sSG//eicz//63///+q////qv//+aT2/4oyS/9XAADnWgAALgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHlcBAT/xKWk///e////rP///6z//+CKzv98JDb/YAwN/8ahrv/67v//+Ov///jr///47P//8uL0/5xja/9aAwT/fzc8/8qmtf/u3fD/9+n9//bp/f/u3O7/yKOx/3wzOP9aAwP/oGhw//Tk9//47P//+Ov///jr///57f//vpWh/10ICP+CKj//5I7V//+s////rP///67//75om/9bAQL/WgAAbwAAAAAAAAAAAAAAAAAAAAAAAAAAWgAACFkAALVoFhb/1r6///Cz5//gidD/s1uJ/28WIf9eCQn/rXuH//Xn+v/46v//9+r///fq///46///tomV/1sFBf+JRk3/59Hj//rt///46///9+r///fq///46///+u3//+TN3/+FQEb/XQYH/7uQnf/46///9+r///fp///46v//9OT4/6Vvef9cBgb/cxon/7dgkP/ijNL/8Jvo/9J7uf9lCxH/WQAArFoAAAQAAAAAAAAAAAAAAAAAAAAAWgAAHloAAN1bAwP/axob/3AYIf9kCQ//WgEB/3EjJv+6j53/9OT4//fp///36P//9+j///jp///w3fP/fjg9/28hJP/exNb/+ev///fo///36P//9+j///fo///36P//9+j///ns///avtD/bBse/4I9Q//x4Pb/9+n///fo///36P//+On///Lh9v+1hpT/bh8i/1oBAf9lChD/cBUi/2oQGv9bAgP/WgAA1loAABgAAAAAAAAAAAAAAAAAAAAAWgAAOlkAAPJ5MDD/i0tN/oQ/Rf+TVV7/toiW/+PK3//36P7/9+f///bn///25///9+j///Tk+//04/r/yaO0/8+svv/36P//9uf///bn///25///9uf///bn///25///9uf///bn///25/7/zKi5/8qmt//04/r/9OT7//fo///25///9uf///fn///36P7/4Mbb/7SFk/+SUlv/hT9G/4pIT/91KS3/WQAA7VoAADIAAAAAAAAAAAAAAAAAAAAAWgAAVFgAAPyugYH/+/b+/vLg+P715f3/+On///fo///25v//9ub///bm///36P//3cLW/5FRWv+eZG7/69bq//nq///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+er//+nS5v+aXmj/lFVe/+HH3P/36P//9ub///bm///25v//9+j///jp///15f3/8uD4//Tj/P+fZXD/WAAA+VoAAEoAAAAAAAAAAAAAAAAAAAAAWgAAZVkAAP9zJyb/2L7H//jp///25v//9ub///bm///25v//9ub///bn///z4vr/klRd/1YAAP9ZAQH/rHmG//fo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//9+f//6ZwfP9YAAD/VgAA/5ldZ//05Pz/9ub///bm///25v//9ub///bm///25v//+On//8ehsv9pFhj/WQAA/VoAAFwAAAAAAAAAAAAAAAAAAAAAWgAAbVoAAP9YAAD/eC4z/9zA1P/46f//9ub///bm///25v//9ub///fo///hyN3/axwf/1kAAP9YAAD/gDk//+/c9P/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///7Njv/3kwNf9XAAD/WQAA/3AiJv/lzuT/9+j///bm///25v//9ub///bm///46f//0a/B/24fIv9ZAAD/WgAA/1oAAGIAAAAAAAAAAAAAAAAAAAAAWgAAbF0EAP+DOAD/XwoA/4E6Qf/jyt//+On///bm///25v//9ub///jp///kzd3/fjg5/1oAAP9YAAD/cyUp/+nS6f/35///9ub///bm///25v//9ub///bm///25v//9ub///bm///35///69fs/5heYf9lERH/WQAA/2cUFv/cwNT/+Oj///bm///25v//9ub///jp///avND/dSkt/2UIDP+KITD/XAEC/1oAAGEAAAAAAAAAAAAAAAAAAAAAWgAAYVsBAP+8hgD/q2kH/1oBA/+LSVD/6dPp//fo///25v//9ub///jr/////v//4dHR/2wcHP9XAAD/eS80/+zY7//35///9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/P+//38/P+sf3//WAAA/2saHf/hx93/9+j///bm///25v//+On//+HH3P99Njv/XgMF/7tCYP+5QV//WQAA/FoAAFcAAAAAAAAAAAAAAAAAAAAAWgAATFgAAPmyeQD/+b4o/5wvPv9ZAQL/llhi/+7a8P/35///9ub///jq/////P//1r/A/2UTE/9WAAD/mV5o//Xl/v/25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+/L///bx8v+cZmb/VQAA/4ZCSf/w3fX/9+f///bm///46P//59Dm/4dDS/9bAQL/rDhS//1wo/+qN1D/WAAA9loAAEMAAAAAAAAAAAAAAAAAAAAAWgAAMVcAAO2ZWAD//8wf//JxjP+RJTf/WgMD/6FpdP/y4Pb/9+f///bm///56///y6i4/28fI/96LzT/2rzQ//jo///25v//9ub///bm///25v//9ub///bm///25v//9ub///bm///25v//+On//9/G2P97MTb/cSIm/8youv/46P//9ub///fo///t2O7/klJb/1oBAv+gMEb/+Gye//5wo/+TJzn/VwAA51oAACkAAAAAAAAAAAAAAAAAAAAAWwAAFlcAANJ+MgD/9csN//+Hh/7sY5T/hh4s/1wGB/+seYb/9OT6//fn///25v//9eX9/+LJ3v/mz+T/9+f///bm///25v//9ub///bm///25v//9+f///bn///25v//9ub///bm///25v//9ub///bm/v/lzeP/48rf//bm/f/25v//9+f///De9P+cYm3/WQID/5UoO//0aZr//3Gm//JomP95FR//WAAAyloAABEAAAAAAAAAAAAAAAAAAAAAWwAAA1kAAKRmEQD/3rQB//+eZf7/cKn/5V+L/3wXIv9fCwz/t4qY//bm/f/25///9ub///fo///36P//9ub///bm///25v//9ub///bm///36P//8d/2//Ph+P/35///9ub///bm///25v//9ub///bm///36P//9+j///bm///35///9OL5/6hzf/9bBQX/iiAw/+9llf//cab//3Km/9lXf/9jBgn/WQAAmlwAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAGJZAAD9tH0A//+8Of7/cqL//3Gm/91Zg/9zERn/YxET/8KZqf/35///9ub///bl///25f//9uX///bl///25f//9uX///jo///iyN7/kE9X/5ldZ//q0+r/+Oj///bl///25f//9uX///bm///25v//9ub///fm///25f3/s4OR/14JCv9/Gib/6GGO//9xpv//cKT//3Gm/605U/9ZAAD7WgAAWgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAACRYAADegTYA//TGEv//g4r//2+m//9xpv/TU3n/awwS/2kZHP/Morn/+d////fd///33f//993///fd///33f//+d///+C+2f+BOkH/WAAA/1kBAv+QTln/6cnn//nf///33f//993///fd///33f//993///je//+/j6P/YQ4Q/3YTHf/gXIb//3Gm//9wpP//caX/8WeX/3sXIv9YAADYWgAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFsAAAJZAACUXwcA/8mXAP//qlX//2+l//9wpP//caX/yUxv/2UIDP9wICf/16TI//rS///40P//+ND///jQ///60v//36/V/38zPv9cAwT/ojFH/5YpPP9ZAQL/i0JP/+e64v/60v//+ND///nQ///50P//+tL//8qUtP9nFRj/bg4U/9dVff//cqb//3Ck//9wpP//cqb/wUZn/10CA/9aAACLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABaAAA2WAAA6YQ6AP/zwBr//4CP/v9vpv//cKT//nCk/75EZP9gBQf/eSg0/+Cl1v/8xf//+sP///zF///cn87/eio1/1wDBP+sOFL/+m6g//Rpmv+cLUL/WgIC/4g7S//mrN///MX///rD///8xf//1ZfD/24bIv9nCQ7/zU5z//9xpv//cKT//3Ck//9xpf/xZ5f/fxkl/1gAAOVaAAAxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABcAAADWgAAmVwDAP+2fgD//65L//9xo///cKT//3Cl//xvo/+zPFj/XAME/4Mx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ADtWAACYYgwM3HkwMPiUWVr/qXp7/7SKi/+ziov/qXl6/5NYWf94Ly/4YQwM2lYAAJVWAAA4WwAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAAB9XAACSaBYW7ZlhY//Rtrn/8ejr//36/f///////////////////////fr9//Dn6v/PtLf/mF5g/2cUFetWAACOWAAAHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAA7XgYGyYpKSv/XwMP//Pj7///9///++////fr///36///9+v///fr///36///9+v///vv////9///79/v/1bzB/4hGSP9dBQXGWQAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWQAAQ1gAANxvIiL/5NPX///8///9+P///Pf///z3///89////Pf///z3///89////Pf///z3///89////Pf///34/////f//4MzR/2wdHv9ZAADZWAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAADFfCgnXomZv/4AvPP+vgof//ff///z1///89f///PX///z1///89f///PX///v1///89f///PX///z1///89f///PX///z2//+qe37/hCtB/6FJbv9eBQfTWAAALQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABZAAARWQAAtZxjZv/7xfn/vWaZ/4A6Pf/y5vL/+/T///vz///78///+/P///vz///78///+/P///vz///78///+/P///vz///79P//8OPu/300OP/DbKP/+qb3/5hAYf9YAACwWQAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFYAAG56NDP868Pg//+x///XgMD/dykv/+nX5P/78///+vH///rx///68v///PT///31///99f///PT///ry///68f//+vH///vz///l0t7/diYs/9yGyP//rv//6ZTd/3cfLvpWAABoAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAbXgcH0cCYnv//wP///6z//8pzrf96MDT/7d3r//rw///57///+/H///Xo9//XvMn/vZWe/72Vn//Yvcr/9en3//vx///57///+vD//+rY5/94KzH/z3m1//+t////rP//vGWX/1wDBc1YAAAYAAAAAAAAAAAAAAAAAAAAAFUAAGF9ODb88s7r//+u///6pvf/kztZ/5lgZv/47P7/+e3///rv///iy9r/klRa/3MlKP+AOT7/gDk+/3MlKP+UV13/483c//rv///57f//9+r8/5NXXf+YQGH/+6j5//+s///wm+f/eiEx+1UAAFoAAAAAAAAAAAAAAABZAAAEWAAAqap7fP//yv//8Jno/6hPeP91Jiz/27/P//nt///57P//5c/h/4E7QP+MS1H/2b3O//Hh9f/x4fT/2LvL/4pHTv+DPUL/59Lk//ns///57f//1rnI/3MiKP+sVH//8pzr//+r//+mT3b/VwAAo1kAAAMAAAAAAAAAAFoAABpaAADYfzg6/5RCWv97IjP/fTM5/8+tvf/46v//9+n///ru//+te4b/hkFH/+vX6v/57P//9+n///fp///57P//6dTn/4M9Q/+xgIz/++7///fp///46v//yqe2/3swNv98JDT/lTta/30kN/9aAADTWgAAFgAAAAAAAAAAVgAAM2cVFe+kcXT/qHR//8CXp//o0uj/+On///fn///y4ff/2r3R/9W2yf/iyNz/+Oj///bn///25///9uf///bn///46P//4Mba/9W1yP/bvtL/8+L5//fn///46f//59Dm/76VpP+nc3//oGhy/2UQEuxXAAAuAAAAAAAAAABYAABHYw4O+Minrf/67f//+er///fn///25v//+On//72Sov9lEBL/p3F8//fn/v/25v//9ub///bm///25v//9ub///bm///25v3/omp1/2YRE//BmKj/+On///bm///36P//+er///nr//+7j57/YAkK9lgAAEEAAAAAAAAAAFkAAE5dBAD7cCEf/86svv/46f//9ub///bm///15P3/kVJa/1UAAP92KzD/69Xs//fn///25v//9ub///bm///25v//9+f//+rU6/94LTH/VQAA/5JTXP/15f3/9ub///bm///46P//xZ+v/20XG/9eAgP5WQAASAAAAAAAAAAAVAAASXUlAPmeWQH/dyks/9e5zP/46f//9ub///nv///Os7T/ZBAQ/3IlKf/p0+r/9+f///bm///25v//9ub///bm///25v//9un6/8yxsf9mExL/jUxV//Xk/P/25v//+On//8+tv/9zICX/pjNL/3QSGvdUAABDAAAAAAAAAABUAAA2cB8A8eOoHP+fNTn/fDI4/9/F2f/46P//+u///9vEyv9lERH/lVdg//Tj+//25v//9ub///bm///25v//9ub///bm///67///1Lq+/2cVFf+ygpD/+On///jp///Yus3/dygt/6o1Tv/jXon/bQ0T7lQAADEAAAAAAAAAAFYAAB1iDADc1ZwS//Z8gv+SJDj/hD9G/+bP5P/46f//69bt/8GYqP/jyuD/9+f///bm///25v//+Oj///fo///25v//9ub///fn///hx93/wZip/+3Z8P/46v//4Mba/30zOf+dLEH/+m2g/9FSd/9gBAbXVgAAGAAAAAAAAAAAWQAABlgAALCwcwP//5lw/+5jl/+IHi3/jk5W/+zX7P/46f//+Or///fo///25v//9ub///fo///fw9j/4sjd//jo///25v//9ub///fo///56v//+On//+fP5f+FQEf/kSQ2//Npmf//cqf/rDhS/1gAAKpZAAAEAAAAAAAAAAAAAAAAVQAAaoI4AP71qT///3Ol/+dgjf9/GSX/mFxn//HX8//44P//99////ff///54v//0KrB/3QmKv96LzX/2LbN//ni///33///99////jh///t0e3/j05X/4ceLP/uZZT//3Km//Nomf9+GSX9VQAAZAAAAAAAAAAAAAAAAAAAAABXAAAiYAoA2ciLEf//h4f//3Co/99bhf94Fh//pGN5//bJ+P/6zv//+s///86Yuv90ISj/pDFI/5wrQP94Jy//1qLI//vP///6zv//88b0/5pWaf9/GST/52CM//9xpv//cqf/xEhq/18DBdZYAAAeAAAAAAAAAAAAAAAAAAAAAAAAAABWAACBgTcA//GgRP//c6L//3Gm/9ZUe/9zFBz/smiM//q5/P/LhbX/cxsk/6w3Uf/6bqH/92yd/6MwR/92ISz/1I/B//m3+v+nXHv/eBUf/95ahP//cab//3Gl/+9mlf9+GST/VgAAewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFoAAHJaAgD/qGQJ//yRcP//b6b//3Gm/8tNcP9zFR//m0Zo/3MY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
// @homepageURL  https://github.com/final-cymbal/migaku-userscripts
// @updateURL    https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.meta.js
// @downloadURL  https://raw.githubusercontent.com/final-cymbal/migaku-userscripts/main/Migaku-Mobile.user.js
// ==/UserScript==

// Migaku Mobile. Copyright (C) 2026 final-cymbal contributors.
// Distributed under the GNU General Public License, version 3, without warranty.
// The full license follows the code. Bundled libraries retain their own notices.
// Source and build instructions: https://github.com/final-cymbal/migaku-userscripts

(() => {
  'use strict';
  if (location.origin !== 'https://study.migaku.com' || window.top !== window) return;
  if (!/iPhone|iPad|iPod/i.test(navigator.userAgent) &&
      !(navigator.maxTouchPoints > 1 || matchMedia('(pointer: coarse)').matches)) return;

  // Keep the OS appearance signal out of the web app's Auto theme handler.
  // Leave pointer, size, reduced motion and every other media query alone.
  const media = window.matchMedia.bind(window);
  const original = media('(prefers-color-scheme: dark)');
  try {
    window.matchMedia = query => {
      const match = /^\s*\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)\s*$/i.exec(query);
      return media(match ? (match[1].toLowerCase() === 'dark' ? 'not all' : 'all') : query);
    };
  } catch { /* The CSS and root theme still work in an isolated userscript world. */ }

  // Safari uses a light browser canvas. The actual colours come from
  // Migaku's own dark token set, regardless of the account's theme setting.
  const style = document.createElement('style');
  style.id = 'mgk-mobile-palette';
  style.textContent = `
    html[data-mgk-mobile="dark"],html[data-mgk-mobile="dark"] :is(body,#app,main.MIGAKU-SRS) {
      color-scheme:only light!important; color:var(--primary-text,#f7f6ff)!important;
      background-color:var(--background,#0d0826)!important;
      -webkit-text-fill-color:currentColor!important;
      visibility:visible!important;opacity:1!important;filter:none!important;
      -webkit-filter:none!important;content-visibility:visible!important
    }
    html[data-mgk-mobile="dark"] :is(.StudyCard,.CourseStudyCard__card) {
      background-color:var(--background-elevation-1,#202046)!important;
      color:var(--primary-text,#f7f6ff)!important;
    }
    html[data-mgk-mobile="dark"][data-mgk-display-repair]:not([hidden]),
    html[data-mgk-mobile="dark"] [data-mgk-display-repair]:not([hidden]) { display:block!important }
  `;
  const meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'only light';
  const lock = document.createElement('meta');
  lock.name = 'darkreader-lock';

  function pin() {
    const html = document.documentElement;
    if (!html) return;
    if (html.dataset.mgkTheme !== 'dark') html.dataset.mgkTheme = 'dark';
    if (html.dataset.mgkMobile !== 'dark') html.dataset.mgkMobile = 'dark';
    const head = document.head;
    if (!head) return;
    if (!head.querySelector('meta[name="darkreader-lock"]')) head.prepend(lock);
    if (!head.querySelector('meta[name="color-scheme"]')) head.prepend(meta);
    for (const tag of head.querySelectorAll('meta[name="color-scheme"]')) {
      if (tag.content !== 'only light') tag.content = 'only light';
    }
    if (!style.isConnected) head.append(style);
  }
  function recover() {
    pin();
    const main = document.querySelector('#app main.MIGAKU-SRS');
    if (!main?.childElementCount) return;
    // Let Migaku take back its flex/grid layout after a temporary blank page.
    // Remove old overrides before measuring, then apply repairs in one batch.
    const roots = [document.documentElement,document.body,document.getElementById('app'),main];
    for (const node of roots) node.removeAttribute('data-mgk-display-repair');
    const blank = roots.filter(node => !node.hidden && getComputedStyle(node).display === 'none');
    for (const node of blank) node.setAttribute('data-mgk-display-repair','');
  }
  const boot = new MutationObserver(init);
  function init() {
    pin();
    if (!document.head) return;
    boot.disconnect();
    new MutationObserver(pin).observe(document.documentElement,
      {attributes:true,attributeFilter:['data-mgk-theme','data-mgk-mobile']});
    new MutationObserver(pin).observe(document.head,
      {childList:true,subtree:true,attributes:true,attributeFilter:['content']});
  }
  boot.observe(document,{subtree:true,childList:true});
  init();
  let retry;
  const refresh = () => {
    recover();
    clearTimeout(retry);
    retry = setTimeout(recover,350);
  };
  window.addEventListener('online',refresh);
  window.addEventListener('offline',refresh);
  original.addEventListener?.('change',refresh);
  window.addEventListener('pageshow',refresh);
  window.addEventListener('load',refresh);
  document.addEventListener('visibilitychange',() => { if (!document.hidden) refresh(); });
  for (const delay of [100,1200,4000]) setTimeout(recover,delay);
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
