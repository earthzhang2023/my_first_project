// Copyright(c) 2024 Beijing Yingfei Networks Technology Co.Ltd. All rights reserved.
package convert

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"time"
)

// JSON 根结构体
type ResponseData struct {
	ErrNum   int    `json:"ErrNum"`
	ErrMsg   string `json:"ErrMsg"`
	Data     Data   `json:"Data"`
	Version  string `json:"Version"`
	Sign     string `json:"Sign"`
	WorkMode string `json:"WorkMode"`
}

type Data struct {
	VirtualServer VirtualServer     `json:"virtual_server"`
	ServerPools   []NLBServerPool   `json:"server_pools"` // null
	Clusters      []Cluster         `json:"clusters"`
	SubClusters   []SubCluster      `json:"sub_clusters"`
	InstancePools []InstancePool    `json:"instance_pools"` // null
	RouteRules    RouteRules        `json:"route_rules"`
	HeaderRules   HeaderRules       `json:"header_rules"`
	RewriteRules  RewriteRules      `json:"rewrite_rules"`
	RedirectRules RedirectRules     `json:"redirect_rules"`
	ReqLimitRules ReqLimitRulesData `json:"req_limit_rules"`
}

type NLBServerPool struct {
	ID                      int64
	Name                    string
	ProductID               int64
	NLBClusterID            int64
	Servers                 string
	IPType                  int32
	Description             string
	VXLAN                   bool
	CreateTime              time.Time
	UpdateTime              time.Time
	EnableServerPriority    bool
	MinimumAvailableServers int
}

type VirtualServer struct {
	ID                             int    `json:"ID"`
	Name                           string `json:"Name"`
	VIP                            string `json:"VIP"`
	VPort                          string `json:"VPort"`
	Protocol                       int    `json:"Protocol"`
	Enable                         int    `json:"Enable"`
	ProductID                      int    `json:"ProductID"`
	NLBClusterID                   int    `json:"NLBClusterID"`
	ServerPoolID                   int    `json:"ServerPoolID"`
	Description                    string `json:"Description"`
	Scheduler                      int    `json:"Scheduler"`
	TCPOptionAddress               int    `json:"TCPOptionAddress"`
	ProxyProtocolV2                int    `json:"ProxyProtocolV2"`
	UDPAddressNewTTM               int    `json:"UDPAddressNewTTM"`
	SessionSync                    int    `json:"SessionSync"`
	SessionSyncInterval            int    `json:"SessionSyncInterval"`
	TCPOptionMSSToClient           int    `json:"TCPOptionMSSToClient"`
	TCPOptionMSSToServer           int    `json:"TCPOptionMSSToServer"`
	EstablishedTimeout             int    `json:"EstablishedTimeout"`
	BandWidthMaxIn                 int    `json:"BandWidthMaxIn"`
	BandWidthMaxOut                int    `json:"BandWidthMaxOut"`
	CpsMax                         int    `json:"CpsMax"`
	LastServerPoolID               int    `json:"LastServerPoolID"`
	StickySessionEnable            bool   `json:"StickySessionEnable"`
	StickySessionType              string `json:"StickySessionType"`
	StickySessionTimeout           int    `json:"StickySessionTimeout"`
	StickySessionSourceIPPrefixLen int    `json:"StickySessionSourceIPPrefixLen"`
	StickySessionSyncEnable        bool   `json:"StickySessionSyncEnable"`
	StickySessionSyncInterval      int    `json:"StickySessionSyncInterval"`
	SessionMax                     int    `json:"SessionMax"`
	HealthCheckType                int    `json:"HealthCheckType"`
	HealthCheckInterval            int    `json:"HealthCheckInterval"`
	HealthCheckRetransmit          int    `json:"HealthCheckRetransmit"`
	HealthCheckFailureThreshold    int    `json:"HealthCheckFailureThreshold"`
	HealthCheckRecoveryThreshold   int    `json:"HealthCheckRecoveryThreshold"`
	HealthCheckTimeout             int    `json:"HealthCheckTimeout"`
	HealthCheckData                string `json:"HealthCheckData"`
	HealthCheckResult              string `json:"HealthCheckResult"`
	HealthCheckDataHTTP            string `json:"HealthCheckDataHTTP"`
	SynProxy                       int    `json:"SynProxy"`
	SynProxyWaitClientData         int    `json:"SynProxyWaitClientData"`
	TCPOptionSACK                  int    `json:"TCPOptionSACK"`
	TCPOptionWScale                int    `json:"TCPOptionWScale"`
	TCPOptionTimestamp             int    `json:"TCPOptionTimestamp"`
	TCPResetClient                 int    `json:"TCPResetClient"`
	TCPResetServer                 int    `json:"TCPResetServer"`
	TCPResetFast                   int    `json:"TCPResetFast"`
	TCPResetNoConnection           int    `json:"TCPResetNoConnection"`
	TCPTimeoutNone                 int    `json:"TCPTimeoutNone"`
	TCPTimeoutSynSent              int    `json:"TCPTimeoutSynSent"`
	TCPTimeoutSynRecv              int    `json:"TCPTimeoutSynRecv"`
	TCPTimeoutSynAck               int    `json:"TCPTimeoutSynAck"`
	TCPTimeoutFinWait              int    `json:"TCPTimeoutFinWait"`
	TCPTimeoutTimeWait             int    `json:"TCPTimeoutTimeWait"`
	TCPTimeoutClose                int    `json:"TCPTimeoutClose"`
	TCPTimeoutCloseWait            int    `json:"TCPTimeoutCloseWait"`
	TCPTimeoutLastAck              int    `json:"TCPTimeoutLastAck"`
	TCPTimeoutListen               int    `json:"TCPTimeoutListen"`
	TCPTimeoutLast                 int    `json:"TCPTimeoutLast"`
	AccessControlMode              int    `json:"AccessControlMode"`
	AccessControlIPAddrID          int    `json:"AccessControlIPAddrID"`
	Sign                           string `json:"Sign"`
	Version                        int    `json:"Version"`
	NATMode                        string `json:"NATMode"`
}

