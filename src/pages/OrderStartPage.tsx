import { useOrder } from '../context/OrderContext'
import Icon from '../components/Icon'

export default function OrderStartPage() {
  const { go, startDraft, busy, config } = useOrder()
  return (
    <main key="start" className="start-content page-transition">
      <p className="eyebrow">주문 시작하기</p>
      <h1>어떻게 시작할까요?</h1>
      <div className="start-cards">
        <article>
          <div className="start-card-intro">
            <button type="button" className="start-icon" aria-label="주문서 작성하러가기" disabled={busy || !config} onClick={startDraft}>
              <Icon name="plus" />
            </button>
            <h2>처음 작성하시나요?</h2>
          </div>
          <button className="button primary" disabled={busy || !config} onClick={startDraft}>
            주문서 작성하러가기
          </button>
        </article>
        <article>
          <div className="start-card-intro">
            <button type="button" className="start-icon" aria-label="주문서 불러오기" onClick={() => go('load')}>
              <Icon name="external" />
            </button>
            <h2>작성하시던 주문서가 있나요?</h2>
          </div>
          <button className="button secondary" onClick={() => go('load')}>
            주문서 불러오기
          </button>
        </article>
      </div>
    </main>
  )
}
