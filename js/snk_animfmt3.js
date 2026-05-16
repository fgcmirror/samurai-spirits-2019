$(window).load(function () {

  tl = new TimelineMax()
    .from(".loading_b", 0.5, {
      opacity: 1,
      ease: Circ
    })
    .to(".loading_b", 1, {
      opacity: 0
    })
    .to(".loading_b", 1, {
      visibility: 'hidden',
      ease: Sine
    })
    .to(".video", 3, {
      visibility: 'visible',
      ease: Sine
    }, "-=5")
    .staggerFrom(".sec5_introcopy li", 0.2, {
      opacity: 0,
      scale: 1.2,
      left: -110,
      ease: SlowMo.easeInOut
    }, 0.1, "-=1.5")
    .from(".sec5_introright", 1.1, {
      opacity: 0,
      scale: 1.2,
      left: -50,
      ease: SlowMo.easeInOut
    }, "-=1.6")
    .from(".sec5_textarea", 0.5, {
      opacity: 0,
      left: -20,
      ease: SlowMo.easeInOut
    }, "-=1.4")
});