type Cluster struct {
	ID                       int                       `json:"ID"`
	Name                     string                    `json:"Name"`
	Description              string                    `json:"Description"`
	Ready                    bool                      `json:"Ready"`
	ProductID                int                       `json:"ProductID"`
	Bundle                   string                    `json:"Bundle"`
	Basic                    Basic                     `json:"Basic"`
	StickySessions           StickySessions            `json:"StickySessions"`
	SubClusters              []SubClusterInList        `json:"SubClusters"`
	BalanceMode              string                    `json:"BalanceMode"`
	MinimumAvailableInstance int                       `json:"MinimumAvailableInstance"`
	EnableInstancePriority   bool                      `json:"EnableInstancePriority"`
	AutoLb                   bool                      `json:"AutoLb"`
	AutoScheduler            AutoScheduler             `json:"AutoScheduler"`
	ManualScheduler          map[string]map[string]int `json:"ManualScheduler"` // 空对象
	PassiveHealthCheck       PassiveHealthCheck        `json:"PassiveHealthCheck"`
	ActiveHealthCheck        ActiveHealthCheckData     `json:"ActiveHealthCheck"` // null
}

type Basic struct {
	Protocol               string     `json:"Protocol"`
	Connection             Connection `json:"Connection"`
	Retries                Retries    `json:"Retries"`
	Buffers                Buffers    `json:"Buffers"`
	Timeouts               Timeouts   `json:"Timeouts"`
	ErrorStatusCode        string     `json:"ErrorStatusCode"`
	DisableSniff           bool       `json:"DisableSniff"`
	OutlierDetectionHeader string     `json:"OutlierDetectionHeader"`
	HTTPSRAHost            string     `json:"HTTPSRAHost"`
	HTTPSRSCertVerify      bool       `json:"HTTPSRSCertVerify"`
	HTTPSClientCertName    string     `json:"HTTPSClientCertName"`
}

type Connection struct {
	MaxIdleConnPerRs    int  `json:"MaxIdleConnPerRs"`
	CancelOnClientClose bool `json:"CancelOnClientClose"`
	MaxConnsPerHost     int  `json:"MaxConnsPerHost"`
}

type Retries struct {
	MaxRetryInSubcluster    int `json:"MaxRetryInSubcluster"`
	MaxRetryCrossSubcluster int `json:"MaxRetryCrossSubcluster"`
}

type Buffers struct {
	ReqWriteBufferSize int `json:"ReqWriteBufferSize"`
	ReqFlushInterval   int `json:"ReqFlushInterval"`
	ResFlushInterval   int `json:"ResFlushInterval"`
}

type Timeouts struct {
	TimeoutConnServ        int `json:"TimeoutConnServ"`
	TimeoutResponseHeader  int `json:"TimeoutResponseHeader"`
	TimeoutReadbodyClient  int `json:"TimeoutReadbodyClient"`
	TimeoutReadClientAgain int `json:"TimeoutReadClientAgain"`
	TimeoutWriteClient     int `json:"TimeoutWriteClient"`
}

