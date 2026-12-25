"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== 初期データ（3システム分）=====

// LoLチャンピオンシステム
let lol = [
  { id:1, name:"エイトロックス", lane:"トップ", type:"ファイター" },
  { id:2, name:"ガレン", lane:"トップ", type:"ファイター" },
  { id:3, name:"ダリウス", lane:"トップ", type:"ファイター" },
  { id:4, name:"ジャックス", lane:"トップ", type:"ファイター" },
  { id:5, name:"マルファイト", lane:"トップ", type:"タンク" },
  { id:6, name:"リー・シン", lane:"ジャングル", type:"ファイター" },
  { id:7, name:"マスター・イー", lane:"ジャングル", type:"アサシン" },
  { id:8, name:"ヴァイ", lane:"ジャングル", type:"ファイター" },
  { id:9, name:"ウーコン", lane:"ジャングル", type:"ファイター" },
  { id:10, name:"エリス", lane:"ジャングル", type:"メイジ" },
  { id:11, name:"アーリ", lane:"ミッド", type:"メイジ" },
  { id:12, name:"ヤスオ", lane:"ミッド", type:"ファイター" },
  { id:13, name:"ゼド", lane:"ミッド", type:"アサシン" },
  { id:14, name:"カタリナ", lane:"ミッド", type:"アサシン" },
  { id:15, name:"ライズ", lane:"ミッド", type:"メイジ" },
  { id:16, name:"ジンクス", lane:"ボット", type:"マークスマン" },
  { id:17, name:"アッシュ", lane:"ボット", type:"マークスマン" },
  { id:18, name:"ケイトリン", lane:"ボット", type:"マークスマン" },
  { id:19, name:"ミス・フォーチュン", lane:"ボット", type:"マークスマン" },
  { id:20, name:"ヴェイン", lane:"ボット", type:"マークスマン" },
  { id:21, name:"スレッシュ", lane:"サポート", type:"サポート" },
  { id:22, name:"ラックス", lane:"サポート", type:"メイジ" },
  { id:23, name:"ブリッツクランク", lane:"サポート", type:"タンク" },
  { id:24, name:"ナミ", lane:"サポート", type:"サポート" },
  { id:25, name:"ソナ", lane:"サポート", type:"サポート" },
];

// ラーメン屋システム
let ramen = [
  { id:1, name:"ラーメン魁力屋", address:"鷺沼", recommend:"京都背脂醤油全部のせラーメン", price:1050 },
  { id:2, name:"九十九ラーメン", address:"津田沼", recommend:"豚骨ラーメン", price:880 },
  { id:3, name:"栄昇らーめん匠", address:"津田沼", recommend:"魚介豚骨らーめん", price:950 },
  { id:4, name:"福ちゃん", address:"浜松", recommend:"正油らーめん", price:800 },
  { id:5, name:"ラーメン三太", address:"浜松", recommend:"醤油ラーメン", price:880 },
];

// カラオケ最高音システム
let karaoke = [
  { id:1, title:"恋愛裁判", highest:"hiE" },
  { id:2, title:"ヴィラン", highest:"hiE" },
  { id:3, title:"右肩の蝶", highest:"hiF" },
  { id:4, title:"ロミオとシンデレラ", highest:"hiF" },
  { id:5, title:"六兆年と一夜物語", highest:"hiF#" },
  { id:6, title:"地球最後の告白を", highest:"hiG" },
  { id:7, title:"命に嫌われている。", highest:"hiG" },
  { id:8, title:"ベノム", highest:"hiG#" },
  { id:9, title:"夜明けと蛍", highest:"hiG#" },
  { id:10, title:"テオ", highest:"hihiA" },
  { id:11, title:"九龍レトロ", highest:"hihiD" },
  { id:12, title:"IMAWANOKIWA", highest:"hihihiA" },
];

// ===== LoLチャンピオンシステム =====

// 一覧
app.get("/lol", (req, res) => {
  res.render('lol', { data: lol });
});

// Create（入力フォームへ）
app.get("/lol/create", (req, res) => {
  res.redirect('/public/lol_new.html');
});

