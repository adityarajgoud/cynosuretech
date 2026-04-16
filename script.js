/* =====================================================
   CYNOSURE ESS DASHBOARD — script.js
   Dependencies: jQuery 3.7.1
===================================================== */

$(function () {

  /* ══════════════════════════════════════════════
     1. SIDEBAR TOGGLE (Mobile / Tablet)
  ══════════════════════════════════════════════ */
  var $sidebar        = $('#sidebar');
  var $overlay        = $('#sidebarOverlay');
  var $sidebarToggle  = $('#sidebarToggle');

  function openSidebar() {
    $sidebar.addClass('open');
    $overlay.addClass('show');
    $('body').css('overflow', 'hidden');
  }

  function closeSidebar() {
    $sidebar.removeClass('open');
    $overlay.removeClass('show');
    $('body').css('overflow', '');
  }

  $sidebarToggle.on('click', function (e) {
    e.stopPropagation();
    if ($sidebar.hasClass('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  $overlay.on('click', function () {
    closeSidebar();
  });

  // Close sidebar on sidebar nav link click (mobile)
  $sidebar.find('.sidebar-nav a').on('click', function () {
    if ($(window).width() <= 900) {
      closeSidebar();
    }
    // Active state
    $sidebar.find('.sidebar-nav a').removeClass('active');
    $(this).addClass('active');
  });

  // Close sidebar on Escape key
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      closeSidebar();
    }
  });

  /* ══════════════════════════════════════════════
     2. RESIZE — close sidebar on wider screens
  ══════════════════════════════════════════════ */
  $(window).on('resize', function () {
    if ($(window).width() > 900) {
      closeSidebar();
    }
  });

  /* ══════════════════════════════════════════════
     3. TO-DO STAR TOGGLE
  ══════════════════════════════════════════════ */
  $(document).on('click', '.todo-star', function () {
    var $star = $(this);
    $star.toggleClass('active');

    if ($star.hasClass('active')) {
      $star.removeClass('fa-regular').addClass('fa-solid');
    } else {
      $star.removeClass('fa-solid').addClass('fa-regular');
    }
  });

  /* ══════════════════════════════════════════════
     4. FEED TABS — View All / Unread
  ══════════════════════════════════════════════ */
  $(document).on('click', '.feed-tab', function () {
    var $tab = $(this);
    var tabType = $tab.data('tab');

    // Update active tab
    $('.feed-tab').removeClass('active');
    $tab.addClass('active');

    var $feedBody = $('#feedBody');

    if (tabType === 'unread') {
      // Show only unread items + their date separators
      $feedBody.find('.feed-item').each(function () {
        if ($(this).hasClass('unread')) {
          $(this).show();
        } else {
          $(this).hide();
        }
      });

      // Hide date separators that have no visible items after them
      $feedBody.find('.feed-date-sep').each(function () {
        var $sep = $(this);
        var hasVisible = false;
        $sep.nextUntil('.feed-date-sep').each(function () {
          if ($(this).hasClass('feed-item') && $(this).is(':visible')) {
            hasVisible = true;
          }
        });
        if (hasVisible) {
          $sep.show();
        } else {
          $sep.hide();
        }
      });
    } else {
      // Show all
      $feedBody.find('.feed-item, .feed-date-sep').show();
    }
  });

  /* ══════════════════════════════════════════════
     5. MARK ALL AS READ
  ══════════════════════════════════════════════ */
  $('#markAllRead').on('click', function () {
    // Remove unread styling
    $('.feed-item.unread').removeClass('unread');
    // Hide unread dots
    $('.unread-dot').fadeOut(200);
    // Update feed count badge
    $('.feed-count').text('0');
    // Update unread badge in tab
    $('.unread-badge').text('(0)');
    // If currently on Unread tab, switch to All
    if ($('.feed-tab[data-tab="unread"]').hasClass('active')) {
      $('.feed-tab[data-tab="all"]').trigger('click');
    }
  });

  /* ══════════════════════════════════════════════
     6. UPCOMING EVENTS — Nav Arrows
  ══════════════════════════════════════════════ */
  $(document).on('click', '.nav-arrow', function () {
    // Toggle active on arrow click
    var $arrows = $(this).closest('.nav-arrows').find('.nav-arrow');
    $arrows.removeClass('active');
    $(this).addClass('active');
  });

  /* ══════════════════════════════════════════════
     7. YEAR BADGE DROPDOWN (visual only)
  ══════════════════════════════════════════════ */
  $('.year-badge').on('click', function () {
    // Rotate chevron as visual feedback
    var $icon = $(this).find('.fa-chevron-down');
    $icon.toggleClass('fa-chevron-down fa-chevron-up');
  });

  /* ══════════════════════════════════════════════
     8. FILTER BUTTON DROPDOWN (visual feedback)
  ══════════════════════════════════════════════ */
  $(document).on('click', '.filter-btn', function () {
    var $icon = $(this).find('i');
    $icon.toggleClass('fa-chevron-down fa-chevron-up');
    // Reset after a moment
    var $btn = $(this);
    setTimeout(function () {
      $btn.find('i').addClass('fa-chevron-down').removeClass('fa-chevron-up');
    }, 1500);
  });

  /* ══════════════════════════════════════════════
     9. CREATE BUTTON — ripple feedback
  ══════════════════════════════════════════════ */
  $('.btn-create').on('click', function () {
    var $btn = $(this);
    $btn.css('transform', 'scale(0.96)');
    setTimeout(function () {
      $btn.css('transform', '');
    }, 150);
  });

  /* ══════════════════════════════════════════════
     10. FEED ITEM — mark individual item as read on click
  ══════════════════════════════════════════════ */
  $(document).on('click', '.feed-item.unread', function () {
    var $item = $(this);
    $item.removeClass('unread');
    $item.find('.unread-dot').fadeOut(200);

    // Recalculate unread count
    var unreadCount = $('.feed-item.unread').length;
    $('.feed-count').text(unreadCount);
    $('.unread-badge').text('(' + unreadCount + ')');

    // If on unread tab, hide the item
    if ($('.feed-tab[data-tab="unread"]').hasClass('active')) {
      $item.fadeOut(300, function () {
        // Recheck date separators
        $('#feedBody').find('.feed-date-sep').each(function () {
          var $sep = $(this);
          var hasVisible = false;
          $sep.nextUntil('.feed-date-sep').each(function () {
            if ($(this).hasClass('feed-item') && $(this).is(':visible')) {
              hasVisible = true;
            }
          });
          if (!hasVisible) $sep.hide();
        });
      });
    }
  });

  /* ══════════════════════════════════════════════
     11. ANIMATE PROGRESS BARS ON LOAD
  ══════════════════════════════════════════════ */
  function animateProgressBars() {
    $('.progress-fill').each(function () {
      var $bar = $(this);
      var targetWidth = $bar.css('width'); // already set inline
      $bar.css('width', '0');
      setTimeout(function () {
        $bar.css('width', targetWidth);
      }, 300);
    });
  }

  // Run on page load
  animateProgressBars();

  /* ══════════════════════════════════════════════
     12. SMOOTH SCROLL in feed body on keyboard
  ══════════════════════════════════════════════ */
  $('.feed-body').on('focus', function () {
    $(this).css('outline', 'none');
  });

  /* ══════════════════════════════════════════════
     13. TOOLTIP for sidebar icons (desktop)
  ══════════════════════════════════════════════ */
  if (typeof bootstrap !== 'undefined') {
    $('.sidebar-nav a[title], .sidebar-bottom a[title]').each(function () {
      new bootstrap.Tooltip(this, {
        placement: 'right',
        trigger: 'hover',
        container: 'body'
      });
    });
  }

  /* ══════════════════════════════════════════════
     14. ACTIVE NAV highlight on click
  ══════════════════════════════════════════════ */
  $('.sidebar-nav a').on('click', function (e) {
    e.preventDefault();
    $('.sidebar-nav a').removeClass('active');
    $(this).addClass('active');
  });

  /* ══════════════════════════════════════════════
     15. PLUS BUTTON — visual click feedback
  ══════════════════════════════════════════════ */
  $(document).on('click', '.btn-plus', function () {
    var $btn = $(this);
    $btn.css({ transform: 'scale(0.88)', transition: 'transform 0.1s' });
    setTimeout(function () {
      $btn.css({ transform: 'scale(1)' });
    }, 150);
  });

});
