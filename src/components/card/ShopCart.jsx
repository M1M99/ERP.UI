import { MinusCircleIcon, PlusCircleIcon } from 'lucide-react';
import React from 'react';
import styled from 'styled-components';

const CardShop = ({ product, onIncrease, onDecrease }) => {
    if (!product) return null;
    console.log('pp', product)
    return (
        <StyledWrapper>
            <div className="card">
                <div className="wrapper">
                    <div className="card-image">{product.images && <img className='w-full rounded-md' src={`http://localhost:8000${product.images[0].url}`} width={250} height={250}></img>}</div>
                    <div className="content">
                        <p className="title">{product.name}</p>
                        <p className="title price">{product.price}$</p>
                        <p />
                    </div>
                    <div className={"card-btn"}>
                        <Button onClick={onIncrease}>{<PlusCircleIcon />}</Button>{product.quantity}<Button onClick={onDecrease}>{<MinusCircleIcon />}</Button>
                    </div>
                </div>
            </div>
        </StyledWrapper>
    );
}

const StyledWrapper = styled.div`
  .card {
    width: 190px;
    height: 254px;
    background: #f5f5f5;
    padding: 14px 7px;
    border-radius: 10px;
    overflow: hidden;
    transition: all 0.3s;
    position: relative;
  }
  .wrapper {
    height: fit-content;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
  }
  .card-image {
    width: 100%;
    height: 170px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 5em;
    font-weight: 900;
    transition: all 0.3s;
  }
  .content {
    height: fit-content;
    display: flex;
    justify-content: center;
    flex-direction: column;
  }
  .title {
    font-size: 0.72em;
    text-transform: uppercase;
    font-weight: 500;
    color: #4d4d4d;
  }
  .price {
    font-size: 1em;
    font-weight: 700;
  }
  .old-price {
    font-size: 0.7em;
    text-decoration: line-through;
    color: #adadad;
  }
  .card-btn {
    display: flex;
    flex-direction: row;
    width: 100%;
    justify-content: center;
    gap: 10px;
    height: 40px;
    background-color: rgb(24, 24, 24);
    border: none;
    border-radius: 40px;
    color: white;
    transition: all 0.3s;
    cursor: pointer;
    font-weight: 500;
    align-items: center;
  }
  .card:hover .card-image {
    height: 120px;
  }
  .card:hover .card-btn {
    margin-top: 0;
  }
  .card-btn:hover {
    background-color: greenyellow;
    color: rgb(35, 35, 35);
  }
  .card:hover {
    background-color: white;
  }

  .tag {
    position: absolute;
    background-color: greenyellow;
    color: rgb(0, 0, 0);
    left: 12px;
    top: 12px;
    padding: 6px 12px;
    border-radius: 15px;
    font-size: 0.75em;
    font-weight: 500;
  }`;

const Button = styled.button`
    cursor: pointer;
    :hover{color:red}
`
export default CardShop;