// Create（登録処理）
app.post("/lol", (req, res) => {
  let maxId = 0;
  for( let row of lol ) {
    if( row.id > maxId ) maxId = row.id;
  }
  const id = maxId + 1;
  const name = req.body.name;
  const lane = req.body.lane;
  const type = req.body.type;
  lol.push( { id: id, name: name, lane: lane, type: type } );
  res.redirect('/lol');
});

// 詳細
app.get("/lol/:number", (req, res) => {
  const number = req.params.number;
  const detail = lol[ number ];
  res.render('lol_detail', { id: number, data: detail });
});

// Update（編集フォーム）
app.get("/lol/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = lol[ number ];
  res.render('lol_edit', { id: number, data: detail });
});

// Update（更新処理）
app.post("/lol/update/:number", (req, res) => {
  const number = req.params.number;
  lol[ number ].name = req.body.name;
  lol[ number ].lane = req.body.lane;
  lol[ number ].type = req.body.type;
  res.redirect('/lol');
});

// Delete
app.get("/lol/delete/:number", (req, res) => {
  const number = req.params.number;
  lol.splice( number, 1 );
  res.redirect('/lol');
});

// ===== カラオケ最高音システム =====

// 一覧
app.get("/karaoke", (req, res) => {
  res.render('karaoke', { data: karaoke });
});

// Create（入力フォームへ）
app.get("/karaoke/create", (req, res) => {
  res.redirect('/public/karaoke_new.html');
});

// Create（登録処理）
app.post("/karaoke", (req, res) => {
  let maxId = 0;
  for( let row of karaoke ) {
    if( row.id > maxId ) maxId = row.id;
  }
  const id = maxId + 1;
  const title = req.body.title;
  const highest = req.body.highest;
  karaoke.push( { id: id, title: title, highest: highest } );
  res.redirect('/karaoke');
});

// 詳細
app.get("/karaoke/:number", (req, res) => {
  const number = req.params.number;
  const detail = karaoke[ number ];
  res.render('karaoke_detail', { id: number, data: detail });
});

// Update（編集フォーム）
app.get("/karaoke/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = karaoke[ number ];
  res.render('karaoke_edit', { id: number, data: detail });
});

// Update（更新処理）
app.post("/karaoke/update/:number", (req, res) => {
  const number = req.params.number;
  karaoke[ number ].title = req.body.title;
  karaoke[ number ].highest = req.body.highest;
  res.redirect('/karaoke');
});

// Delete
app.get("/karaoke/delete/:number", (req, res) => {
  const number = req.params.number;
  karaoke.splice( number, 1 );
  res.redirect('/karaoke');
});

// ===== ラーメン屋システム =====

// 一覧
app.get("/ramen", (req, res) => {
  res.render('ramen', { data: ramen });
});

// Create（入力フォームへ）
app.get("/ramen/create", (req, res) => {
  res.redirect('/public/ramen_new.html');
});

// Create（登録処理）
app.post("/ramen", (req, res) => {
  let maxId = 0;
  for( let row of ramen ) {
    if( row.id > maxId ) maxId = row.id;
  }
  const id = maxId + 1;
  const name = req.body.name;
  const address = req.body.address;
  const recommend = req.body.recommend;
  const price = Number( req.body.price );
  ramen.push( { id: id, name: name, address: address, recommend: recommend, price: price } );
  res.redirect('/ramen');
});

// 詳細
app.get("/ramen/:number", (req, res) => {
  const number = req.params.number;
  const detail = ramen[ number ];
  res.render('ramen_detail', { id: number, data: detail });
});

// Update（編集フォーム）
app.get("/ramen/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = ramen[ number ];
  res.render('ramen_edit', { id: number, data: detail });
});

// Update（更新処理）
app.post("/ramen/update/:number", (req, res) => {
  const number = req.params.number;
  ramen[ number ].name = req.body.name;
  ramen[ number ].address = req.body.address;
  ramen[ number ].recommend = req.body.recommend;
  ramen[ number ].price = Number( req.body.price );
  res.redirect('/ramen');
});

// Delete
app.get("/ramen/delete/:number", (req, res) => {
  const number = req.params.number;
  ramen.splice( number, 1 );
  res.redirect('/ramen');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));