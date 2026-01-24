// Copyright(c) 2024 Beijing Yingfei Networks Technology Co.Ltd. All rights reserved.
package convert

// ProductServiceConfigsCreateParam 创建入参
// Auto Gen By ctrl, Modify as U Need
type ProductServiceConfigsCreateParam struct {
	ConfigName    *string              `json:"config_name" validate:"required,min=2,max=512"`
	Entry         *ServiceConfigsEntry `json:"entry" validate:"required"`
	VirtualServer *VirtualServerEntry  `json:"virtual_server" validate:"required,dive"`
	Clusters      []ClusterEntry       `json:"clusters" validate:"dive"`
	Rules         *RulesEntry          `json:"rules" validate:"omitempty,dive"`
}

type ServiceConfigsEntry struct {
	Type  string `json:"type" validate:"required,min=2,max=128,oneof=vip"`
	Vip   string `json:"vip" validate:"required,min=2,max=128"`
	Vport string `json:"vport" validate:"required,min=2,max=128"`
}

type VirtualServerEntry struct {
	NLBClusterName      *string        `json:"nlb_cluster_name" uri:"nlb_cluster_name" validate:"required"`
	ServerPoolName      *string        `json:"server_pool_name" uri:"server_pool_name" validate:"omitempty"`
	ServerPool          *ServerPool    `json:"server_pool" uri:"server_pool" validate:"omitempty,dive"`
	NATMode             *string        `json:"nat_mode"`
	Protocol            *string        `json:"protocol" uri:"protocol" validate:"required"`
	VIP                 *string        `json:"vip" uri:"vip"`
	Port                *string        `json:"port" uri:"port"`
	Enable              *bool          `json:"enable" uri:"enable" validate:""`
	Description         *string        `json:"description" uri:"description" validate:"omitempty"`
	Scheduler           *string        `json:"scheduler" uri:"scheduler" validate:""`
	ProxyProtocolV2     *bool          `json:"proxy_protocol_v2" uri:"proxy_protocol_v2" validate:""`
	UDPAddressNewTTM    *bool          `json:"udp_address_new_ttm" uri:"udp_address_new_ttm" validate:""`
	SessionSync         *bool          `json:"session_sync" uri:"session_sync" validate:""`
	SessionSyncInterval *int16         `json:"session_sync_interval" uri:"session_sync_interval" validate:"omitempty,min=1,max=10"`
	EstablishedTimeout  *int32         `json:"established_timeout" uri:"established_timeout" validate:""`
	BandWidthMaxIn      *int32         `json:"band_width_max_in" uri:"band_width_max_in" validate:""`
	BandWidthMaxOut     *int32         `json:"band_width_max_out" uri:"band_width_max_out" validate:""`
	CpsMax              *int32         `json:"cps_max" uri:"cps_max" validate:""`
	SessionMax          *uint64        `json:"session_max" uri:"session_max" validate:""`
	StickySession       *StickySession `json:"sticky_session" validate:""`
	TCPOption           *TCPOption     `json:"tcp_option" uri:"tcp_option" validate:""`
	HealthCheck         *HealthCheck   `json:"health_check" uri:"health_check" validate:""`
	SynProxy            *SynProxy      `json:"syn_proxy" uri:"syn_proxy" validate:""`
	TCPReset            *TCPReset      `json:"tcp_reset" uri:"tcp_reset" validate:""`
	TCPTimeout          *TCPTimeout    `json:"tcp_timeout" uri:"tcp_timeout" validate:""`

	AccessControl       *AccessControl       `json:"access_control" uri:"access_control" validate:""`
	ServerStartupConfig *ServerStartupConfig `json:"ServerStartupConfig" validate:""`
	SNATPool            *string              `json:"SNATPool" validate:""`
	PortListParams      *PortListParams      `json:"PortListParams"`

	PassiveMonitor *PassiveMonitor `json:"PassiveMonitor"`
}

