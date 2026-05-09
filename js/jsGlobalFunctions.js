function trimAll(sString)
{
	while (sString.substring(0,1) == ' ')
	{
		sString = sString.substring(1, sString.length);
	}
	while (sString.substring(sString.length-1, sString.length) == ' ')
	{
		sString = sString.substring(0,sString.length-1);
	}
	return sString;
}
function guessFontAvailability (desiredFont,fontSelectMethod) 
{
	// create an element with the desired font family	
	var a = document.createElement ('span');
	/*********** /alert('Initial Function - guessFontAvailability');/*********/
	a.appendChild (document.createTextNode ('AAA'));
	a.style.fontFamily = desiredFont + ', monospace';
	a.style.fontSize = '100px';
	a.style.visibility = 'hidden';
	// create an element which will use the browser's default monospace font
	var b = document.createElement ('span');
	b.appendChild (document.createTextNode ('AAA'));
	if(fontSelectMethod == 'arial')
	{
		b.style.fontFamily = desiredFont + ', Arial';
	}
	else
	{
		b.style.fontFamily = 'monospace';
	}
	b.style.fontSize = '100px';
	b.style.visibility = 'hidden';
	// attach the elements to the body
	document.body.appendChild (a);
	document.body.appendChild (b);
	// check if the dimensions of the elements are similar
	var available = true;
	/*** /alert(desiredFont + ' with ' + fontSelectMethod +' is ' + 'Width=' + a.offsetWidth + 'and' + b.offsetWidth + ' Height=' + a.offsetHeight + 'and' + b.offsetHeight);/***/
	if(fontSelectMethod == 'arial')
	{
		if (a.offsetWidth === b.offsetWidth && a.offsetHeight === b.offsetHeight) 
		{
			available = true;
		}
		else
		{
			available = false;
		}
	}
	else
	{
		if (a.offsetWidth === b.offsetWidth && a.offsetHeight === b.offsetHeight) 
		{
			available = false;
		}
		else
		{
			available = true;
		}
		
	}
	// remove the elements and return the availability of the font
	a.parentNode.removeChild (a);
	b.parentNode.removeChild (b);
	/*********** /alert('End Function - guessFontAvailability');/*********/
	return available;
}
var BrowserDetect = {
	init: function () {
		this.browser = this.searchString(this.dataBrowser) || "An unknown browser";
	},
	searchString: function (data) {
		for (var i=0;i<data.length;i++)	{
			var dataString = data[i].string;
			var dataProp = data[i].prop;
			if (dataString) {
				if (dataString.indexOf(data[i].subString) != -1)
					return data[i].identity;
			}
			else if (dataProp)
				return data[i].identity;
		}
	},
	dataBrowser: [
		{
			string: navigator.userAgent,
			subString: "Chrome",
			identity: "Chrome"
		},
		{
			string: navigator.vendor,
			subString: "Apple",
			identity: "Safari",
			versionSearch: "Version"
		},
		{
			prop: window.opera,
			identity: "Opera"
		},
		{
			string: navigator.vendor,
			subString: "iCab",
			identity: "iCab"
		},
		{
			string: navigator.vendor,
			subString: "KDE",
			identity: "Konqueror"
		},
		{
			string: navigator.userAgent,
			subString: "Firefox",
			identity: "Firefox"
		},
		{
			string: navigator.vendor,
			subString: "Camino",
			identity: "Camino"
		},
		{		// for newer Netscapes (6+)
			string: navigator.userAgent,
			subString: "Netscape",
			identity: "Netscape"
		},
		{
			string: navigator.userAgent,
			subString: "MSIE",
			identity: "Explorer",
			versionSearch: "MSIE"
		},
		{
			string: navigator.userAgent,
			subString: "Gecko",
			identity: "Mozilla",
			versionSearch: "rv"
		},
		{ 		// for older Netscapes (4-)
			string: navigator.userAgent,
			subString: "Mozilla",
			identity: "Netscape",
			versionSearch: "Mozilla"
		}
	]

};
function showMap()
{
	window.open( "map.html", "myWindow", "addressbar=no,toolbar=no,directories=no,status=no,menubar=no,scrollbars=yes" )
}
function showHelp()
{
	window.open( "help.html", "myHelp", "addressbar=no,toolbar=no,directories=no,status=no,menubar=no,scrollbars=yes" )
}
BrowserDetect.init();
	function detectFontAvailability(detectFontName)
	{
		var prmReturnStringFont='';
		var prmFontDefaultChecker='arial';
		var prmFontDefaultCall='first';
		/*********** /alert('Initial Function - detectFontName');/*********/
		if (guessFontAvailability (prmFontDefaultChecker,prmFontDefaultCall))
		{
			// if the font is not available, provide an alternative styling hook
			if (guessFontAvailability (detectFontName,prmFontDefaultChecker)) 
			{
				// if the font is not available, provide an alternative styling hook
				/**** /alert(detectFontName + '=Y ' + prmFontDefaultChecker + '=Y');/****/
				prmReturnStringFont='Y';
			}	
			else
			{
				/**** /alert(detectFontName + '=N ' + prmFontDefaultChecker + '=Y');/****/
				prmReturnStringFont='N';
			}
		}
		else		
		{
			if (guessFontAvailability (detectFontName,prmFontDefaultCall)) 
			{
				// if the font is not available, provide an alternative styling hook
				/**** /alert(detectFontName + '=Y ' + prmFontDefaultChecker + '=N');/****/
				prmReturnStringFont='Y';
			}	
			else
			{
				/**** /alert(detectFontName + '=N ' + prmFontDefaultChecker + '=N');/****/
				prmReturnStringFont='N';
			}
		}		
		/*********** /alert('End Function - detectFontName');/*********/
		return(prmReturnStringFont);
	}
	/*********** / alert('Font Detect Function');/*********/
	function setSourashtraFontVariables()
	{
		/*********** /alert('Inside Function - setSourashtraFontVariables');/*********/	
		prmFontSureshuInstalled=detectFontAvailability('sureshu');
		/*********** /alert('End Function - setSourashtraFontVariables=' + prmFontSureshuInstalled);/*********/	
		prmFontSourashtraInstalled=detectFontAvailability('sourashtra');
		/*********** /alert('Middle Function - setSourashtraFontVariables');/*********/			
	}
	/*********** / alert('Function - setSourashtraFontVariables');/*********/
	function scriptTextAndLabelsSetting()
	{
		/*********** /alert('Inside Function - scriptTextAndLabelsSetting');/*********/	
		/***/ var browserName=BrowserDetect.browser;/**/
			if (prmFontSourashtraInstalled == 'Y' && prmFontBeginning == 'N')
			{
				lblPageTitle='\u004C\u0061\u006B\u0073\u0068\u006D\u0061\u006E\u0061\u0061\u0063\u0063\u0068\u0061\u0061\u0072\u0079\u0061\u0061\u0020\u002D\u0020\u0053\u006F\u0075\u0072\u0061\u0073\u0068\u0074\u0072\u0061\u0020\u0055\u006E\u0069\u0063\u006F\u0064\u0065\u0020\u0043\u006F\u006E\u0076\u0065\u0072\u0074\u0065\u0072';
				lblMainHeading='\uA884\uA896\uA8C4\uA892\uA8B6\uA8AD\uA8B7\uA8B1\uA8C4\u0020\uA8AD\uA8B6\uA8A6\uA8B6\uA8AA\uA8C4\u0020\uA8AD\uA8B6\uA892\uA8C4\uA892\uA8C2\u0021\u0020\uA8B1\uA8C3\uA8AC\uA8B5\uA8B0\uA8C4\uA89C\uA8C4\uA8AC\uA8B5\uA8AA\uA8C4\u0020\uA8B1\uA8AE\uA8C2\u0021\u0021';
				lblLatinHeading='\u0045\u006E\u0067\u006C\u0069\u0073\u0068';
				lblSourashtraHeading='\uA8B1\uA8C3\uA8AC\uA8B5\uA8B0\uA8C4\uA89C\uA8C4\uA8AC\uA8B5';

				lblButtonFromLatin='';
				lblButtonFromSourashtra='';

				lblButtonBold='\uA8A3\uA8BE\uA8B3\uA8C4\uA892\uA8C1';
				lblButtonItalic='\uA88F\uA8AC\uA8C4\uA894\uA8B6\uA8A5\uA8B6';
				lblButtonUnderline='\uA893\uA8B5\uA8AD\uA8C4\uA894\uA8B6\uA8A1\uA8C1';
				
				lblButtonReset='\uA8AA\uA8B8\uA8A3\uA8B8\uA8AD\uA8C4\uA8AD\uA8C1\u0020\uA8AC\uA8B4\uA8B6';
				lblButtonLipiBendu='\uA8AD\uA8B6\uA8A6\uA8B6\u0020\uA8A8\uA8BE\uA8A5\uA8C4\uA8A3\uA8B8';
				lblButtonHelp='\uA8B2\uA8BF\uA8A1\uA8B8';
			}
			else if (prmFontSureshuInstalled == 'Y'  && prmFontBeginning == 'N')
			{
				lblPageTitle='\u004C\u0061\u006B\u0073\u0068\u006D\u0061\u006E\u0061\u0061\u0063\u0063\u0068\u0061\u0061\u0072\u0079\u0061\u0061\u0020\u002D\u0020\u0053\u006F\u0075\u0072\u0061\u0073\u0068\u0074\u0072\u0061\u0020\u0055\u006E\u0069\u0063\u006F\u0064\u0065\u0020\u0043\u006F\u006E\u0076\u0065\u0072\u0074\u0065\u0072';
				lblMainHeading='\u0046\u0055\u0042\u006B\u0076\u006E\u0056\u006D\u0042\u0020\u006E\u0076\u0068\u0076\u0063\u0042\u0020\u006E\u0076\u006B\u0042\u006B\u0066\u0021\u0020\u006D\u0072\u006A\u0065\u007D\u0042\u0058\u0042\u006A\u0065\u0063\u0042\u0020\u006D\u0062\u0066\u0021\u0021';
				lblLatinHeading='\u0045\u006E\u0067\u006C\u0069\u0073\u0068';
				lblSourashtraHeading='\u006D\u0072\u006A\u0065\u007D\u0042\u0058\u0042\u006A\u0065';

				lblButtonFromLatin='';
				lblButtonFromSourashtra='';
				
				lblButtonBold='\u006F\u0073\u004E\u0042\u006B\u0061';
				lblButtonItalic='\u0041\u006A\u0042\u0069\u0076\u005A\u0076';
				lblButtonUnderline='\u004B\u0065\u006E\u0042\u0069\u0076\u006C\u0061';				

				lblButtonReset='\u0063\u0067\u006F\u0067\u006E\u0042\u006E\u0061\u0020\u006A\u0040\u0056';
				lblButtonLipiBendu='\u006E\u0076\u0068\u0076\u0020\u0079\u0073\u005A\u0042\u006F\u0067';
				lblButtonHelp='\u0075\u0071\u006C\u0067';				
			}
			else
			{
				lblPageTitle='\u004C\u0061\u006B\u0073\u0068\u006D\u0061\u006E\u0061\u0061\u0063\u0063\u0068\u0061\u0061\u0072\u0079\u0061\u0061\u0020\u002D\u0020\u0053\u006F\u0075\u0072\u0061\u0073\u0068\u0074\u0072\u0061\u0020\u0055\u006E\u0069\u0063\u006F\u0064\u0065\u0020\u0043\u006F\u006E\u0076\u0065\u0072\u0074\u0065\u0072';
				lblMainHeading='\u0045\u006E\u0067\u006C\u0069\u0073\u0068\u0020\u006C\u0069\u0070\u0069\u006D\u0020\u006C\u0069\u006B\u006B\u004F\u0021\u0020\u0073\u0061\u0075\u0072\u0041\u0053\u0068\u0054\u0072\u0041\u006D\u0020\u0073\u0061\u0076\u004F\u0021\u0021';
				lblLatinHeading='\u0045\u006E\u0067\u006C\u0069\u0073\u0068';
				lblSourashtraHeading='\u0073\u0061\u0075\u0072\u0041\u0053\u0068\u0054\u0072\u0041';

				lblButtonFromLatin='';
				lblButtonFromSourashtra='';
				
				lblButtonBold='\u0064\u0065\u004C\u006B\u006F';
				lblButtonItalic='\u006F\u0072\u0067\u0069\u006E\u0069';
				lblButtonUnderline='\u006B\u0068\u0061\u0061\u006C\u0067\u0069\u0074\u006F';

				lblButtonReset='\u006D\u0075\u0064\u0075\u006C\u006C\u006F\u0020\u0072\u0068\u0069\u0069';
				lblButtonLipiBendu='\u006C\u0069\u0070\u0069\u0020\u0062\u0065\u006E\u0064\u0075';
				lblButtonHelp='\u0048\u0045\u0074\u0075';								
			}
			
			document.getElementById("lblMainHeading").innerHTML=lblMainHeading;
			
			document.getElementById("lblLatinHeading").innerHTML=lblLatinHeading;
			document.getElementById("lblSourashtraHeading").innerHTML=lblSourashtraHeading;
			
			document.getElementById("fontBoldSelection").value=lblButtonBold;		
			document.getElementById("fontItalicSelection").value=lblButtonItalic;
			document.getElementById("fontUnderlineSelection").value=lblButtonUnderline;
			
			document.getElementById("resetButton").value=lblButtonReset;
			document.getElementById("Map").value=lblButtonLipiBendu;
			document.getElementById("Help").value=lblButtonHelp;
			
			/*** /document.getElementById("lblPageTitle").innerHTML="Yes";/***/
			/*** /alert('prmFontSourashtraInstalled=' + prmFontSourashtraInstalled + '=prmFontSureshuInstalled=' + prmFontSureshuInstalled);/***/
		/*********** /alert('End Function - scriptTextAndLabelsSetting');/*********/	
	}
	/*********** / alert('Function - scriptTextAndLabelsSetting');/*********/
	function callInitBrowserSetting()
	{
		/*********** / alert('Inside Function - callInitBrowserSetting');/*********/	
		/** /scriptTextAndLabelsSetting();/**/
		/**/setSourashtraFontVariables();/**/
		/**/scriptTextAndLabelsSetting();/**/
		/*********** / alert('End Function - callInitBrowserSetting');/*********/	
	}	
	/*********** / alert('Global Function');/*********/