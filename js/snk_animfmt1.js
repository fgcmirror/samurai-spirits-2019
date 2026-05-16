$(window).load(function () {

  tl = new TimelineMax()

    .from(".loading", 2, {
      opacity: 1,
      ease: Circ
    })
    .to(".loading", 1, {
      opacity: 0
    })
    .to(".loading", 1, {
      visibility: "hidden",
      ease: Sine
    })
    //.from("#mainmov", 1, {opacity:0,ease:Sine})
    //.from("#topvideo", 0.2, {opacity:0,ease:Sine},"-=2.5")
    .from(".sec_corner_right", 0.2, {
      opacity: 0,
      ease: Sine
    })
    .from(".sec_corner_left", 0.2, {
      opacity: 0,
      ease: Sine
    })

    .from(".portalbnr", 1.1, {
      opacity: 0,
      top: -50,
      left: -55,
      ease: Back.easeOut.config(0.4)
    }, "-=2.2")
    .from(".youtubebnr", 1.1, {
      opacity: 0,
      right: -55,
      ease: Back.easeOut.config(0.4)
    }, "-=1.2")
    .from(".newsbnr3", 0.6, {
      opacity: 0,
      left: -20,
      ease: Sine
    }, "-=1.8", "bnrwrp")
    .from(".newsbnr2", 0.6, {
      opacity: 0,
      left: -20,
      ease: Sine
    }, "-=1.6", "bnrwrp")
  .from(".newsbnr", 0.6, {
      opacity: 0,
      left: -20,
      ease: Sine
    }, "-=1.4", "bnrwrp")
  .from(".updatedicon ", 0.6, {
      opacity: 0
    }, "-=1.6", "bnrwrp")
    .from(".aboutbnr", 0.6, {
      opacity: 0,
      left: -20,
      ease: Sine
    }, "-=1.8", "bnrwrp")
    .from(".spmovie", 0.6, {
      opacity: 0,
      left: -20,
      ease: Sine
    }, "-=1.4")
    .from(".toplogo", 0.2, {
      opacity: 0,
      scale: 5,
      ease: Back.easeOut.config(0.4)
    }, "-=1.5")
    .from(".sprelease", 0.6, {
      opacity: 0,
      left: -20,
      ease: Sine
    }, "-=1.3")
  
  .from(".count", 0.9, {
      opacity: 0,
      top: -50,
      ease: SlowMo.ease.config(0.7, 0.7,  false)
    }, "-=1.0")

});