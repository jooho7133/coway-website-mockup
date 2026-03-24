
$(function () {


  // Water Map 애니메이션
  const leftCont = document.querySelector('.water--map .left--cont');
  const rightCont = document.querySelector('.water--map .right--cont');

  // left--cont 텍스트 fade-up 효과
  if (leftCont) {
    const $leftElements = $('.water--map .left--cont > h2, .water--map .left--cont > h1, .water--map .left--cont .desc, .water--map .left--cont > ul li');

    const leftObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $leftElements.each(function (index) {
            setTimeout(() => {
              $(this).addClass('show');
            }, index * 150);
          });
          leftObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '0px 0px 0px 0px'
    });

    leftObserver.observe(leftCont);
  }

  if (rightCont) {
    const titleH2 = rightCont.querySelector('.title--wrap > h2');
    const titleP = rightCont.querySelector('.title--wrap > p');
    const listItems = rightCont.querySelectorAll('ul > li');

    // 타이틀 타이핑 Observer - right--cont 중앙 감지
    const titleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (titleH2) {
            titleH2.classList.add('typing');
            // 타이핑 완료 후 p 태그 나타나기 (1.2s 후)
            setTimeout(() => {
              if (titleP) {
                titleP.classList.add('show');
              }
            }, 1200);
          }
          titleObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5,
      rootMargin: '-20% 0px -20% 0px'
    });

    // li 순차 등장 Observer - ul이 화면에 들어올 때
    const ul = rightCont.querySelector('ul');
    const listObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          listItems.forEach((li, index) => {
            setTimeout(() => {
              li.classList.add('show');
            }, index * 200);
          });
          listObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '0px 0px 0px 0px'
    });

    titleObserver.observe(rightCont);
    if (ul) {
      listObserver.observe(ul);
    }
  }

  // Recent Contents 애니메이션
  const recentSection = document.querySelector('.recent--contents');

  if (recentSection) {
    const $titleElements = $('.recent--contents .title--wrappper > h2, .recent--contents .title--wrappper > h1, .recent--contents .title--wrappper > p');
    const $noticeItems = $('.recent--contents .notice--board li');
    const $pressItems = $('.recent--contents .press--board li');

    // 타이틀 애니메이션
    const titleWrapper = recentSection.querySelector('.title--wrappper');
    if (titleWrapper) {
      const recentTitleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            $titleElements.each(function (index) {
              setTimeout(() => {
                $(this).addClass('show');
              }, index * 200);
            });
            recentTitleObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.5
      });
      recentTitleObserver.observe(titleWrapper);
    }

    // Notice Board 애니메이션
    const noticeBoard = recentSection.querySelector('.notice--board');
    if (noticeBoard) {
      const noticeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            $noticeItems.each(function (index) {
              setTimeout(() => {
                $(this).addClass('show');
              }, index * 150);
            });
            noticeObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.2
      });
      noticeObserver.observe(noticeBoard);
    }

    // Press Board 애니메이션
    const pressBoard = recentSection.querySelector('.press--board');
    if (pressBoard) {
      const pressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            $pressItems.each(function (index) {
              setTimeout(() => {
                $(this).addClass('show');
              }, index * 120);
            });
            pressObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.2
      });
      pressObserver.observe(pressBoard);
    }
  }

  // 메인 로딩 애니메이션
  $('.main--bg').addClass('ani');
  $('.main--title--wrap').addClass('ani');
  $('.main--card--wrap').addClass('ani');

  // explore 섹션 스크롤 애니메이션
  var exploreObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var $section = $(entry.target);
        $section.find('.section--title--wrap').addClass('ani');
        $section.find('.ex--card').each(function (i) {
          var $card = $(this);
          setTimeout(function () {
            $card.addClass('ani');
          }, 450 + (i * 150));
        });
        exploreObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  var exploreSection = document.querySelector('.explore--section');
  if (exploreSection) exploreObserver.observe(exploreSection);

  // Analysis 페이지 애니메이션
  var bigTitle = document.querySelector('.big--title--wrap');
  if (bigTitle) {
    // 상단 타이틀 + 브레드크럼: 페이지 로드 시 바로 실행
    $(bigTitle).addClass('ani');
    $('.bread--wrap').addClass('ani');

    // valid--wrap: 스크롤 시 등장
    var validWrap = document.querySelector('.valid--wrap');
    if (validWrap) {
      var validObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            $(entry.target).addClass('ani');
            validObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      validObserver.observe(validWrap);
    }

    // acc 섹션: sub--title--wrap + test--card 순차 등장
    var accSection = document.querySelector('.sky--section');
    if (accSection) {
      var accObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var $section = $(entry.target);
            $section.find('.sub--title--wrap').addClass('ani');
            $section.find('.test--card').each(function (i) {
              var $card = $(this);
              setTimeout(function () {
                $card.addClass('ani');
              }, 400 + (i * 150));
            });
            accObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      accObserver.observe(accSection);
    }
  }

  // 브레드크럼 드롭다운
  $('.bread--wrap .current').on('click', function (e) {
    e.stopPropagation();
    $(this).toggleClass('open');
  });
  $(document).on('click', function () {
    $('.bread--wrap .current').removeClass('open');
  });

  // items--status--wrap 애니메이션
  var itemsStatusWrap = document.querySelector('.items--status--wrap');
  if (itemsStatusWrap) {
    var $iTitleH2 = $('.items--status--wrap .i--title h2');
    var $iTitleH1 = $('.items--status--wrap .i--title h1');
    var $tab = $('.items--status--wrap .tab');
    var $tabItems = $('.items--status--wrap .tab--contents li');

    // 타이틀 애니메이션
    var iTitleObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $iTitleH2.addClass('show');
          setTimeout(function () {
            $iTitleH1.addClass('show');
          }, 400);
          setTimeout(function () {
            $tab.addClass('show');
          }, 800);
          iTitleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    var iTitle = itemsStatusWrap.querySelector('.i--title');
    if (iTitle) {
      iTitleObserver.observe(iTitle);
    }

    // 탭 콘텐츠 리스트 애니메이션 - 행 단위로 순차 등장
    var itemsPerRow = 4;
    var row1Items = $tabItems.slice(0, itemsPerRow);
    var row2Items = $tabItems.slice(itemsPerRow, itemsPerRow * 2);

    // 첫번째 행 Observer
    var row1Observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          row1Items.each(function (index) {
            var $item = $(this);
            setTimeout(function () {
              $item.addClass('show');
            }, index * 150);
          });
          row1Observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });

    // 두번째 행 Observer
    var row2Observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          row2Items.each(function (index) {
            var $item = $(this);
            setTimeout(function () {
              $item.addClass('show');
            }, index * 150);
          });
          row2Observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });

    // 각 행의 첫번째 아이템을 기준으로 감지
    if (row1Items.length > 0) {
      row1Observer.observe(row1Items[0]);
    }
    if (row2Items.length > 0) {
      row2Observer.observe(row2Items[0]);
    }
  }

  // exm--wrapper 애니메이션
  var exmWrapper = document.querySelector('.exm--wrapper');
  if (exmWrapper) {
    var $exmTitleH2 = $('.exm--wrapper .i--title > h2');
    var $exmTitleH1 = $('.exm--wrapper .i--title > h1');
    var $exmItems = $('.exm--wrapper > .inner--contents > ul > li');
    var $exmBtnWrap = $('.exm--wrapper .btn--wrap');

    // 타이틀 애니메이션
    var exmTitleObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $exmTitleH2.addClass('show');
          setTimeout(function () {
            $exmTitleH1.addClass('show');
          }, 400);
          exmTitleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    var exmTitle = exmWrapper.querySelector('.i--title');
    if (exmTitle) {
      exmTitleObserver.observe(exmTitle);
    }

    // 리스트 아이템 순차 애니메이션
    var exmListObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $exmItems.each(function (index) {
            var $item = $(this);
            setTimeout(function () {
              $item.addClass('show');
            }, index * 150);
          });
          exmListObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });

    var exmUl = exmWrapper.querySelector('.inner--contents > ul');
    if (exmUl) {
      exmListObserver.observe(exmUl);
    }

    // 버튼 애니메이션
    var exmBtnObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $exmBtnWrap.addClass('show');
          exmBtnObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    var exmBtnWrapEl = exmWrapper.querySelector('.btn--wrap');
    if (exmBtnWrapEl) {
      exmBtnObserver.observe(exmBtnWrapEl);
    }
  }

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 0) {
      $('header').addClass('active');
    } else {
      $('header').removeClass('active');
    }
  });


});
