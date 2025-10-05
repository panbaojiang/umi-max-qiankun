import { Component } from 'react';
import './styles/index.less';
import home from '@/assets/images/welcome.png';

class Home extends Component {
  render() {
    return (
      <main className='analsis'>
        <div className='imgbox'>
          <img src={home} alt='' />
        </div>
      </main>
    );
  }
}

export default Home;
