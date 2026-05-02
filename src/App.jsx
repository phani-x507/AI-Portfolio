import ScrollyVideo from 'scrolly-video/dist/ScrollyVideo.esm.jsx';

export default function App() {

  const bgvideo = './assets/video1.mp4';
  return <div className={'scrolly-container'} style={{ height: '300vh' }}>
    <ScrollyVideo src={bgvideo} />
    <h1>Hello</h1>
  </div>

}