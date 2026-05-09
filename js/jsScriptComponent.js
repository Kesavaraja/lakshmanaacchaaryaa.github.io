	function drawHeading()
	{
		var browserName=BrowserDetect.browser;		
		document.write('<tr  id="trEntireHeading">');
		document.write('<td colspan="5" id="scriptTableHeading">' + '<label id="lblMainHeading">' + lblMainHeading + '</label>' + '</td>');
		document.write('</tr>');
	}
	function drawFooter()
	{
		var browserName=BrowserDetect.browser;		
		if(browserName == 'Firefox' && prmFontSureshuInstalled == 'Y' && prmFontSourashtraInstalled == 'Y' )
		{
			document.write('<tr  id="trSpecialHeading">');
			document.write('<td colspan="5" id="scriptTableSpecialHeading">');		
			document.write('<marquee behavior="slide" direction="alternate" ONMOUSEOVER="this.stop();" ONMOUSEOUT="this.start();">');
			document.write(lblSpecialInstructionDefault);
			document.write('</marquee>');			
			document.write('</td>');
			document.write('</tr>');		
		}
		else
		{
			document.write('<marquee behavior="slide" direction="alternate" ONMOUSEOVER="this.stop();" ONMOUSEOUT="this.start();">');
			document.write(lblSpecialInstructionPrefix);
			if( browserName != 'Firefox') 
			{
				document.write(' ' + lblSpecialInstructionBroswer);
			}
			if(prmFontSourashtraInstalled == 'N')
			{
				document.write(' ' + lblSpecialInstructionUnicodeFont);	
			}
			if(prmFontSureshuInstalled == 'N')
			{
				document.write(' ' + lblSpecialInstructionSureshuFont);
			}
			document.write('</marquee>');
			document.write('</td>');
			document.write('</tr>');		
		}
	}
	function drawControls()
	{
		var browserName=BrowserDetect.browser;
		/**** /document.write('<tr id="trScriptConvertControl">');
		document.write('<td  class="clsScriptConvertControlFiller" id="ScriptConvertControlLeft"></td>');
		document.write('<td  class="clsScriptConvertControlImg" id="ScriptConvertControlImgFromLatin"><img src="../image/Right.JPG" id="imgConvertFromRoman" onclick="convertFromRoman()"/></td>');
		document.write('<td  class="clsScriptConvertControlBetweenFiller" id="ScriptConvertControlBetween1"></td>');
		document.write('<td  class="clsScriptConvertControlImg" id="ScriptConvertControlImgFromSourashtra"><img src="../image/Left.JPG" id="imgConvertFromSAZ" title="ConvertTo" onClick="convertFromSAZ()"></td>');
		document.write('<td  class="clsScriptConvertControlFiller" id="ScriptConvertControlRight"></td>');
		document.write('</tr>');/****/
		/****/document.write('<tr id="trScriptControl">');
		document.write('<td colspan="3" id="tdControl">');
		document.write('<input type="button" value="' + lblButtonBold + '" id="fontBoldSelection" title="&#x0042;&#x006F;&#x006C;&#x0064;" onClick="scriptChangeBold()">');
		document.write('<input type="button" value="' + lblButtonItalic + '" id="fontItalicSelection" title="&#x0049;&#x0074;&#x0061;&#x006C;&#x0069;&#x0063;" onClick="scriptChangeItalic()">');
		document.write('<input type="button" value="' + lblButtonUnderline + '" id="fontUnderlineSelection" title="&#x0055;&#x006E;&#x0064;&#x0065;&#x0072;&#x006C;&#x0069;&#x006E;&#x0065;" onClick="scriptChangeUnderline()">');
		document.write('<select id="fontSizeSelection" onChange="scriptChangeFontSize()"><option>8<option >10<option>12<option selected="true">14<option>16<option>18<option>20<option>22</select>');
		document.write('</td>');
		document.write('<td colspan="2" id="tdHelp">');
		document.write('<input id="resetButton" type="button" value="' + lblButtonReset + '" title="&#x0052;&#x0065;&#x0073;&#x0065;&#x0074;" onClick="resetFontStyle()"><input id="xsy" type="hidden" value="A">');
		document.write('<input id="Map" type="Button" value="' + lblButtonLipiBendu + '" title="&#x0053;&#x0063;&#x0072;&#x0069;&#x0070;&#x0074;&#x0020;&#x004D;&#x0061;&#x0070;" onClick="showMap()">');
		document.write('<input id="Help" type="Button" value="' + lblButtonHelp + '" title="&#72;&#101;&#108;&#112;" onClick="showHelp()">');
		document.write('</td>');
		document.write('</tr>');/****/
	}
	function drawScriptHeading()
	{
		var browserName=BrowserDetect.browser;
		document.write('<tr id="trScriptTypeHeading">');
		document.write('<td  class="clsTDScriptHeadingFiller" id="ScriptTypeHeadingLeft"></td>');
		document.write('<td  class="clsTDScriptHeading" id="ScriptTypeHeadingLa">' + '<label id="lblLatinHeading">' + lblLatinHeading + '</label>' + '</td>');
		document.write('<td  class="clsTDScriptHeadingBetweenFiller" id="ScriptTypeHeadingBetween1">');
		document.write('</td>');
		document.write('<td  class="clsTDScriptHeading" id="ScriptTypeHeadingSAZ">'  + '<label id="lblSourashtraHeading">' + lblSourashtraHeading + '</label>' + '<select name="saz" size="1" id="SourashtraOutputMethod" onChange="SourashtraOutputMethodChange()"><option value="Sureshu">&#83;&#117;&#114;&#101;&#115;&#104;&#117;</option><option value="Unicode" selected="selected">&#85;&#110;&#105;&#99;&#111;&#100;&#101;</option></select></td>');
		document.write('<td  class="clsTDScriptHeadingFiller" id="ScriptTypeHeadingRight"></td>');
		document.write('</tr>');
	}
	function drawScriptDisplay()
	{
		document.write('<tr id="trScriptTypeText">');
		document.write('<td class="clsTDScriptTextFiller" id="scriptFillerLeft"></td>');
		document.write('<td class="clsTDScriptText"> <textarea class="clsTextArea" id="scriptRoman" name="scriptRoman" charset="utf-16"></textarea></td>');
		document.write('<td class="clsTDScriptTextBetweenFiller" id="scriptFillerBetween1">');
		document.write('<label id="lblSourashtraHeading"> <font color="green">' + lblButtonClickInstruction + '</font></label>');
		document.write('<BR/>');
		document.write('<BR/>');		
		document.write('<img src="../image/' + lblimgConvertFromRoman + '" id="imgConvertFromRoman" onClick="convertFromRoman()" />');
		document.write('<BR/>');
		document.write('<BR/>');
		document.write('<img src="../image/' + lblimgConvertFromSAZ + '" id="imgConvertFromSAZ" title="" onClick="convertFromSAZ()">');
		document.write('<BR/>');
		document.write('<BR/>');
		document.write('<label id="lblSourashtraHeading">' + '</label>');
		document.write('</td>');
		document.write('<td class="clsTDScriptText"> <textarea class="clsTextArea" id="scriptSAZ"  name="scriptSAZ"  charset="utf-16"></textarea></td>');
		document.write('<td class="clsTDScriptTextFiller" id="scriptFillerRight"></td>');
		document.write('</tr>');
	}
	function drawTitle()
	{
		var browserName=BrowserDetect.browser;
		document.write('<title id="lblPageTitle">&#76;&#97;&#107;&#115;&#104;&#109;&#97;&#110;&#97;&#97;&#99;&#99;&#104;&#97;&#97;&#114;&#121;&#97;&#97;&#32;&#45;&#32;&#83;&#111;&#117;&#114;&#97;&#115;&#104;&#116;&#114;&#97;&#32;&#85;&#110;&#105;&#99;&#111;&#100;&#101;&#32;&#67;&#111;&#110;&#118;&#101;&#114;&#116;&#101;&#114;</title>');
	}
	function callBodyComponents()
	{
		/*** /alert("Script Control Component Draw Component Called");/***/		
		drawHeading();
		/*** /alert("Script Control Component Heading End");/***/
		drawScriptHeading();
		/*** /alert("Script Control Component Script Heading End");/***/
		/***/drawScriptDisplay();/***/
		/*** /alert("Script Control Component Display End");/***/
		/***/drawControls();	/*** /
		/*** /alert("Script Control Component Controls End");/***/
		/***/callInitBrowserSetting();/***/
		/*** /alert("Script Control Component callInitBrowserSetting End");/***/
		drawFooter();
		/*** /alert("Script Control Component Script Footer End");/***/
	}
	/*** /alert("Script Control Component End");/***/