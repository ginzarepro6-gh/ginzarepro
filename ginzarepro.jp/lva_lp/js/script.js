/*==============================================
  アコーディオン
==============================================*/
jQuery(function ($) {
	$('.dt_q').on('click', function () {
		/*クリックでコンテンツを開閉*/
		$(this).next().slideToggle(400);
		/*矢印の向きを変更*/
		$(this).toggleClass('open');
	});
});

/*==============================================
  floating
==============================================*/
window.onscroll = function () {
    var check = window.pageYOffset ;       //現在のスクロール地点 
    var docHeight = $(document).height();   //ドキュメントの高さ
    var dispHeight = $(window).height();    //表示領域の高さ

    if(check > docHeight-dispHeight-1000){  //判別式 500はフッターからの距離です（ここはサイトのフッターに合わせて変更しましょう）
        $('.floating').fadeOut(500);	//1000 はフェードアウトの速度です。調整可

    }else{
        $('.floating').fadeIn(500);	//1000 はフェードインの速度です。調整可
    }
};
