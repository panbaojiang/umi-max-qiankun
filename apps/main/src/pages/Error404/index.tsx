import React from 'react';
import { useNavigate } from '@umijs/max';

import './index.less';
import error404 from '@/assets/images/404.png';
import { getCookies } from '@witok/core';
import { TOKEN } from '@/constants';

const Error: React.FC = () => {
  const navigate = useNavigate();
  const token = getCookies(TOKEN);
  const gotBack=()=>{
    if(token){
      navigate('/home');
    }else{
      navigate('/login');
    }
  }
  return (
    <div className='error404'>
      <div className='error_main'>
        <div className='errorImg'>
          <img src={error404} alt='' />
        </div>
        <div className='errorText'>
          <h1>404</h1>
          <h2>UN ON! 页面丢失啦</h2>
          <p>别灰心，可能是网址输入错误或页面不存在，请返回主页</p>
          <button onClick={gotBack}>返回主页</button>
        </div>
      </div>
    </div>
  );
};

export default Error;
