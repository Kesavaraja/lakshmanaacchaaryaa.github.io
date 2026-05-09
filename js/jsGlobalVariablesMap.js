var dispThirdCell='Y';
var dispColor1='#E6F2BD';
var dispColor2='#F9DA5D';
var dispColor3='#BDC0C3';
var dispColor4='#BDDBF2';
var ajunu=new Array(2);

var specialRowString='Hotyyaasa HA?';

ajunu[0]=new Array(10);
ajunu[1]=new Array(8);

ajunu[0][0]="a";
ajunu[0][1]="A";
ajunu[0][2]="i";
ajunu[0][3]="I";
ajunu[0][4]="u";
ajunu[0][5]="U";
ajunu[0][6]="R";
ajunu[0][7]="RR";
ajunu[0][8]="lR";
ajunu[0][9]="lRR";

ajunu[1][0]="e";
ajunu[1][1]="E";
ajunu[1][2]="ai";
ajunu[1][3]="o";
ajunu[1][4]="O";
ajunu[1][5]="au";
ajunu[1][6]="aM";
ajunu[1][7]="ah:";



var danunu4=new Array(5);
for ( var i=0; i < danunu4.length; i++)
danunu4[i]=new Array(5);

danunu4[0][0]="ka";
danunu4[0][1]="kha";
danunu4[0][2]="ga";
danunu4[0][3]="gha";
danunu4[0][4]="Ga";

danunu4[1][0]="ca";
danunu4[1][1]="cha";
danunu4[1][2]="ja";
danunu4[1][3]="jha";
danunu4[1][4]="Ja";

danunu4[2][0]="Ta";
danunu4[2][1]="Tha";
danunu4[2][2]="Da";
danunu4[2][3]="Dha";
danunu4[2][4]="Na";

danunu4[3][0]="ta";
danunu4[3][1]="tha";
danunu4[3][2]="da";
danunu4[3][3]="dha";
danunu4[3][4]="na";

danunu4[4][0]="pa";
danunu4[4][1]="pha";
danunu4[4][2]="ba";
danunu4[4][3]="bha";
danunu4[4][4]="ma";


var danunuR=new Array(2);
danunuR[0]=new Array(9);
danunuR[1]=new Array(5);

danunuR[0][0]="ya";
danunuR[0][1]="ra";
danunuR[0][2]="la";
danunuR[0][3]="va";
danunuR[0][4]="Ha";
danunuR[0][5]="La";
danunuR[0][6]="sa";
danunuR[0][7]="sha";
danunuR[0][8]="Sha";

danunuR[1][0]="mha";
danunuR[1][1]="nha";
danunuR[1][2]="rha";
danunuR[1][3]="lha";
danunuR[1][4]="kSha";

var sankyo=new Array(10);
sankyo[0]='1';
sankyo[1]='2';
sankyo[2]='3';
sankyo[3]='4';
sankyo[4]='5';
sankyo[5]='6';
sankyo[6]='7';
sankyo[7]='8';
sankyo[8]='9';
sankyo[9]='0';

var opunu=new Array(2);
opunu[0]=new Array(10);
opunu[1]=new Array(8);

opunu[0][0]='ka';
opunu[0][1]='kA';
opunu[0][2]='ki';
opunu[0][3]='kI';
opunu[0][4]='ku';
opunu[0][5]='kU';
opunu[0][6]='kR';
opunu[0][7]='kRR';
opunu[0][8]='klR';
opunu[0][9]='klRR';

opunu[1][0]='ke';
opunu[1][1]='kE';
opunu[1][2]='kai';
opunu[1][3]='ko';
opunu[1][4]='kO';
opunu[1][5]='kau';
opunu[1][6]='kaM';
opunu[1][7]='kah:';

