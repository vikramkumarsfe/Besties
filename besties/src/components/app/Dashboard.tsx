import ReadPost from './post/ReadPost'
import WritePost from './post/WritePost'

const Dashboard = () => {
  return (
    <div className='space-y-8'>
      <WritePost />
      <ReadPost />
    </div>
  )
}

export default Dashboard