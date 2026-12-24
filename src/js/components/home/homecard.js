import {Link} from 'react-router-dom'
import PropTypes from 'prop-types'
import '../../../css/home/homecard.css'

export default function HomeCard(props){
    const {cardUrl, cardName, cardContent} = props
    const List = cardContent.map(item => (
      <div className="home-card-item" key={item.id}>
        {item.external
          ? <a href={item.url}>{item.title}</a>
          : <Link to={item.url}>{item.title}</Link>}
      </div>
    ))
    return (
      <div className="home-card">
        <div className="home-card-title"><Link to={cardUrl}>{cardName}</Link></div>
        <div className="home-card-content">
          {List}
        </div>
      </div>
    )
  }

HomeCard.defaultProps = {
  cardName: 'Card Name',
  cardUrl: 'Card Url',
  cardContent: [],
};

HomeCard.propTypes = {
  cardUrl:PropTypes.string,
  cardName:PropTypes.string,
  cardContent:PropTypes.array
}

