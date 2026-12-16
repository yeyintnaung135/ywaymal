/**
 * Shared jQuery / AOS page effects used across detail pages and the app root.
 */
export function initUiEffects() {
  if (typeof window === 'undefined' || !window.$) {
    return;
  }

  if (window.AOS) {
    window.AOS.init({
      duration: 800,
      easing: 'slide',
    });
  }

  window.$(document).ready(function () {
    if (window.$('.first').selectpicker) {
      window.$('.first').selectpicker();
    }

    window.$('.uni').off('click.font').on('click.font', function () {
      window.$('.changeMe').css('font-family', 'Masterpiece Uni Sans,Myanmar3');
    });

    window.$('.zaw').off('click.font').on('click.font', function () {
      window.$('.changeMe').css('font-family', 'Zawgyi-One');
    });

    if (window.screen.width < 900) {
      window.$('.collapse').removeClass('show');
    }
  });

  setTimeout(function () {
    window.$('#ftco-loader').removeClass('show');
  }, 3000);

  if (window.$('#section-counter').length && window.$.fn.waypoint) {
    window.$('#section-counter').waypoint(function (direction) {
      if (direction === 'down' && !window.$(this.element).hasClass('ftco-animated')) {
        const commaSeparator = window.$.animateNumber.numberStepFactories.separator(',');
        window.$('.number').each(function () {
          const $this = window.$(this);
          const num = $this.data('number');
          $this.animateNumber(
            {
              number: num,
              numberStep: commaSeparator,
            },
            7000
          );
        });
      }
    }, { offset: '95%' });
  }

  if (window.$.fn.waypoint) {
    window.$('.ftco-animate').waypoint(function (direction) {
      if (direction === 'down' && !window.$(this.element).hasClass('ftco-animated')) {
        window.$(this.element).addClass('item-animate');
        setTimeout(function () {
          window.$('body .ftco-animate.item-animate').each(function (k) {
            const el = window.$(this);
            setTimeout(function () {
              const effect = el.data('animate-effect');
              if (effect === 'fadeIn') {
                el.addClass('fadeIn ftco-animated');
              } else if (effect === 'fadeInLeft') {
                el.addClass('fadeInLeft ftco-animated');
              } else if (effect === 'fadeInRight') {
                el.addClass('fadeInRight ftco-animated');
              } else {
                el.addClass('fadeInUp ftco-animated');
              }
              el.removeClass('item-animate');
            }, k * 50, 'easeInOutExpo');
          });
        }, 1000);
      }
    }, { offset: '95%' });
  }

  window.$('.yk-btn[data-id]').off('click.toggle').on('click.toggle', function () {
    const dyn = window.$(this).attr('data-id');
    window.$('#' + dyn).toggleClass('yk-btn-active');
  });
}