type StickySessions struct {
	SessionSticky      bool   `json:"SessionSticky"`
	SessionEnable      bool   `json:"SessionEnable"`
	HashStrategy       int    `json:"HashStrategy"`
	HashHeader         string `json:"HashHeader"`
	EnableSSLSessionID bool   `json:"EnableSSLSessionID"`
}

type SubClusterInList struct {
	ID           int          `json:"ID"`
	Name         string       `json:"Name"`
	ProductID    int          `json:"ProductID"`
	Bundle       string       `json:"Bundle"`
	ClusterID    int          `json:"ClusterID"`
	Cluster      interface{}  `json:"Cluster"` // null
	InstancePool InstancePool `json:"InstancePool"`
	IDC          IDC          `json:"IDC"`
	Capacity     int          `json:"Capacity"`
	Enabled      bool         `json:"Enabled"`
	Ready        bool         `json:"Ready"`
	Description  string       `json:"Description"`
	Tag          int          `json:"Tag"`
}

type InstancePool struct {
	ID        int            `json:"ID"`
	Name      string         `json:"Name"`
	Ready     bool           `json:"Ready"`
	IDC       IDC            `json:"IDC"`
	ProductID int            `json:"ProductID"`
	Instances []InstanceData `json:"Instances"`
	Tag       int            `json:"Tag"`
	Bundle    string         `json:"Bundle"`
}

type IDC struct {
	ID              int    `json:"ID"`
	Name            string `json:"Name"`
	SubRegionID     int    `json:"SubRegionID"`
	ManualAvailable bool   `json:"ManualAvailable"`
	Available       bool   `json:"Available"`
}

type InstanceData struct {
	Name      string `json:"Name"`
	Addr      string `json:"Addr"`
	Port      int    `json:"Port"`
	Ports     Ports  `json:"Ports"`
	Weight    int    `json:"Weight"`
	Disable   bool   `json:"Disable"`
	IpOffline bool   `json:"ip_offline"`
	Priority  int    `json:"priority"`
}

type Ports struct {
	Default int `json:"Default"`
}

type AutoScheduler struct {
	MaxRegionLoad         int            `json:"MaxRegionLoad"`
	MaxBlackholeLoad      int            `json:"MaxBlackholeLoad"`
	BlackholeEnabled      bool           `json:"BlackholeEnabled"`
	Capacity              map[string]int `json:"Capacity"`
	RegionConnectivity    string         `json:"RegionConnectivity"`
	CrossRegionCostFactor string         `json:"CrossRegionCostFactor"`
	SkipSameRegioAlloc    bool           `json:"SkipSameRegioAlloc"`
}

type PassiveHealthCheck struct {
	Schema          string `json:"Schema"`
	Interval        int    `json:"Interval"`
	Failnum         int    `json:"Failnum"`
	Succnum         int    `json:"Succnum"`
	Statuscode      int    `json:"Statuscode"`
	Host            string `json:"Host"`
	Uri             string `json:"Uri"`
	StatuscodeRange string `json:"StatuscodeRange"`
}

type SubCluster struct {
	ID           int          `json:"ID"`
	Name         string       `json:"Name"`
	ProductID    int          `json:"ProductID"`
	Bundle       string       `json:"Bundle"`
	ClusterID    int          `json:"ClusterID"`
	Cluster      interface{}  `json:"Cluster"` // null
	InstancePool InstancePool `json:"InstancePool"`
	IDC          IDC          `json:"IDC"`
	Capacity     int          `json:"Capacity"`
	Enabled      bool         `json:"Enabled"`
	Ready        bool         `json:"Ready"`
	Description  string       `json:"Description"`
	Tag          int          `json:"Tag"`
}

type RouteRules struct {
	Vars              []ConditionVar     `json:"Vars"`
	BasicRouteRules   []BasicRouteRule   `json:"BasicRouteRules"`
	AdvanceRouteRules []AdvanceRouteRule `json:"AdvanceRouteRules"`
	DefaultRouteRule  DefaultRouteRule   `json:"DefaultRouteRule"`
	RouteCases        RouteRuleCase      `json:"RouteCases"` // null
}

type ConditionVar struct {
	Name        string
	Description string
	Expression  string
}

type RouteRuleCase struct {
	Description   string            `json:"Description"`
	URL           string            `json:"URL"`
	Method        string            `json:"Method"`
	Header        map[string]string `json:"Header"`
	ExpectCluster string            `json:"ExpectCluster"`
	ExpectAction  *RouteAction      `json:"ExpectAction"`
}

