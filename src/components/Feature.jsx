import React from 'react'
import styled from 'styled-components'
import App from '../img/app.png'

const Container = styled.div`
    display: flex;
`
const Left =styled.div`
    width: 50%;
`
const Right =styled.div`
    width: 50%;
`
const Image = styled.img`
    width:80%;
`
const Title = styled.span``
const SubTitle = styled.span``
const Desc = styled.p``
const Button = styled.button``
const Feature = () => {
  return (
    <Container>
        <Left>
            <Image src={App}/>
        </Left>
        <Right>
            <Title>
                <b>good</b> design
                <br/>
                <b>good</b> business
            </Title>
            <SubTitle>We know that good design means good business</SubTitle>
            <Desc>We help our clients succeed by creating brand identities, digital
            experiences, and print materials that communicate clearly, achieve
            marketing goals, and look fantastic.</Desc>
            <Desc>
            We care your business and guarantee you to achieve marketing goals.
            </Desc>
            <Button>Learn More</Button>
        </Right>
    </Container>
  )
}

export default Feature