function writeCharFillerRow()
{
	document.write('<td rowspan="2"  width="20" height="20"></td>');
}
function writeCharFirstRow(curChr,secondChr,rowCnt,colCnt)
{
	var secondRowSpan=1;
	
	if (dispThirdCell == 'N')
	{
		secondRowSpan=2;
	}
	if((rowCnt%2) == 1)
	{
		if((colCnt%2) == 1)
		{
			document.write('<td rowspan="2" bgcolor="' + dispColor1 + '" align="center" width="20" height="20">' + '<font face="kavini, sourashtra">' + curChr + '</font>' + '</td><td rowspan="' + secondRowSpan + '" bgcolor="' + dispColor1 + '" align="center" width="20" height="20">' + secondChr + '</td>');
		}
		else
		{
			document.write('<td rowspan="2" bgcolor="' + dispColor2 + '" align="center" width="20" height="20">'  + '<font face="kavini, sourashtra">' + curChr + '</font>' + '</td><td rowspan="' + secondRowSpan + '" bgcolor="' + dispColor2 + '" align="center" width="20" height="20">' + secondChr + '</td>');
		}
	}
	else
	{
		if((colCnt%2) == 1)
		{
			document.write('<td rowspan="2" bgcolor="' + dispColor3 + '" align="center" width="20" height="20">'  + '<font face="kavini, sourashtra">' + curChr + '</font>' + '</td><td rowspan="' + secondRowSpan + '" bgcolor="' + dispColor3 + '" align="center" width="20" height="20">' + secondChr + '</td>');
		}
		else
		{
			document.write('<td rowspan="2" bgcolor="' + dispColor4 + '" align="center" width="20" height="20">' + '<font face="kavini, sourashtra">' + curChr + '</font>' + '</td><td rowspan="' + secondRowSpan + '" bgcolor="' + dispColor4 + '" align="center" width="20" height="20">' + secondChr + '</td>');
		}
	}
}
function writeCharSecondRow(thirdChr,rowCnt,colCnt)
{
	if (dispThirdCell == 'N')
	{
		document.write('<td bgcolor="' + dispColor1 + '" align="center"  width="20" height="20">' + '</td>');
	}
	else if((rowCnt%2) == 1)
	{
		if((colCnt%2) == 1)
		{
			document.write('<td bgcolor="' + dispColor1 + '" align="center"  width="20" height="20">' + thirdChr + '</td>');
		}
		else
		{
			document.write('<td bgcolor="' + dispColor2 + '" align="center"  width="20" height="20">' + thirdChr + '</td>');
		}
	}
	else
	{
		if((colCnt%2) == 1)
		{
			document.write('<td bgcolor="' + dispColor3 + '" align="center"  width="20" height="20">' + thirdChr + '</td>');
		}
		else
		{
			document.write('<td bgcolor="' + dispColor4 + '" align="center"  width="20" height="20">' + thirdChr + '</td>');
		}
	}
}

