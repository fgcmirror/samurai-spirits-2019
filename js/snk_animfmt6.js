var controller = new ScrollMagic.Controller();

// 11回目

tween = new TimelineMax()
  .from('.sec5_hatashiaiwrp', 0.5, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  })



var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger11",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "11 (duration: 0)"}) 
  .addTo(controller);



// 12回目

tween = new TimelineMax()
  .from('.sec5_gamesystem1', 0.3, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  })
  .from('.sec5_gamesystem2', 0.3, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  }, "-=0.2")



var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger11_5",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "18 (duration: 0)"}) 
  .addTo(controller);



// 13回目

tween = new TimelineMax()
  .from('.sec5_gamesystem3_tit', 0.5, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  })
  .staggerFrom('.gmsys3l li', 0.2, {
    opacity: 0,
    left: -10,
    ease: SlowMo.easeInOut
  }, 0.1, "-=0.2")



var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger13",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "13 (duration: 0)"}) 
  .addTo(controller);


// 13.2回目

tween = new TimelineMax()
  .from('.sec5_gamesystem4_tit', 0.2, {
    opacity: 0,
    scale: 1.8,
    ease: SlowMo.easeInOut
  })
  .from('.sec5_gamesystem4_subtit', 0.2, {
    opacity: 0,
    scale: 1.8,
    ease: SlowMo.easeInOut
  })
  .staggerFrom('.gmsys4l li', 0.2, {
    opacity: 0,
    left: -5,
    ease: Power0.easeNone
  }, 0.1, '-=0.5')



var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger13_2",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "14 (duration: 0)"}) 
  .addTo(controller);


// 14回目

tween = new TimelineMax()
  .from('.sec5_gamesystem5right', 0.5, {
    opacity: 0,
    ease: Sine
  }, 'top')
  .from('.sec5_gmsys5_leftback', 0.5, {
    opacity: 0,
    ease: Sine
  }, 'top')
  .from('.sec5_gmsys5_leftwhiteborder', 0.2, {
    opacity: 0,
    scale: 1.8,
    ease: SlowMo.easeInOut
  })
  .from('.sec5_gmsys5_leftscan', 0.2, {
    opacity: 0,
    ease: Sine
  })
  .fromTo('.sec5_gmsys5_leftscan2', 0.2, {
    opacity: 0,
    scale: 1.1,
    ease: SlowMo.easeInOut
  }, {
    opacity: 1,
    rotation: 50,
    delay: .30,
    ease: SlowMo.easeInOut
  })
  .from('.sec5_gmsys5_dataavater', 0.5, {
    opacity: 0,
    ease: Sine,
    delay: .10,
  }, 'avater')
  .from('.sec5_gmsys5_ownavater', 0.5, {
    opacity: 0,
    ease: Sine,
    delay: .10,
  }, 'avater')
  .staggerFrom('.gmsys5l li', 0.2, {
    opacity: 0,
    left: -5,
    ease: Power0.easeNone
  }, 0.1, "-=1.1")
  .from('.sec5_gmsys5_worldavater', 0.2, {
    opacity: 0,
    left: 100,
    ease: Sine,
    delay: .20,
  }, "-=1.2")





var scene2 = new ScrollMagic.Scene({
    triggerElement: "#trigger14",
    reverse: false


  })

  .setTween(tween)
  //.addIndicators({name: "15 (duration: 0)"}) 
  .addTo(controller);