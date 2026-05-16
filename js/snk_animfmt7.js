$(window).load(function () {

  tl = new TimelineMax()
    .to(".video2", 0.5, {
      visibility: 'visible',
      ease: Power0.easeNone
    })
    .from(".loading_b", 0.5, {
      opacity: 1,
      ease: Circ
    })
    .to(".loading_b", 0.5, {
      opacity: 0
    })
    .to(".loading_b", 0.5, {
      visibility: 'hidden',
      ease: Sine
    })


    .from(".sec6_chara_street", 0.5, {
      opacity: 0,
      ease: Power0.easeInOut
    }, "-=0.8")
    .from(".sec6_chara_backimg", 0.3, {
      opacity: 0,
      top: -10,
      ease: Power4.easeOut
    }, "-=0.6")
    .from(".sec6_chara_name", 0.3, {
      opacity: 0,
      top: -5,
      ease: Expo.easeOut
    }, "-=0.4")
    .from(".charawrap_right_bottom", 0.5, {
      opacity: 0,
      ease: Power0.easeInOut
    }, "-=0.3")
    .from(".sec6_charaimg", 0.6, {
      opacity: 0,
      ease: Power0.easeInOut
    }, "-=0.2")
    .from(".sec6_chara_copy", 0.3, {
      opacity: 0,
      ease: Power0.easeInOut
    }, "-=0.1")
    .from(".chara_newtag", 0.1, {
      opacity: 0,
      scale: 5.8,
      rotation: -360,
      ease: SlowMo.easeInOut
    }, "-=0.3")

  var controller = new ScrollMagic.Controller();

  tween = new TimelineMax()
    .from(".sec7_tit", 0.5, {
      opacity: 0,
      ease: Circ
    }, "-=1.5")
    .staggerFrom('.characterselectlist li', 0.2, {
      opacity: 0,
      left: "-=30",
      repeat: 0,
      delay: .5,
      ease: Power1.easeOut,
      cycle: {
        x: [-100, 300, -400, 200]
      }
    }, .02, "-=1.3")


  var scene23 = new ScrollMagic.Scene({
      triggerElement: "#trigger23",
      reverse: false

    })

    .setTween(tween)
    //.addIndicators({name: "23 (duration: 0)"}) 
    .addTo(controller);

});