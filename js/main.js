$(function () {
  /*=================================================
  スムーススクロール
  ===================================================*/

  $('a[href^="#"]').on("click", function () {
    let href = $(this).attr("href"); //attr():要素の属性の値を取得

    //変数hrefに格納されている値が＃or""だったらページトップ（html）を、それ以外はhrefの値を格納
    let target = $(href == "#" || href == "" ? "html" : href);

    let position = target.offset().top; //offset().topでページの一番上から何pxかを取得

    //ページトップからpostionまで600ミリ秒＆swingでスムーススクロールをする
    $("html,body").animate({ scrollTop: position }, 600, "swing");

    // 出発地点をクリックすると、URLの末尾にIDタグ(例.https://coffee.com#menu)が付与されてしまうため、それを防ぐために設定
    //補足；aタグのデフォルト挙動が末尾にIDタグが付く→のデフォルト挙動をキャンセルできる＝付与されない
    //return false;でキャンセルされるのはデフォルト挙動のみ
    return false;
  });

  /*=================================================
  トグルボタンの挙動
  ===================================================*/
  $(function () {
    $(".oc__toggle").on("click", function () {
      let $toggle = $(this);
      let isOpen = $toggle.hasClass("open");

      // ここで .open をトグル（押したらつける・外す）
      $toggle.toggleClass("open");

      // 共通処理関数
      const toggleItems = ($items) => {
        $items.each(function () {
          const $item = $(this);

          if (isOpen) {
            $item.slideUp(400, () => {
              $item.addClass("hidden");
            });
          } else {
            if ($item.hasClass("hidden")) {
              $item.removeClass("hidden").hide().slideDown(400);
            }
          }
        });
      };

      // 対象を条件で取得して共通処理に渡す
      if ($toggle.closest(".standings__content").length) {
        toggleItems($(".standings__item-hid"));
      } else if ($toggle.closest(".faq__item").length) {
        toggleItems($toggle.closest(".faq__item").find(".faq__answer-wrapper"));
      }
    });
  });

  /*=================================================
    ハンバーガーメニュー
===================================================*/
  $(".hamburger, .mask, .header__link a").on("click", function () {
    $(".header").toggleClass("open");
  });
});
