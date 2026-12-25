import { useState } from 'react'
import { Button } from '@/shared/ui/Button'
import styles from './InfoSkill.module.css'

export interface InfoSkillProps {
  title: string
  categoryLabel: string
  description: string
  images: string[]
  mode?: 'preview' | 'view'
  onEdit?: () => void
  onSubmit?: () => void
  onProposeExchange?: () => void
  className?: string
  textButton?: string
  hasExchangeProposal?: boolean
}

const EditIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#253017"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
)

export const InfoSkill = ({
  title,
  categoryLabel,
  description,
  images,
  mode = 'view',
  onEdit,
  onSubmit,
  onProposeExchange,
  className,
  textButton = 'Предложить обмен',
  hasExchangeProposal = false,
}: InfoSkillProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const safeImages = images.length > 0 ? images : ['']
  const currentImage = safeImages[activeIndex] ?? safeImages[0]
  const sideThumbnails = safeImages.slice(1, 4)
  const remainingCount = Math.max(0, safeImages.length - 4)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className={`${styles.card} ${className ?? ''}`}>
      <div className={styles.infoColumn}>
        <div>
          <div className={styles.headerGroup}>
            <h2 className={styles.title}>{title}</h2>
            <span className={styles.category}>{categoryLabel}</span>
          </div>
          <p className={styles.description}>{description}</p>
        </div>

        {mode === 'preview' ? (
          <div className={styles.actions}>
            <Button
              variant="secondary"
              icon={<EditIcon />}
              iconPosition="right"
              fullWidth
              onClick={onEdit}
            >
              Редактировать
            </Button>
            <Button variant="primary" fullWidth onClick={onSubmit}>
              Готово
            </Button>
          </div>
        ) : (
          <div className={styles.singleAction}>
            <Button 
              variant={hasExchangeProposal ? 'secondary' : 'primary'} 
              fullWidth
              onClick={onProposeExchange} 
              disabled={hasExchangeProposal}
            >
              {textButton}
            </Button>
          </div>
        )}
      </div>

      <div className={styles.gallery}>
        <div className={styles.mainImageWrapper}>
          {currentImage && (
            <img src={currentImage} alt={title} className={styles.mainImage} />
          )}

          {safeImages.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.navButton} ${styles.navPrev}`}
                onClick={handlePrev}
                aria-label="Предыдущее изображение"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M10 3.5 5.5 8 10 12.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                type="button"
                className={`${styles.navButton} ${styles.navNext}`}
                onClick={handleNext}
                aria-label="Следующее изображение"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 3.5 10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>

        {sideThumbnails.length > 0 && (
          <div className={styles.thumbnails}>
            {sideThumbnails.map((imgSrc, idx) => {
              const realIndex = idx + 1
              const isLastWithMore = idx === 2 && remainingCount > 0
              return (
                <button
                  key={`${imgSrc}-${realIndex}`}
                  type="button"
                  className={styles.thumbButton}
                  onClick={() => setActiveIndex(realIndex)}
                  aria-label={`Показать фото ${realIndex + 1}`}
                >
                  <img src={imgSrc} alt="" className={styles.thumbImage} />
                  {isLastWithMore && (
                    <span className={styles.moreOverlay}>+{remainingCount}</span>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
