import React from 'react'
import styled from 'styled-components'
import Women from '../img/women.png'
import AnimatedSharpes from './AnimatedSharpes'

const Container = styled.div`
    height: calc(100vh - 50px);
    display:flex;
    padding: 20px;
`
const Left = styled.div`
    width:60%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content:center;
`
const Title = styled.h1`
    width: 60%;
    font-size: 60px;
`
const Desc = styled.p`
    width: 60%;
    font-size:20px;
    margin-top:-15px;
`
const Info = styled.div`
    width: 60%;
    display: flex;
    margin-top:50px;
    justify-content: space-between;
    align-items: center;
`
const Button = styled.button`
    padding: 15px;
    background-color: darkblue;
    color: white;
    border-radius: 10px;
    font-weight: bold;
    border: none;
    letter-spacing: 2px;
    cursor: pointer;
`
const Contact = styled.div`
    display: flex;
    flex-direction: column;    
`
const Phone = styled.span`
    color: #f0667d;
    font-weight: bold;
`
const ContactText = styled.span`
    color: gray;
`
const Right = styled.div`
    width:40%;
`
const Image = styled.img`
    width: 120%;
`
const Intro = () => {
  return <Container>
            <Left>
                <Title>Adventures in creative age</Title>
                <Desc>We believe that designing products and services in close partnership 
                      with our clients is the only way to have a real impact on 
                      their business.</Desc>
                <Info>
                    <Button>START A PROJECT</Button>
                    <Contact>
                        <Phone>Call Us 0346 80 - 2234</Phone>
                        <ContactText>For any question or concern</ContactText>
                    </Contact>
                </Info>
            </Left>
            <Right><Image src ={Women}/></Right>
            <AnimatedSharpes/>
  </Container>
};

export default Intro;