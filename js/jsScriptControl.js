	function scriptFontSetting()
	{
		if( prmFontSourashtraInstalled == 'Y' && prmFontBeginning == 'N')
		{
			prmLabelFonts='sourashtra';
			prmLabelLatinFonts='arial';
			prmHiddenFonts='arial';
			prmTxtFonts='arial';
			prmTxtSAZFonts='sourashtra';
			prmComboFonts='arial';
			prmBttnFonts='arial';
			prmBttnSAZFonts='sourashtra';
			prmMnLaFonts='arial';
			prmMnSAZFonts='sourashtra';
			prmMnOthrFonts='latha';		
		}
		else if( prmFontSureshuInstalled == 'Y'  && prmFontBeginning == 'N')
		{
			prmLabelFonts='sureshu';
			prmLabelLatinFonts='arial';
			prmHiddenFonts='arial';
			prmTxtFonts='arial';
			prmTxtSAZFonts='sureshu';
			prmComboFonts='arial';
			prmBttnFonts='arial';
			prmBttnSAZFonts='sureshu';
			prmMnLaFonts='arial';
			prmMnSAZFonts='sourashtra';
			prmMnOthrFonts='latha';			
		}
		else
		{
			prmLabelFonts='arial';
			prmLabelLatinFonts='arial';
			prmHiddenFonts='arial';
			prmTxtFonts='arial';
			prmTxtSAZFonts='sourashtra';
			prmComboFonts='arial';
			prmBttnFonts='arial';
			prmBttnSAZFonts='arial';
			prmMnLaFonts='arial';
			prmMnSAZFonts='sourashtra';
			prmMnOthrFonts='latha';			
		}
		/***/document.getElementById("scriptTableHeading").style.fontFamily=prmLabelFonts;/****/

		document.getElementById("fontBoldSelection").style.fontFamily=prmLabelFonts;
		document.getElementById("fontItalicSelection").style.fontFamily=prmLabelFonts;
		document.getElementById("fontUnderlineSelection").style.fontFamily=prmLabelFonts;
		document.getElementById("fontSizeSelection").style.fontFamily=prmLabelFonts;
		document.getElementById("resetButton").style.fontFamily=prmLabelFonts;
		document.getElementById("Map").style.fontFamily=prmLabelFonts;
		document.getElementById("Help").style.fontFamily=prmLabelFonts;
		
		document.getElementById("xsy").style.fontFamily=prmHiddenFonts;

		document.getElementById("ScriptTypeHeadingLa").style.fontFamily=prmLabelLatinFonts;
		document.getElementById("ScriptTypeHeadingSAZ").style.fontFamily=prmLabelFonts;

		document.getElementById("SourashtraOutputMethod").style.fontFamily=prmComboFonts;

		document.getElementById("scriptRoman").style.fontFamily=prmMnLaFonts;
		document.getElementById("scriptSAZ").style.fontFamily=prmMnSAZFonts;
		
		scriptTextAndLabelsSetting();
		/*** /alert('prmFontSourashtraInstalled=' + prmFontSourashtraInstalled + '=prmFontSureshuInstalled=' + prmFontSureshuInstalled);/***/
	}
	function scriptChangeUnderline()
	{
		var fontUnderlineSelected=document.getElementById("fontUnderlineSelection").style.textDecoration;
		if(fontUnderlineSelected == 'underline') 
		{
			document.getElementById("fontUnderlineSelection").style.textDecoration="none";
			document.getElementById("scriptRoman").style.textDecoration="none";
			document.getElementById("scriptSAZ").style.textDecoration="none";
		}
		else	
		{
			document.getElementById("fontUnderlineSelection").style.textDecoration="underline";
			document.getElementById("scriptRoman").style.textDecoration="underline";
			document.getElementById("scriptSAZ").style.textDecoration="underline";
		}
		document.getElementById("scriptRoman").focus();
	}
    function scriptChangeBold()
	{
		var fontBoldSelected=document.getElementById("fontBoldSelection").style.fontWeight;
		if(fontBoldSelected == 'bold') 
		{
			document.getElementById("fontBoldSelection").style.fontWeight="normal";
			document.getElementById("scriptRoman").style.fontWeight="normal";
			document.getElementById("scriptSAZ").style.fontWeight="normal";
		}
		else	
		{
			document.getElementById("fontBoldSelection").style.fontWeight="bold";
			document.getElementById("scriptRoman").style.fontWeight="bold";
			document.getElementById("scriptSAZ").style.fontWeight="bold";
		}
		document.getElementById("scriptRoman").focus();
	}
    function scriptChangeItalic()
	{
		var fontItalicSelected=document.getElementById("fontItalicSelection").style.fontStyle;
		if(fontItalicSelected == 'italic') 
		{
			document.getElementById("fontItalicSelection").style.fontStyle="normal";
			document.getElementById("scriptRoman").style.fontStyle="normal";
			document.getElementById("scriptSAZ").style.fontStyle="normal";
		}
		else	
		{
			document.getElementById("fontItalicSelection").style.fontStyle="Italic";
			document.getElementById("scriptRoman").style.fontStyle="Italic";
			document.getElementById("scriptSAZ").style.fontStyle="Italic";
		}
		document.getElementById("scriptRoman").focus();
	}
    /**/function scriptChangeFontSize()
	{
		var fontSizeSelected=document.getElementById("fontSizeSelection").value;
		document.getElementById("scriptRoman").style.fontSize=fontSizeSelected;
		document.getElementById("scriptSAZ").style.fontSize=fontSizeSelected;
		document.getElementById("scriptRoman").focus();
	}/**/
    function resetFontStyle()
	{
	/**** /alert(detectFontAvailability('sourashtra'));/****/
	document.getElementById("scriptRoman").value="";
	document.getElementById("scriptSAZ").value="";

	/*** /document.getElementById("scriptRoman").readOnly="true";/***/
	/*** /document.getElementById("scriptSAZ").readOnly="true";/***/

	document.getElementById("fontBoldSelection").style.fontWeight="bold";
	document.getElementById("fontItalicSelection").style.fontStyle="Italic";
	document.getElementById("fontUnderlineSelection").style.textDecoration="underline";
	document.getElementById("fontSizeSelection").value=14;
	
	scriptFontSetting();/*** /Call Font setting/*****/
	
	document.getElementById("SourashtraOutputMethod").value="Unicode";
	
	scriptChangeFontSize();
	scriptChangeBold();
	scriptChangeItalic();
	scriptChangeUnderline();
	
	document.getElementById("fontBoldSelection").style.fontWeight="normal";
	document.getElementById("fontItalicSelection").style.fontStyle="normal";
	document.getElementById("fontUnderlineSelection").style.textDecoration="none";	
	
	document.getElementById("scriptRoman").select();
	}
    function clearForms()
	{
		resetFontStyle();
		/*** /alert("Loading Javascript for controls is completed successfully - Clear Forms ");/***/
   	}
	function includeCSS()
	{
		var browserName=BrowserDetect.browser; /*****/
			if (browserName == "Firefox") 
			{
				document.write('<link rel="stylesheet" href="../css/sazmoz.css">');
			}
			else if(browserName == "Chrome") 
			{
				document.write('<link rel="stylesheet" href="../css/sazchrome.css">');
			}
			else if(browserName == "Explorer") 
			{
				document.write('<link rel="stylesheet" href="../css/sazie.css">');
			}
			else
			{
				document.write('<link rel="stylesheet" href="../css/sazStyle.css">');
			}/****/
	}
    function convertFromRoman()
	{ 
		/*** /alert("English Key Up Called");/***/
		var sfrcomboSelectedIndex=document.getElementById("SourashtraOutputMethod").selectedIndex;
		var sfrComboBoxCheckedValue=document.getElementById("SourashtraOutputMethod").options[sfrcomboSelectedIndex].value;			
		var tempText=document.getElementById("scriptRoman").value;
		var tempSAZString='';		
		tempSAZString=convertRomanToSAZ(tempText);
		document.getElementById("scriptSAZ").style.fontFamily='sourashtra';
		if( sfrComboBoxCheckedValue == 'Sureshu')
		{
			document.getElementById("scriptSAZ").style.fontFamily='sureshu';
			tempSAZString=SAZToSureshu(tempSAZString);
			/*** /alert("SAZ Method Changed: Sureshu Complete");/***/
		}
		document.getElementById("scriptSAZ").value=tempSAZString;
	}
	function convertFromSAZ()
	{ 
		/*** /alert("SAZ Key UP Called");/***/
		var tempText=document.getElementById("scriptSAZ").value;
		var tempReturnString='';
		
		var cfscomboSelectedIndex=document.getElementById("SourashtraOutputMethod").selectedIndex;
		var cfsComboBoxCheckedValue=document.getElementById("SourashtraOutputMethod").options[cfscomboSelectedIndex].value;	

		if( cfsComboBoxCheckedValue == 'Sureshu')
		{
			tempText=sureshuToSAZ(tempText);
		}		
		tempReturnString=convertToEnglish(tempText);
		/*** /alert("SAZ Key UP Ended");/***/
		document.getElementById("scriptRoman").value=tempReturnString;
	}	

	function SourashtraOutputMethodChange()
	{
		/*** /alert("SAZ Method Changed");/***/
		var somcomboSelectedIndex=document.getElementById("SourashtraOutputMethod").selectedIndex;
		var somComboBoxCheckedValue=document.getElementById("SourashtraOutputMethod").options[somcomboSelectedIndex].value;	
		var somtempText=document.getElementById("scriptSAZ").value;
		/*** /alert("SAZ Method Changed: Value Select = " + somComboBoxCheckedValue);/***/
		if( somComboBoxCheckedValue == 'Sureshu')
		{
			document.getElementById("scriptSAZ").style.fontFamily='sureshu';
			document.getElementById("scriptSAZ").value=SAZToSureshu(somtempText);
			/*** /alert("SAZ Method Changed: Sureshu Complete");/***/
		}
		else
		{
			document.getElementById("scriptSAZ").style.fontFamily='sourashtra';
			document.getElementById("scriptSAZ").value=sureshuToSAZ(somtempText);
			/*** /alert("SAZ Method Changed: Unicode Complete");/***/
		}		
	}	
	/*********** / alert('Script Control End');/*********/