type ServerPool struct {
	Servers                 []*Server `json:"servers" uri:"servers" validate:"omitempty,dive"`
	IPType                  *string   `json:"ip_type" uri:"ip_type" validate:"omitempty"`
	Description             *string   `json:"description" uri:"description" validate:"omitempty,max=1024"`
	NLBClusterName          *string   `json:"nlb_cluster_name" uri:"nlb_cluster_name" validate:"omitempty,min=1,max=64"`
	VXLAN                   *bool     `json:"vxlan" uri:"vxlan" validate:"omitempty"`
	EnableServerPriority    *bool     `json:"enable_server_priority"`    // 设置服务器的优先级开关
	MinimumAvailableServers *int      `json:"minimum_available_servers"` // 最少可用服务器数
}

type Server struct {
	IP   *string `json:"IP" uri:"IP" validate:"required,ip"`
	Port *int    `json:"Port" uri:"Port" validate:"required,min=1,max=65535"`
	ServerOption
}

type ServerOption struct {
	CheckPort        *int              `json:"CheckPort" uri:"CheckPort" validate:"omitempty,min=0,max=65535"`
	Weight           *int64            `json:"Weight" uri:"Weight" validate:"omitempty,min=0,max=100"`
	Enable           *bool             `json:"Enable" uri:"Enable" validate:"omitempty"`
	Tags             map[string]string `json:"Tags,omitempty"`
	Description      string            `json:"Description" uri:"Description" validate:"omitempty,max=1024"`
	VNI              *int              `json:"Vni" uri:"Vni" validate:"omitempty"`
	MAC              *string           `json:"MAC" uri:"MAC" validate:"omitempty"`
	VTEP             *string           `json:"VtepIP" uri:"VtepIP" validate:"omitempty"`
	Priority         *int              `json:"Priority"`
	Status           *string           `json:"Status" uri:"Status" validate:"omitempty"`
	StatusLastUpdate *string           `json:"StatusLastUpdate" validate:"omitempty"`
}

type TCPOption struct {
	Address     *bool  `json:"address" uri:"address" validate:""`
	MSSToClient *int64 `json:"mss_to_client" uri:"mss_to_client" validate:""`
	MSSToServer *int64 `json:"mss_to_server" uri:"mss_to_server" validate:""`
	SACK        *bool  `json:"sack" uri:"sack" validate:""`
	WScale      *bool  `json:"wscale" uri:"wscale" validate:""`
	Timestamp   *bool  `json:"timestamp" uri:"timestamp" validate:""`
}

type StickySession struct {
	Enable         *bool           `json:"enable" validate:""`
	Type           *string         `json:"type" validate:""`    // only support source ip
	Timeout        *int            `json:"timeout" validate:""` // 30~100000, unit is second(s).
	SourceIPConfig *SourceIPConfig `json:"source_ip_config" validate:""`
	SyncEnable     *bool           `json:"sync_enable" validate:""`
	SyncInterval   *int            `json:"sync_interval" validate:""`
}

// source ip strategy config
type SourceIPConfig struct {
	PrefixLen *int `json:"prefix_len" validate:""` // 16~32, only support ipv4.
}

type HealthCheck struct {
	Type              *string `json:"type" uri:"type" validate:""`
	Interval          *int16  `json:"interval" uri:"interval" validate:""`
	Retransmit        *int16  `json:"retransmit" uri:"retransmit" validate:""`
	RecoveryThreshold *int16  `json:"recovery_threshold" uri:"recovery_threshold" validate:""`
	FailureThreshold  *int16  `json:"failure_threshold" uri:"failure_threshold" validate:""`
	Timeout           *int32  `json:"timeout" uri:"timeout" validate:""`
	Data              *string `json:"data" uri:"data" validate:""`
	Result            *string `json:"result" uri:"result" validate:""`

	DataHTTP *DataHTTP `json:"data_http,omitempty" uri:"data_http" validate:""`
}

type DataHTTP struct {
	Host        *string           `json:"host,omitempty"`
	Path        *string           `json:"path,omitempty"`
	Header      map[string]string `json:"header,omitempty"`
	Method      *string           `json:"method,omitempty"`
	ReqContent  *string           `json:"req_content,omitempty"`
	HTTPVersion *string           `json:"http_version,omitempty"`
}

type SynProxy struct {
	SynProxy       *bool `json:"syn_proxy" uri:"syn_proxy" validate:""`
	WaitClientData *bool `json:"wait_client_data" uri:"wait_client_data" validate:""`
}

