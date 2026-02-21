window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script2 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script3 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script4 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script5 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script6 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script7 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script8 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script9 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script10 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script11 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script12 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script13 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script14 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script15 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script16 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script17 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script18 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script19 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script20 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script21 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script22 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script23 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script24 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script25 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script26 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script27 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script28 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script29 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script30 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script31 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script32 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script33 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script34 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script35 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script36 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script37 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script38 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script39 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script40 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script41 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script42 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script43 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script44 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script45 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script46 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script47 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script48 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script49 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script50 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script51 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script52 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script53 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script54 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script55 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script56 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script57 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script58 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script59 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script60 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script61 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script62 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script63 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script64 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script65 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script66 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script67 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script68 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script69 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script70 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script71 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script72 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script73 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script74 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script75 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script76 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script77 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script78 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script79 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script80 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script81 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script82 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script83 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script84 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script85 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script86 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script87 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script88 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script89 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script90 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script91 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script92 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script93 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script94 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script95 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script96 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script97 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script98 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script99 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script100 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script101 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script102 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script103 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script104 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script105 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script106 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script107 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script108 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script109 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script110 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script111 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script112 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script113 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script114 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script115 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script116 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script117 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script118 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script119 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script120 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script121 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script122 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script123 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script124 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script125 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script126 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script127 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script128 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script129 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script130 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script131 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script132 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script133 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script134 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script135 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script136 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script137 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script138 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script139 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script140 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script141 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script142 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script143 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script144 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script145 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script146 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script147 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script148 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script149 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script150 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script151 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script152 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script153 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script154 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script155 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script156 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script157 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script158 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script159 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script160 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script161 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script162 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script163 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script164 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script165 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script166 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script167 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script168 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script169 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script170 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script171 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script172 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script173 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script174 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script175 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script176 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script177 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script178 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script179 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script180 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script181 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script182 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script183 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script184 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script185 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script186 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script187 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script188 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script189 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script190 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script191 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script192 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script193 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script194 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script195 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script196 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script197 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script198 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script199 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script200 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script201 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script202 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script203 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script204 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script205 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script206 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script207 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script208 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script209 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script210 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script211 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script212 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script213 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script214 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script215 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script216 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script217 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script218 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script219 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script220 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script221 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script222 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script223 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script224 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script225 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script226 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script227 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script228 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script229 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script230 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script231 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script232 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script233 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script234 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script235 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script236 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script237 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script238 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script239 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script240 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script241 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script242 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script243 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script244 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script245 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script246 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script247 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script248 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script249 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script250 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script251 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script252 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script253 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script254 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script255 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script256 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script257 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script258 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script259 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script260 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script261 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script262 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script263 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script264 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script265 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script266 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script267 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script268 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script269 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script270 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script271 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script272 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script273 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script274 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script275 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script276 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script277 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script278 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script279 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script280 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script281 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script282 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script283 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script284 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script285 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script286 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script287 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script288 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script289 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script290 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script291 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script292 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script293 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script294 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script295 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script296 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script297 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script298 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script299 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script300 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script301 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script302 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script303 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script304 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script305 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script306 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script307 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script308 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script309 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script310 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script311 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script312 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script313 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script314 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script315 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script316 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script317 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script318 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script319 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script320 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script321 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script322 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script323 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script324 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script325 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script326 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script327 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script328 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script329 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script330 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script331 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script332 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script333 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script334 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script335 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script336 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script337 = function()
{
  function add_line() {
 var line = document.createElement("audio");
 var head=document.getElementsByTagName('body')[0];
 line.type = "audio/mp3";
 line.src="";
 line.id="bgSong" ;
 line.autoplay = true;
 line.loop = true;
 head.appendChild(line);
}

if(document.getElementById('bgSong')==null){
 add_line();
var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

var player = GetPlayer();
var audio = document.getElementById('bgSong');
this.Location= player.GetVar("location");

if (audio.duration > 0 && !audio.paused) {
}
else {
audio.src=Location+"Music.mp3"; 
audio.load();
audio.play();
}
}

window.Script338 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script339 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script340 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script341 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script342 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

window.Script343 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.0;
}

window.Script344 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.3;
}

window.Script345 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.5;
}

window.Script346 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 0.7;
}

window.Script347 = function()
{
  var audio = document.getElementById('bgSong');
audio.volume = 1.0;
}

};