function drawMap(langChr)
{
	var tempStr="";
	var curChr="";
	var thirdChr=""
	var fillerLength=0;
	var rowCount=0;
	/***/document.write('<table border="10" cellpadding="0" cellspacing="0">');
		/*****ajunu section*****/
		for(var i=0;i<ajunu.length;i++)
		{
			rowCount=rowCount+1;
			document.write('<tr >');
			fillerLength=ajunu[i].length * 2;
			fillerLength=(20 - fillerLength)/2;
			for (var j=0; j<fillerLength;j++)
			writeCharFillerRow();
			for(var j=0;j<ajunu[i].length;j++)
			{
				curChr=ajunu[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharFirstRow(tempStr,curChr,rowCount,j);
				}
			}
			document.write('</tr>');
			document.write('<tr >');
			for(var j=0;j<ajunu[i].length;j++)
			{
				curChr=ajunu[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharSecondRow(thirdChr,rowCount,j);
				}
			}
			document.write('</tr>');
		}

		/*****danunu section*****/
		for(var i=0;i<danunu4.length;i++)
		{
			rowCount=rowCount+1;
			document.write('<tr >');
			fillerLength=danunu4[i].length * 2;
			fillerLength=(20 - fillerLength)/2;
			for (var j=0; j<fillerLength;j++)
			writeCharFillerRow();

			for(var j=0;j<danunu4[i].length;j++)
			{
				curChr=danunu4[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharFirstRow(tempStr,curChr,rowCount,j);
				}
			}
			document.write('</tr>');
			document.write('<tr >');
			for(var j=0;j<danunu4[i].length;j++)
			{
				curChr=danunu4[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharSecondRow(thirdChr,rowCount,j);
				}
			}
			document.write('</tr>');
		}

		/*****danunu section*****/
		for(var i=0;i<danunuR.length; i++)
		{
			rowCount=rowCount+1;
			document.write('<tr >');
			fillerLength=danunuR[i].length * 2;
			fillerLength=(20 - fillerLength)/2;
			for (var j=0; j<fillerLength;j++)
			writeCharFillerRow();
			for(var j=0;j<danunuR[i].length;j++)
			{
				curChr=danunuR[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{

					writeCharFirstRow(tempStr,curChr,rowCount,j);
				}
			}
			document.write('</tr>');
			document.write('<tr >');
			for(var j=0;j<danunuR[i].length;j++)
			{
				curChr=danunuR[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharSecondRow(thirdChr,rowCount,j);
				}
			}
			document.write('</tr>');
		}
		/*****sankyo section*****/
			rowCount=rowCount+1;
			document.write('<tr >');
			fillerLength=sankyo.length * 2;
			fillerLength=(20 - fillerLength)/2;
			for (var j=0; j<fillerLength;j++)
			writeCharFillerRow();
			for(var j=0;j<sankyo.length;j++)
			{
				curChr=sankyo[j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{

					writeCharFirstRow(tempStr,curChr,rowCount,j);
				}
			}
			document.write('</tr>');
			document.write('<tr >');
			for(var j=0;j<sankyo.length;j++)
			{
				curChr=sankyo[j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharSecondRow(thirdChr,rowCount,j);
				}
			}
			document.write('</tr>');

		/*****opunu section*****/
		for(var i=0;i<opunu.length; i++)
		{
			rowCount=rowCount+1;
			document.write('<tr >');
			fillerLength=opunu[i].length * 2;
			fillerLength=(20 - fillerLength)/2;
			for (var j=0; j<fillerLength;j++)
			writeCharFillerRow();
			for(var j=0;j<opunu[i].length;j++)
			{
				curChr=opunu[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr,j);
				if(curChr.length > 0)
				{

					writeCharFirstRow(tempStr,curChr,rowCount,j);
				}
			}
			document.write('</tr>');
			document.write('<tr >');
			for(var j=0;j<opunu[i].length;j++)
			{
				curChr=opunu[i][j];
				tempStr=convertRomanToSAZ(curChr);
				thirdChr=convertToTamil(tempStr);
				if(curChr.length > 0)
				{
					writeCharSecondRow(thirdChr,rowCount,j);
				}
			}
			document.write('</tr>');
		}
		document.write('<tr align="center">');
		var SAZspecialRowString=convertRomanToSAZ(specialRowString);
		var TNspecialRowString=convertToTamil(SAZspecialRowString);
		document.write('<td colspan="4"></td>');
		document.write('<td colspan="4" bgcolor="' + dispColor2 + '">' + specialRowString);document.write('</td>');
		document.write('<td colspan="4" bgcolor="' + dispColor1 + '">' + '<font face="kavini, sourashtra">' +  SAZspecialRowString + '</font>');document.write('</td>');
		document.write('<td colspan="6" bgcolor="' + dispColor2 + '">' + TNspecialRowString);document.write('</td>');
		document.write('<td colspan="2"></td>');
		document.write('</tr>');
	document.write('</table>');/***/
}