'use client'

import { useState, useEffect } from 'react'

interface TypingEffectProps {
  texts: string[]
  typingSpeed?: number
  deletingSpeed?: number
  delayBetweenTexts?: number
}

export default function TypingEffect({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenTexts = 2000
}: TypingEffectProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Ensure component only starts after hydration
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated || isPaused) return

    const timeout = setTimeout(() => {
      const fullText = texts[currentTextIndex]

      if (isDeleting) {
        setCurrentText(prev => prev.slice(0, -1))

        if (currentText === '') {
          setIsDeleting(false)
          setCurrentTextIndex(prev => (prev + 1) % texts.length)
        }
      } else {
        setCurrentText(prev => fullText.slice(0, prev.length + 1))

        if (currentText === fullText) {
          setIsPaused(true)
          setTimeout(() => {
            setIsPaused(false)
            setIsDeleting(true)
          }, delayBetweenTexts)
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, currentTextIndex, isDeleting, isPaused, isHydrated, texts, typingSpeed, deletingSpeed, delayBetweenTexts])

  // Show static text during SSR and initial render
  if (!isHydrated) {
    return (
      <span className="bg-gradient-primary bg-clip-text text-transparent">
        {texts[0]}
      </span>
    )
  }

  return (
    <span className="bg-gradient-primary bg-clip-text text-transparent">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
