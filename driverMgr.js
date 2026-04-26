class DriverMgr{
    static driverMgrInstance = null
    constructor(){
        this.driverMap = new Map()
    }

    static getDriverMgr(){
        if(!DriverMgr.driverMgrInstance){
            DriverMgr.driverMgrInstance = new DriverMgr()
        }
        return DriverMgr.driverMgrInstance
    }

    //get
    getDriver(){
        this.driverMap.get(driverName)
    }
    //set
    addDriver(driverName,driver){
        this.driverMap.set(driverName,driver)
    }
    getDriverMap(){
        return this.driverMap
    }
}

module.exports = DriverMgr