type TCPReset struct {
	Client       *bool `json:"client" uri:"client" validate:""`
	Server       *bool `json:"server" uri:"server" validate:""`
	Fast         *bool `json:"fast" uri:"fast" validate:""`
	NoConnection *bool `json:"no_connection" uri:"no_connection" validate:""`
}

type TCPTimeout struct {
	None      *int32 `json:"none" uri:"none" validate:""`
	SynSent   *int32 `json:"syn_sent" uri:"syn_sent" validate:""`
	SynRcv    *int32 `json:"syn_rcv" uri:"syn_rcv" validate:""`
	SynAck    *int32 `json:"syn_ack" uri:"syn_ack" validate:""`
	FinWait   *int32 `json:"fin_wait" uri:"fin_wait" validate:""`
	TimeWait  *int32 `json:"time_wait" uri:"time_wait" validate:""`
	Close     *int32 `json:"close" uri:"close" validate:""`
	CloseWait *int32 `json:"close_wait" uri:"close_wait" validate:""`
	LastAck   *int32 `json:"last_ack" uri:"last_ack" validate:""`
	Listen    *int32 `json:"listen" uri:"listen" validate:""`
	Last      *int32 `json:"last" uri:"last" validate:""`
}

type AccessControl struct {
	Mode         *string `json:"mode" uri:"mode" validate:""`
	AddressGroup *string `json:"address_group" uri:"address_group" validate:""`
}

type ServerStartupConfig struct {
	SilenceTime   *int `json:"SilenceTime"`
	SlowStartTime *int `json:"SlowStartTime"`
}

type PortListParams struct {
	Name                  *string `json:"Name"`
	EnablePortPassthrough *bool   `json:"EnablePortPassthrough"`
}

type PassiveMonitor struct {
	Enable          *bool `json:"Enable"`
	Failures        *int  `json:"Failures"`
	FailurePeriod   *int  `json:"FailurePeriod"`
	ResponseTimeout *int  `json:"ResponseTimeout"` // unit is second.
}

type ClusterEntry struct {
	Name           *string              `json:"name" uri:"cluster_name"`
	Description    *string              `json:"description" validate:"omitempty,min=0,max=1024"`
	Basic          *BasicParam          `json:"basic"`
	StickySessions *StickySessionsParam `json:"sticky_sessions"`

	StickySessionsBasic    *StickySessionsBasicParam    `json:"sticky_session_basic"`
	StickySessionsStrategy *StickySessionsStrategyParam `json:"sticky_session_strategy"`

	SubClusters []SubClusterEntry `json:"sub_clusters" validate:"dive"`

	BalanceMode              *string                   `json:"balance_mode"`
	EnableInstancePriority   *bool                     `json:"enable_instance_priority"`
	MinimumAvailableInstance *int                      `json:"minimum_available_instance"`
	Scheduler                *string                   `json:"scheduler"`
	AutoScheduler            *AutoLbMatrixParam        `json:"auto_scheduler"`
	ManualScheduler          map[string]map[string]int `json:"manual_scheduler"`

	Healthcheck        *HealthCheckParam        `json:"healthcheck"`
	PassiveHealthCheck *PassiveHealthCheckParam `json:"passive_health_check"`

	ActiveHealthCheckEnable *bool              `json:"active_health_check_enable"`
	ActiveHealthCheck       *ActiveHealthCheck `json:"active_health_check"`
}

type SubClusterEntry struct {
	Name             *string            `json:"name" uri:"name" validate:"omitempty,min=2"`
	InstancePoolName *string            `json:"instance_pool_name" uri:"instance_pool_name" validate:"omitempty,min=2"`
	InstancePool     *InstancePoolEntry `json:"instance_pool" uri:"instance_pool" validate:"omitempty,dive"`
	Description      *string            `json:"description" uri:"description" validate:"omitempty,min=2"`
	IDC              *string            `json:"idc" uri:"idc" validate:"required,min=2"`
	Ratio            *int               `json:"ratio" uri:"ratio" validate:"required,min=0,max=100"`
}

type InstancePoolEntry struct {
	Instances []*Instance `json:"instances" uri:"instances" validate:"dive"`
}

