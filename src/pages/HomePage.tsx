import { useOrder } from '../context/OrderContext'
import Icon from '../components/Icon'
import SiteFooter from '../components/SiteFooter'

export default function HomePage() {
  const { go } = useOrder()
  return (
    <>
      <main key="main" className="home-content page-transition">
        <h1>추억을 새로운 방식으로 기념하는 방법</h1>
        <p className="home-description">
          소중한 날의 사진과 이야기를 하나의 웹사이트로 만들어 드려요.
        </p>
        <img className="home-hero-image" src="/home-hero.png" width={1080} height={1080} alt="" />
        <button className="button primary home-cta" onClick={() => go('start')}>
          주문서 작성하러가기 <Icon name="arrow" />
        </button>
      </main>
      <SiteFooter />
    </>
  )
}
