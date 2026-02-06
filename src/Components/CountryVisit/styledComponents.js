import styled from 'styled-components'

export const MainContainer = styled.div`
  background-color: #1f1f2f;
  color: #f8fafc;
  min-height: 100vh;
  padding: 20px 50px;
  font-family: 'Roboto';
`

export const Heading = styled.h1`
  font-size: 24px;
  font-family: 'Roboto';
  font-weight: bold;
  margin-bottom: 20px;
`

export const CountriesContainer = styled.ul`
  background-color: #334155;
  max-height: 308px;
  margin: 0;
  padding: 0;
  overflow: auto;
  list-style-type: none;
`

export const CountryListItem = styled.li`
  color: #94a3b8;
  border: 1px solid #334155;
  border-radius: 5px;
  padding: 8px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const CountryName = styled.p`
  font-size: 18px;
  font-family: 'Roboto';
`

export const VisitButtton = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  width: 70px;
  border: none;
  border-radius: 5px;
  padding: 7px 10px;
  outline: none;
  cursor: pointer;
`

export const VisitedText = styled.p`
  color: #334155;
  font-size: 8px;
  font-family: 'Roboto';
  margin-right: 10px;
`

export const VisitedCountriesContainer = styled.ul`
  margin-top: 20px;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style-type: none;

  @media screen and (max-width: 768px) {
    justify-content: space-evenly;
  }
`

export const Thumbnail = styled.img`
  width: 100%;
`

export const VisitedCountryItem = styled.li`
  background-color: #1f1f2f;
  width: 340px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const VisitedCountryDetailsContainer = styled.div`
  width: 100%;
  margin-top: 8px;
  padding: 0 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const EmptyContainer = styled.div`
  width: 100%;
  margin-top: 68px;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const EmptyText = styled.p`
  color: #94a3b8;
  font-size: 24px;
  font-family: 'Roboto';
`

export const RemoveButton = styled.button`
  background-color: transparent;
  color: #334155;
  border: solid 1px #94a3b8;
  border-radius: 5px;
  padding: 5px 10px;
  cursor: pointer;
`