type RouteAction struct {
	Forward           *ActionForward           `json:"Forward"`
	GoToAdvancedRules *ActionGoToAdvancedRules `json:"GoToAdvancedRules"`
	Redirect          *ActionRedirect          `json:"Redirect"`
	Response          *ActionResponse          `json:"Response"`
}

type ActionResponse struct {
	StatusCode  string `json:"StatusCode"`
	ContentType string `json:"ContentType"`
	Body        string `json:"Body"`
}

type ActionRedirect struct {
	URL string `json:"URL"`
}

type ActionGoToAdvancedRules struct {
}

type ActionForward struct {
	ClusterName string `json:"ClusterName"`
	URL         string `json:"URL"`
}

type BasicRouteRule struct {
	ID          int      `json:"ID"`
	Name        string   `json:"Name"`
	BundleName  string   `json:"BundleName"`
	HostNames   []string `json:"HostNames"`
	Paths       []string `json:"Paths"`
	ClusterName string   `json:"ClusterName"`
	ClusterID   int      `json:"ClusterID"`
	Description string   `json:"Description"`
	VIP         string   `json:"VIP"`
	VPort       string   `json:"VPort"`
	RuleType    string   `json:"RuleType"`
}

type AdvanceRouteRule struct {
	ID               int    `json:"ID"`
	Name             string `json:"Name"`
	BundleName       string `json:"BundleName"`
	Description      string `json:"Description"`
	Expression       string `json:"Expression"`
	ExpandExpression string `json:"ExpandExpression"`
	ClusterName      string `json:"ClusterName"`
	ClusterID        int    `json:"ClusterID"`
}

type DefaultRouteRule struct {
	Cmd         string   `json:"Cmd"`
	Params      []string `json:"Params"`
	Description string   `json:"Description"`
}

type HeaderRules struct {
	Rules []HeaderRule `json:"Rules"`
	Cases ModTestCase  `json:"Cases"` // null
}

type ModTestCase struct {
	Name string

	Method string

	URL       string
	ExpectURL string

	ReqHeaders       map[string]string
	ExpectReqHeaders map[string]string

	RspHeaders       map[string]string
	ExpectRspHeaders map[string]string

	ExpectResponseStatus int
	IsDeleted            int
}

type HeaderRule struct {
	ID          int          `json:"ID"`
	Name        string       `json:"Name"`
	BundleName  string       `json:"BundleName"`
	ProductID   int          `json:"ProductID"`
	Cond        string       `json:"Cond"`
	Actions     []ActionData `json:"Actions"`
	IsLast      bool         `json:"IsLast"`
	Description string       `json:"Description"`
	UpdateAt    string       `json:"UpdateAt"`
}

type ActionData struct {
	Cmd    string   `json:"Cmd"`
	Params []string `json:"Params"`
}

type RewriteRules struct {
	FoundProductRules  []RewriteRule `json:"FoundProductRules"`
	AfterLocationRules []RewriteRule `json:"AfterLocationRules"`
	Cases              ModTestCase   `json:"Cases"` // null
}

type RewriteRule struct {
	Cond        string       `json:"Cond"`
	Actions     []ActionData `json:"Actions"`
	Last        bool         `json:"Last"`
	Name        string       `json:"Name"`
	BundleName  string       `json:"BundleName"`
	Description string       `json:"Description"`
}

type RedirectRules struct {
	Rules []RedirectRule `json:"Rules"`
	Cases ModTestCase    `json:"Cases"` // null
}

type RedirectRule struct {
	ID             int          `json:"ID"`
	Name           string       `json:"Name"`
	BundleName     string       `json:"BundleName"`
	ProductID      int          `json:"ProductID"`
	Cond           string       `json:"Cond"`
	ResponseStatus int          `json:"ResponseStatus"`
	Actions        []ActionData `json:"Actions"`
	Description    string       `json:"Description"`
	Status         int          `json:"Status"`
	UpdateAt       string       `json:"UpdateAt"`
}

type ReqLimitRulesData struct {
	ConnRules []ReqLimitRuleData `json:"ConnRules"` // null
	ReqRules  []ReqLimitRuleData `json:"ReqRules"`
	Files     map[string][]byte  `json:"Files"` // null
}

type ReqLimitRuleData struct {
	Cond              string         `json:"Cond"`
	Action            ReqLimitAction `json:"Action"`
	SignKeys          SignKeysData   `json:"SignKeys"`
	Name              string         `json:"Name"`
	CheckPeriod       int            `json:"CheckPeriod"`
	Threshold         int            `json:"Threshold"`
	CheckMethod       int            `json:"CheckMethod"`
	CheckParams       string         `json:"CheckParams"`
	BundleName        string         `json:"BundleName"`
	Description       string         `json:"Description"`
	DefaultThreshold  int            `json:"DefaultThreshold"`
	ClusterThresholds map[string]int `json:"ClusterThresholds"`
}

