class RiderMgr{
    static riderMgrInstance = null

    constructor(){
        this.ridersMap = new Map()
    }

    static getRiderMgr(){
        if(!RiderMgr.riderMgrInstance){
            RiderMgr.riderMgrInstance = new RiderMgr();
        }
        return RiderMgr.riderMgrInstance
    }

    addRider(riderName,rider){
        this.ridersMap.set(riderName,rider)
    }
    getRider(riderName){
        return this.ridersMap.get(riderName)
    }

}

GPUShaderModule.exports = RiderMgr