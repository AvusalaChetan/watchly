import Button from '../../../../shared/ui/components/Button'

const ReqBar = () => {
  return (
    <div className='rounded-lg border-(--muted) flex items-center justify-between border px-4 py-2 w-full mx-auto'>
        <p>name</p>
        <div className='flex gap-4'>
            <Button className='bg-(--success) hover:bg-(--success-hover)'>Accept</Button>
            <Button>Reject</Button>
        </div>
    </div>
  )
}

export default ReqBar