type Instance struct {
	Hostname  string            `json:"hostname" uri:"hostname" validate:"required,min=2"`
	IP        string            `json:"ip" uri:"ip" validate:"required,ip"`
	Weight    int64             `json:"weight" uri:"weight" validate:"min=0,max=100"`
	Ports     map[string]int    `json:"ports" uri:"ports" validate:"required,min=1"`
	Tags      map[string]string `json:"tags" uri:"tags" validate:""`
	Disable   *bool             `json:"disable,omitempty"`
	IPOffline *bool             `json:"ip_offline,omitempty"`
	Role      string            `json:"role,omitempty"`
	Priority  *int              `json:"priority,omitempty"`
	Domain    *string           `json:"domain"`
}

type RulesEntry struct {
	RouteRules    *RouteRulesEntry     `json:"route_rules" validate:"required,dive"`
	HeaderRules   []CommonRuleEntry    `json:"header_rules" validate:"dive"`
	RewriteRules  []RewriteRulesEntry  `json:"rewrite_rules" validate:"dive"`
	RedirectRules []RedirectRulesEntry `json:"redirect_rules" validate:"dive"`
	ReqLimitRules []ReqLimitRulesEntry `json:"req_limit_rules" validate:"dive"`
}

type RouteRulesEntry struct {
	AdvancedRouteRules []AdvancedRouteRulesEntry `json:"advanced_route_rules" validate:"dive"`
	DefaultCluster     *string                   `json:"default_cluster" validate:"required"`
}

type AdvancedRouteRulesEntry struct {
	AdvancedConds *string `json:"advanced_conds" validate:"required"`
	Cluster       *string `json:"cluster" validate:"required"`
	Description   *string `json:"description" validate:"omitempty,max=1024"`
}

type CommonRuleEntry struct {
	Description *string            `json:"description" validate:"omitempty,max=1024"`
	Cond        *string            `json:"cond" validate:"required"`
	Actions     []CommonRuleAction `json:"actions" validate:"required,dive"`
	Last        *bool              `json:"last" validate:"required"`
}

type CommonRuleAction struct {
	Cmd    *string  `json:"cmd" validate:"required"`
	Params []string `json:"params" validate:"required"`
}

type RewriteRulesEntry struct {
	Stage *string `json:"stage" validate:"required,oneof=before_route after_route"`
	CommonRuleEntry
}

type RedirectRulesEntry struct {
	Description    *string            `json:"description" validate:"omitempty,max=1024"`
	Cond           *string            `json:"cond" validate:"required"`
	Actions        []CommonRuleAction `json:"actions" validate:"required,dive"`
	ResponseStatus *int               `json:"response_status" validate:"required"`
}

type ReqLimitRulesEntry struct {
	Type *string `json:"type" validate:"required,oneof=req_limit conn_limit"`
	ReqLimitRule
}

type ReqLimitRule struct {
	Name        *string   `json:"name" validate:"omitempty,min=2"`
	BundleName  *string   `json:"bundle_name" validate:""`
	Description *string   `json:"description"`
	Cond        *string   `json:"cond" validate:"required"`
	Action      *Action   `json:"action" validate:"required"`
	SignKeys    *SignKeys `json:"sign_keys" validate:"required"`

	DefaultThreshold  *int64           `json:"default_threshold" validate:"min=0"`
	ClusterThresholds map[string]int64 `json:"cluster_thresholds"`

	CheckPeriod *int    `json:"check_period" validate:"min=1"`
	CheckMethod *string `json:"check_method" validate:"omitempty,oneof=simple hash"`
	CheckParams *string `json:"check_params"`
}

type SignKeys struct {
	UseSocketIP *bool `json:"use_socket_ip"`
	UseClientIP *bool `json:"use_client_ip"`

	UseConnectID *bool `json:"use_connect_id"`

	UseURL    *bool   `json:"use_url"`
	UseHost   *bool   `json:"use_host"`
	UsePath   *bool   `json:"use_path"`
	URLRegexp *string `json:"url_regexp"`

	// use full http headers
	UseHeaders *bool `json:"use_headers"`

	// if key is configured here but not exist in request
	// do not generate signature for this request
	Query  []string `json:"query"`
	Header []string `json:"header"`
	Cookie []string `json:"cookie"`
}

type Action struct {
	Cmd    string   `json:"cmd" uri:"cmd" validate:"required,min=1"`
	Params []string `json:"params" uri:"params" validate:""`
}

