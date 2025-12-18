import './style.css'
import { Tabs } from 'antd-mobile'
import { useTabs } from './useTab'
import HomeList from './homeList'


const Home=()=>{
    const {channels}=useTabs()
    return <div>
        <div className='tabContainer '>
            {/*tab切换栏区域*/}
            <Tabs>
                {channels.map(item=>
                (<Tabs.Tab title={item.name} key={item.id}>
                    {/* list组件 */}
                    <HomeList/>
                </Tabs.Tab>))}
            </Tabs>
        </div>
    </div>
}

export default Home