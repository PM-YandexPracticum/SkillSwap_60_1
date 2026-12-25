import { ModalNotification } from '@/shared/ui/ModalNotification';

interface NotificationUIProps {
  messages: string[]
}

export function NotificationUI({ messages }: NotificationUIProps) {
  return (
    <>
      {messages.map((message, index) => (
        <ModalNotification
          key={index}
          title={`Вы предложили обмен ${message}`}
          subtitle="Вы предложили обмен"
          date="вчера"
          hasButton={false}
        />
      ))}
    </>
  )
}