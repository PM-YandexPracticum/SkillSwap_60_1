import { type ReactNode } from 'react'
import { Modal } from '../Modal/Modal'
import style from './ModalApproved.module.css'
import { Button } from '../Button'

export interface ModalApprovedProps {
  isOpen: boolean
  onClose?: () => void
  imageSrc: string
  title: string
  children: ReactNode
  alt?: string
  buttonText?: string
}

export const ModalApproved = ({
  isOpen,
  onClose,
  imageSrc,
  title,
  children,
  alt = '',
  buttonText = 'Готово',
}: ModalApprovedProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <img src={imageSrc} className={style.icon} alt={alt} />
      <h2 className={style.title}>{title}</h2>
      <div className={style.description}>{children}</div>
      <Button
        variant="primary"
        fullWidth
        onClick={onClose}
        className={style.button}
      >
        {buttonText}
      </Button>
    </Modal>
  )
}