type SignKeysData struct {
	UseSocketIP bool `json:"UseSocketIP"`
	UseClientIP bool `json:"UseClientIP"`

	UseConnectID bool `json:"UseConnectID"`

	UseURL    bool   `json:"UseURL"`
	UseHost   bool   `json:"UseHost"`
	UsePath   bool   `json:"UsePath"`
	URLRegexp string `json:"URLRegexp"`

	// use full http headers
	UseHeaders bool `json:"UseHeaders"`

	// if key is configured here but not exist in request
	// do not generate signature for this request
	Query  []string `json:"Query"`
	Header []string `json:"Header"`
	Cookie []string `json:"Cookie"`
}

type ReqLimitAction struct {
	Cmd    string   `json:"Cmd"`
	Params []string `json:"Params"`
}

type ActiveHealthCheckData struct {
	MonitorsPattern          string        `json:"MonitorsPattern"`
	Monitors                 []MonitorData `json:"Monitors"`
	ObServer                 ObServerData  `json:"ObServer"`
	HealthCheckTemplateNames []string      `json:"HealthCheckTemplateNames"`
}
type MonitorData struct {
	Name string `json:"Name"`
	Desc string `json:"Desc"`

	Type      string `json:"Type"`
	CheckPort int    `json:"CheckPort"`

	Cycle            int32 `json:"Cycle"`
	TimeOut          int32 `json:"TimeOut"`
	FailThreshold    int32 `json:"FailThreshold"`
	SuccessThreshold int32 `json:"SuccessThreshold"`

	Details *MonitorDetailsData `json:"Details"`
}
type ObServerData struct {
	SelectedOnly      bool     `json:"SelectedOnly"`
	SelectedObServers []string `json:"SelectedObServers"`
}
type MonitorDetailsData struct {
	DnsServer *string `json:"DnsServer"`
	Domain    *string `json:"Domain"`
	LabelType *string `json:"LabelType"`

	UserName *string `json:"UserName"`
	PassWord *string `json:"PassWord"`

	Method          *string `json:"Method"`
	Host            *string `json:"Host"`
	Path            *string `json:"Path"`
	StatusCode      *int    `json:"StatusCode`
	StatuscodeRange *string `json:"StatuscodeRange"`

	RedirectLimit *int              `json:"RedirectLimit"`
	Header        map[string]string `json:"Header"`
	ReqContent    *string           `json:"ReqContent"`
	RespContent   *string           `json:"RespContent"`
}

func ParseServiceConfigData(configDataFile string, outputFile string) {
	// 读取 JSON 文件
	//filePath := "getdata.json"
	jsonData, err := ioutil.ReadFile(configDataFile)
	if err != nil {
		log.Fatalf("读取文件失败: %v", err)
	}

	// 解析 JSON
	var response ResponseData
	err = json.Unmarshal(jsonData, &response)
	if err != nil {
		log.Fatalf("解析 JSON 失败: %v", err)
	}

	// 打印解析结果（示例）
	fmt.Printf("错误码: %d\n", response.ErrNum)
	fmt.Printf("错误信息: %s\n", response.ErrMsg)
	fmt.Printf("虚拟服务器名称: %s\n", response.Data.VirtualServer.Name)
	fmt.Printf("VIP: %s\n", response.Data.VirtualServer.VIP)
	fmt.Printf("VPort: %s\n", response.Data.VirtualServer.VPort)

	// 打印集群信息
	fmt.Printf("集群数量: %d\n", len(response.Data.Clusters))
	for i, cluster := range response.Data.Clusters {
		fmt.Printf("集群 %d: %s (ID: %d)\n", i+1, cluster.Name, cluster.ID)
	}

	// 打印子集群信息
	fmt.Printf("子集群数量: %d\n", len(response.Data.SubClusters))

	// 打印路由规则
	fmt.Printf("基本路由规则数量: %d\n", len(response.Data.RouteRules.BasicRouteRules))
	fmt.Printf("高级路由规则数量: %d\n", len(response.Data.RouteRules.AdvanceRouteRules))

	// 打印头部规则
	fmt.Printf("头部规则数量: %d\n", len(response.Data.HeaderRules.Rules))

	// 可以继续访问其他字段...

	// 验证解析
	fmt.Println("\nJSON 解析成功！")
}
