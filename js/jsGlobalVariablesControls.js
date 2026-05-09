	var ChrEscape='\u0027';
	var strVowel='aeiouxzwAEIOUXZW';/***w am X r Z l***/
	var strVowelSmall='aeiouxzw';
	var strConsonant='kctdTDpbNyvLHsSmnrljgGJ';
	var strConsonantSpcl='mnrl';
	var strSazSpcl='h';
	var strSazSpclSymbols=':';
	var strSazSpclOther='C';
	var strDigit='0123456789|';
	var strUpperValid='BPV';
	var strSpclRplc='FQM';
	
	var param_Sureshu_Exist='n';
	var param_Unicode_Exist='n';
	var param_Unicode_SAZ='';
	var strReplace=new Array();
	var strReplaceSrc=new Array();
	var strReplaceTgt=new Array();
	
	var strEscReplaceSrc=new Array();
	var strEscReplaceTgt=new Array();
	strEscReplaceSrc[0]='\u0027';/***apostrophe***/
	strEscReplaceTgt[0]='\u00C3';/***Latin capital letter A with tilde for apostrophe***/
	
	
	strEscReplaceSrc[1]='\u003F';/****Latin capital letter A with graveC0 for ? *****/
	strEscReplaceTgt[1]='\u00C0';/****Latin capital letter A with graveC0 for ? *****/
	/**** /strEscReplaceSrc[2]='\u002B';/****Latin capital letter A with acuteC1 for + *****/
	/**** /strEscReplaceTgt[2]='\u00C1';/****Latin capital letter A with acuteC1 for + *****/
	/**** /strEscReplaceSrc[3]='\u002A';/****	Latin capital letter A with circumflexC2 for * *****/
	/**** /strEscReplaceTgt[3]='\u00C2';/****	Latin capital letter A with circumflexC2 for * *****/
	
	strReplace['\u0027']=['\u0027\u0027'];/***apostrophe***/
	strReplace['\u0057']=['\u0027\u0057'];/***W -- aposW**/
	strReplace['\u0058']=['\u0027\u0058'];/***X -- aposX**/
	strReplace['\u005A']=['\u0027\u005A'];/***Z -- aposZ**/

	strReplace['\u0077']=['\u0027\u0077'];/***w -- aposz**/
	strReplace['\u0078']=['\u0027\u0078'];/***x -- aposx**/
	strReplace['\u007A']=['\u0027\u007A'];/***z -- aposz**/	
	
	strReplace['\u0061\u0068\u003A']='\u0057';/**ah: - W***/
	strReplace['\u0052\u0052']='\u0058';/***rruu -- X**/
	strReplace['\u006C\u0052\u0052']='\u005A';/**lluu -- Z**/
	
	strReplace['\u0061\u004D']='\u0077';/**aM -- w***/
	strReplace['\u0052']='\u0078';/**rru -- x***/
	strReplace['\u006C\u0052']='\u007A';/**llu -- z***/

	strReplaceSrc[0]=/***'\ '';/**/['\u0027'];/***apostrophe***/
	strReplaceSrc[1]=['\u0057'];/***W -- aposW**/
	strReplaceSrc[2]=['\u0058'];/***X -- aposX**/
	strReplaceSrc[3]=['\u005A'];/***Z -- aposZ**/
	strReplaceSrc[4]=['\u0051'];/***Q -- aposQ**/

	strReplaceSrc[5]=['\u0077'];/***w -- aposz**/
	strReplaceSrc[6]=['\u0078'];/***x -- aposx**/
	strReplaceSrc[7]=['\u007A'];/***z -- aposz**/	

	strReplaceSrc[8]=['\u0046'];/***F -- aposF**/
	strReplaceSrc[9]=['\u007A'];/***Place Holder**/	
	
	strReplaceSrc[10]=['\u0048\u0041\u00C0'];/***naagu sabdu -- Q**/
	strReplaceSrc[11]=['\u0048\u0061\u0061\u00C0'];/***naagu sabdu -- Q**/
	
	strReplaceSrc[12]=['\u0061\u0068\u003A'];/**ah: - W***/
	strReplaceSrc[13]=['\u006C\u0052\u0052'];/**lluu -- Z**/	
	strReplaceSrc[14]=['\u0052\u0052'];/***rruu -- X**/
	
	strReplaceSrc[15]=['\u0061\u004D'];/**aM -- w***/
	strReplaceSrc[16]=['\u006C\u0052'];/**llu -- z***/		
	strReplaceSrc[17]=['\u0052'];/**rru -- x***/
	strReplaceSrc[18]=['\u004B'];/**K -- kSh***/
	strReplaceSrc[19]=['\u0059'];/**Y -- yy***/
	strReplaceSrc[20]=['\u0068\u003A'];/**F -- h:***/

	strReplaceTgt[0]=/***'\'\'';/**/['\u0027\u0027'];/***apostrophe***/
	strReplaceTgt[1]=['\u0027\u0057'];/***W -- aposW**/
	strReplaceTgt[2]=['\u0027\u0058'];/***X -- aposX**/
	strReplaceTgt[3]=['\u0027\u005A'];/***Z -- aposZ**/
	strReplaceTgt[4]='\u0027\u0051';/**Q -- aposQ***/
	
	strReplaceTgt[5]=['\u0027\u0077'];/***w -- aposz**/
	strReplaceTgt[6]=['\u0027\u0078'];/***x -- aposx**/
	strReplaceTgt[7]=['\u0027\u007A'];/***z -- aposz**/	
	
	strReplaceTgt[8]=['\u0027\u0046'];/***z -- aposz**/	
	strReplaceTgt[9]=['\u007A'];/***Place Holder**/	
	
	strReplaceTgt[10]='\u0051\u003F';/**naagu sabdu -- Q***/
	strReplaceTgt[11]='\u0051\u003F';/**naagu sabdu -- Q***/
	
	strReplaceTgt[12]='\u0057';/**ah: - W***/
	strReplaceTgt[13]='\u005A';/**lluu -- Z**/	
	strReplaceTgt[14]='\u0058';/***rruu -- X**/
	
	strReplaceTgt[15]='\u0077';/**aM -- w***/
	strReplaceTgt[16]='\u007A';/**llu -- z***/		
	strReplaceTgt[17]='\u0078';/**rru -- x***/
	strReplaceTgt[18]='\u006B\u0053\u0068';/**K -- kSh***/
	strReplaceTgt[19]='\u0079\u0079';/**Y -- y***/
	strReplaceTgt[20]='\u0046';/**F -- h:***/
	
	/*** /alert('Loaded' + 'Tgt=' + strReplaceTgt.length + ' wait= ' + strReplace.length + ' strReplaceSrc=' + strReplaceSrc.length);/***/
	var strSAZConsonantFive4s='\uA892\uA893\uA894\uA895\uA897\uA898\uA899\uA89A\uA89C\uA89D\uA89E\uA89F\uA8A1\uA8A2\uA8A3\uA8A4\uA8A6\uA8A7\uA8A8\uA8A9';
	var strSAZConsonantSpcl='\uA8A5\uA8AA\uA8AC\uA8AD';
	var strSAZConsonantOther='\uA896\uA89B\uA8A0\uA8AB\uA8AE\uA8AF\uA8B0\uA8B1\uA8B2\uA8B3';
	var strSAZVowelMinus1='\uA8B5\uA8B6\uA8B7\uA8B8\uA8B9\uA8BA\uA8BB\uA8BC\uA8BD\uA8BE\uA8BF\uA8C0\uA8C1\uA8C2\uA8C3';
	var strSAZDigit='\uA880\uA881\uA8D0\uA8D1\uA8D2\uA8D3\uA8D4\uA8D5\uA8D6\uA8D7\uA8D8\uA8D9';
	var strSAZVowel='\uA882\uA883\uA884\uA885\uA886\uA887\uA888\uA889\uA88A\uA88B\uA88C\uA88D\uA88F\uA890\uA891\uA88E';
	var strSAZspecial='\uA8B4';
	var strSAZVirma='\uA8C4';
	var strSAZTamilNa='\uA8A5';
	var strSAZAllLetters='\uA892\uA893\uA894\uA895\uA897\uA898\uA899\uA89A\uA89C\uA89D\uA89E\uA89F\uA8A1\uA8A2\uA8A3\uA8A4\uA8A6\uA8A7\uA8A8\uA8A9\uA8A5\uA8AA\uA8AC\uA8AD\uA896\uA89B\uA8A0\uA8AB\uA8AE\uA8AF\uA8B0\uA8B1\uA8B2\uA8B3\uA8B5\uA8B6\uA8B7\uA8B8\uA8B9\uA8BE\uA8BF\uA8C0\uA8C1\uA8C2\uA8C3\uA882\uA883\uA884\uA885\uA886\uA887\uA88C\uA88D\uA88F\uA890\uA891\uA88E\uA8B4\uA8C4';
	var strSAZAllConsonants='\uA892\uA893\uA894\uA895\uA897\uA898\uA899\uA89A\uA89C\uA89D\uA89E\uA89F\uA8A1\uA8A2\uA8A3\uA8A4\uA8A6\uA8A7\uA8A8\uA8A9\uA8A5\uA8AA\uA8AC\uA8AD\uA896\uA89B\uA8A0\uA8AB\uA8AE\uA8AF\uA8B0\uA8B1\uA8B2\uA8B3'
	var strSAZConsonantdha='\uA8A1\uA8A2\uA8A3\uA8A4';

	var flgAddRow=0;
	var flgNewAkshar=1;
	var flgVowelCame=0;
	var flgConsonantCame=0;
	var flgConsonantSpcl=0;	
	
	/***** /Font's variables/******/
	var prmLabelFonts='sourashtra';
	var prmLabelLatinFonts='arial';
	var prmHiddenFonts='arial';
	var prmTxtFonts='arial';
	var prmTxtSAZFonts='sourashtra';
	var prmComboFonts='arial';
	var prmBttnFonts='arial';
	var prmBttnSAZFonts='sourashtra';
	var prmMnLaFonts='arial';
	var prmMnSAZFonts='sourashtra';
	var prmMnOthrFonts='latha';	
	
	var prmFontSourashtraInstalled='N';
	var prmFontSureshuInstalled='N';
	var prmFontBeginning='N';
	
	var lblPageTitle='\u004C\u0061\u006B\u0073\u0068\u006D\u0061\u006E\u0061\u0061\u0063\u0063\u0068\u0061\u0061\u0072\u0079\u0061\u0061\u0020\u002D\u0020\u0053\u006F\u0075\u0072\u0061\u0073\u0068\u0074\u0072\u0061\u0020\u0055\u006E\u0069\u0063\u006F\u0064\u0065\u0020\u0043\u006F\u006E\u0076\u0065\u0072\u0074\u0065\u0072';
	var lblButtonClickInstruction='\u0043\u006C\u0069\u0063\u006B\u0020\u0074\u0068\u0065\u0020\u0061\u0072\u0072\u006F\u0077\u0073\u0020\u0074\u006F\u0020\u0063\u006F\u006E\u0076\u0065\u0072\u0074';
	var lblSpecialInstructionPrefix='\u0046\u006F\u0072\u0020\u0062\u0065\u0074\u0074\u0065\u0072\u0020\u0076\u0069\u0065\u0077\u0020\u0044\u006F\u0077\u006E\u006C\u006F\u0061\u0064\u0020\u002D\u0020';
	var lblSpecialInstructionDefault='';
	var lblSpecialInstructionBroswer='<a href="http://www.mozilla.com/en-US/firefox/" target="_blank">Firefox Browser</a>';
	var lblSpecialInstructionUnicodeFont='<a href="http://www.sourashtra.info/fonts/sourashtra.otf" target="_blank">Sourashtra Unicode Font</a>';
	var lblSpecialInstructionSureshuFont='<a href="http://www.sourashtra.info/fonts/SURESHu.ttf" target="_blank">Sureshu Font</a>';
	var lblMainHeading='';
	var lblLatinHeading='';
	var lblSourashtraHeading='';
	var lblButtonFromLatin='';
	var lblButtonFromSourashtra='';
	var lblButtonBold='';
	var lblButtonItalic='';
	var lblButtonUnderline='';
	var lblButtonReset='';
	var lblButtonLipiBendu='';	
	var lblimgConvertFromRoman='Right.bmp';
	var lblimgConvertFromSAZ='Left.bmp';
	var lblButtonHelp='';
	
	/*********** / alert('Global Variable Control');/*********/		