import React, { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = mouseX - 6 + 'px'
        dotRef.current.style.top = mouseY - 6 + 'px'
      }
    }

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      if (followerRef.current) {
        followerRef.current.style.left = followerX - 18 + 'px'
        followerRef.current.style.top = followerY - 18 + 'px'
      }
      requestAnimationFrame(animate)
    }

    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.transform = 'scale(2.5)'
      if (followerRef.current) followerRef.current.style.transform = 'scale(1.5)'
    }
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.transform = 'scale(1)'
      if (followerRef.current) followerRef.current.style.transform = 'scale(1)'
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    animate()

    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  )
}