type BasicParam struct {
	Protocol               *string          `json:"protocol" validate:""`
	Connection             *ConnectionParam `json:"connection" validate:"required"`
	Retries                *RetriesParam    `json:"retries" validate:"required"`
	Buffers                *BuffersParam    `json:"buffers" validate:"required"`
	Timeouts               *TimeoutsParam   `json:"timeouts"`
	TimeoutTemplateName    *string          `json:"timeout_template_name"`
	ErrorStatusCode        *string          `json:"error_status_code" validate:""`
	DisableSniff           *bool            `json:"disable_content_type_sniff,omitempty" validate:""` // disable content-type sniff
	OutlierDetectionHeader *string          `json:"error_header" validate:""`
	HTTPSConf              *HTTPSConf       `json:"https_conf"` // 当protocol为https时必填
	ReqMaxBodySize         *int64           `json:"req_max_body_size"`
}

type ConnectionParam struct {
	MaxIdleConnPerRs    *int16 `json:"max_idle_conn_per_rs" validate:"required,min=0"`
	CancelOnClientClose *bool  `json:"cancel_on_client_close" validate:"required"`
	MaxConnsPerHost     *int   `json:"max_conns_per_rs"`
}

type RetriesParam struct {
	MaxRetryInSubcluster    *int8 `json:"max_retry_in_subcluster" validate:"required,min=0"`
	MaxRetryCrossSubcluster *int8 `json:"max_retry_cross_subcluster" validate:"required,min=0"`
}
type BuffersParam struct {
	ReqWriteBufferSize *int32 `json:"req_write_buffer_size" validate:"required,min=0"`
}
type TimeoutsParam struct {
	TimeoutConnServ        *int32 `json:"timeout_conn_serv"`
	TimeoutResponseHeader  *int32 `json:"timeout_response_header"`
	TimeoutReadbodyClient  *int32 `json:"timeout_readbody_client"`
	TimeoutReadClientAgain *int32 `json:"timeout_read_client_again"`
	TimeoutWriteClient     *int32 `json:"timeout_write_client"`
	TimeoutIdleConn        *int   `json:"timeout_idle_conn"`
}
type HTTPSConf struct {
	RAHost         *string `json:"rs_host"`
	RSCertVerify   *bool   `json:"rs_cert_verify"`
	ClientCertName *string `json:"client_cert_name"` // 选择的产品线已添加的客户端证书name
}
type StickySessionsParam struct {
	SessionStickyType *string `json:"session_sticky_type" validate:"required,oneof=INSTANCE SUB_CLUSTER"`
	HashStrategy      *string `json:"hash_strategy" validate:"omitempty,oneof=CLIENT_IP_ONLY CLIENT_ID_ONLY CLIENT_ID_PREFERRED"`
	HashHeader        *string `json:"hash_header"`
}
type StickySessionsBasicParam struct {
	Enable      *bool   `json:"enable" validate:"required"`
	StickyLevel *string `json:"sticky_level" validate:"omitempty,oneof=INSTANCE SUB_CLUSTER"`
}
type StickySessionsStrategyParam struct {
	StickyStrategy               *string                            `json:"sticky_strategy" validate:"required,oneof=HASH ENCODING JSESSION NONE"`
	StickySessionsHashConfig     *StickySessionsHashConfigParam     `json:"hash_config"`
	StickySessionsEncodingConfig *StickySessionsEncodingConfigParam `json:"encoding_config"`
	StickySessionsJSessionConfig *StickySessionsJsessionConfigParam `json:"jsession_config"`
}

type StickySessionsHashConfigParam struct {
	HashDataSource     *string `json:"hash_data_source" validate:"required,oneof=CLIENT_IP_ONLY CLIENT_ID_ONLY CLIENT_ID_PREFERRED NONE CLIENT_IP_PORT"`
	HashHeader         *string `json:"hash_header"`
	EnableSSLSessionID *bool   `json:"ssl_session_id_enable"`
}

type StickySessionsJsessionConfigParam struct {
	CookieName   *string `json:"cookie_name"`
	CookieHeader *string `json:"header"`
	CookieURI    *string `json:"uri_param"`
}

type StickySessionsEncodingConfigParam struct {
	CookieName         *string `json:"cookie_name" validate:"required"`
	CookieDomain       *string `json:"cookie_domain" validate:""`
	CookiePath         *string `json:"cookie_path" validate:"required"`
	CookieMaxage       *int64  `json:"cookie_maxage" validate:"required,min=0"`
	AvoidDuplicateName *bool   `json:"avoid_duplicate_name" validate:""`
	CookieHttpOnly     *bool   `json:"cookie_http_only" validate:""`
	CookieSecure       *bool   `json:"cookie_secure" validate:""`
	RenewWindow        *int64  `json:"renew_window"`
}
type AutoLbMatrixParam struct {
	MaxRegionLoad    *float64         `json:"max_region_load" validate:"required,min=0"`
	MaxBlackholeLoad *float64         `json:"max_blackhole_load" validate:"required,min=0"`
	BlackholeEnabled *bool            `json:"blackhole_enabled" validate:"required"`
	Capacity         map[string]int64 `json:"capacity" validate:"required,min=1"`
}
type HealthCheckParam struct {
	HealthcheckInterval   *int32  `json:"healthcheck_interval" validate:"required,min=1"`
	HealthcheckFailnum    *int32  `json:"healthcheck_failnum" validate:"required,min=1"`
	HealthcheckSuccnum    *int32  `json:"healthcheck_succnum" validate:"omitempty,min=0"`
	HealthcheckStatuscode *int32  `json:"healthcheck_statuscode" validate:"required,min=0"`
	HealthcheckHost       *string `json:"healthcheck_host" validate:"required,min=1"`
	HealthcheckUri        *string `json:"healthcheck_uri" validate:"required,min=1,startswith=/"`
}

type PassiveHealthCheckParam struct {
	Schema          *string `json:"schema"`
	Interval        *int32  `json:"interval" validate:"required,min=1"`
	Failnum         *int32  `json:"failnum" validate:"required,min=1"`
	Succnum         *int32  `json:"succnum" validate:"omitempty,min=0"`
	Statuscode      *int32  `json:"statuscode"`
	StatuscodeRange *string `json:"statuscode_range"`
	Host            *string `json:"host"`
	Uri             *string `json:"uri"`
}
type ActiveHealthCheck struct {
	MonitorsPattern          string     `json:"monitors_pattern" validate:"required"`
	Monitors                 []*Monitor `json:"monitors"`
	ObServer                 *ObServer  `json:"observer"`
	HealthCheckTemplateNames []string   `json:"health_check_template_names"`
}
type Monitor struct {
	Name string `json:"name"  validate:"min=1"`
	Desc string `json:"description,omitempty"`

	Type      string `json:"type" validate:"oneof=tcp udp http https ftp dns icmp script"`
	CheckPort int    `json:"check_port,omitempty"`

	Cycle            int32 `json:"cycle" validate:"min=1000"`
	TimeOut          int32 `json:"timeout" validate:"min=0"`
	FailThreshold    int32 `json:"fail_threshold" validate:"min=1,max=30"`
	SuccessThreshold int32 `json:"success_threshold" validate:"min=1,max=30"`

	Details *MonitorDetails `json:"details,omitempty"`
}
type ObServer struct {
	SelectedOnly      bool     `json:"selected_only"`
	SelectedObServers []string `json:"selected_observers"`
}
type MonitorDetails struct {
	DnsServer *string `json:"dns_server,omitempty"`
	Domain    *string `json:"domain,omitempty"`
	LabelType *string `json:"label_type,omitempty"`

	UserName *string `json:"user_name,omitempty"`
	PassWord *string `json:"password,omitempty"`

	Method          *string `json:"method,omitempty"`
	Host            *string `json:"host,omitempty" validate:"omitempty,min=1"`
	Path            *string `json:"path,omitempty"`
	StatusCode      *int    `json:"status_code,omitempty" validate:"omitempty,min=0"`
	StatuscodeRange *string `json:"statuscode_range" validate:"omitempty"`

	RedirectLimit *int              `json:"redirect_limit,omitempty" validate:"omitempty,min=0"`
	Header        map[string]string `json:"header,omitempty"`
	ReqContent    *string           `json:"req_content,omitempty"`
	RespContent   *string           `json:"resp_content,omitempty"`
}
