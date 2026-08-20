window.CHAPTERS = [
  {
    "number": "00",
    "title": "들어가기 전에",
    "summary": "책의 학습 방향과 AWS 아키텍처를 단계적으로 확장해 가는 전체 흐름을 소개합니다.",
    "items": [
      "책의 방향"
    ]
  },
  {
    "number": "01",
    "title": "서버로 서비스 운영해보기",
    "summary": "온프레미스 서버 운영에서 발생하는 확장성, 장애 대응, 운영 복잡성을 출발점으로 클라우드가 필요한 이유를 이해합니다.",
    "items": [
      "서버로 서비스 운영 1",
      "서버로 서비스 운영 2",
      "서버로 서비스 운영 3",
      "아직까지의 문제들 정리"
    ]
  },
  {
    "number": "02",
    "title": "Cloud 정의",
    "summary": "클라우드 컴퓨팅의 기본 개념과 AWS 계정 생성·로그인 흐름을 정리합니다.",
    "items": [
      "AWS 가입하기",
      "AWS 로그인하기"
    ]
  },
  {
    "number": "03",
    "title": "EC2 사용하기",
    "summary": "EC2, ELB, Target Group, Security Group, AMI, Launch Template, Auto Scaling을 연결해 확장 가능한 웹 계층을 설계합니다.",
    "items": [
      "인스턴스(Instance) 설명",
      "인스턴스(Instance) 생성(실습)",
      "로드 밸런서(ELB) 설명",
      "보안 그룹(Security Group) 설명",
      "보안 그룹(Security Group) 생성(실습)",
      "대상 그룹(Target Group) 설명",
      "대상 그룹(Target Group) 생성(실습)",
      "AWS 글로벌 인프라 용어 설명",
      "로드 밸런서(ELB) 생성(실습)",
      "로드 밸런서(ELB) 정리",
      "고가용성(High Availability, HA) 아키텍처 설계",
      "내결함성(Fault Tolerance, FT) 아키텍처 설계",
      "오토스케일링 그룹(Auto Scaling Group) 설명",
      "AMI 설명",
      "AMI 생성(실습)",
      "시작 템플릿(Launch Template) 설명",
      "보안 그룹(Security Group) 생성(실습)",
      "시작 템플릿(Launch Template) 생성(실습)",
      "오토 스케일링 그룹(Auto Scaling Group) 생성(실습)",
      "오토 스케일링 그룹(Auto Scaling Group) 테스트(실습)",
      "오토 스케일링 그룹(Auto Scaling Group) 정리",
      "리소스 삭제(실습)",
      "내용 정리"
    ]
  },
  {
    "number": "04",
    "title": "RDS 사용하기",
    "summary": "관리형 관계형 데이터베이스 RDS의 역할과 보안 그룹, 마이그레이션 관점을 학습합니다.",
    "items": [
      "RDS 설명",
      "보안 그룹(Security Group) 생성(실습)",
      "RDS 생성(실습)",
      "리소스 삭제(실습)",
      "온프레미스와 AWS 아키텍처 비교해보기",
      "DMS(Database Migration Service) 설명"
    ]
  },
  {
    "number": "07",
    "title": "Route 53과 ACM으로 도메인 연결하기",
    "summary": "Route 53 DNS와 ACM 인증서를 이용해 사용자 도메인을 HTTPS 기반 ELB에 연결하는 흐름을 다룹니다.",
    "items": [
      "Route 53 설명",
      "Route 53으로 도메인 등록(실습)",
      "AWS Certificate Manager 설명",
      "AWS Certificate Manager(ACM) 인증(실습)",
      "Route 53에서 ELB와 도메인 연결 실습",
      "리소스 삭제(실습)",
      "내용 정리"
    ]
  },
  {
    "number": "08",
    "title": "VPC 사용하기",
    "summary": "VPC, CIDR, Public/Private Subnet, IGW, NAT Gateway, Route Table을 조합해 네트워크 경계를 설계합니다.",
    "items": [
      "VPC 설명",
      "CIDR 주소 체계 설명",
      "VPC 생성(실습)",
      "서브넷(Subnet) 설명",
      "서브넷(Subnet) 생성(실습)",
      "인터넷 게이트웨이(IGW) 설명",
      "인터넷 게이트웨이(IGW) 생성(실습)",
      "퍼블릭 라우팅 테이블(Public Route Table) 설명",
      "퍼블릭 라우팅 테이블(Public Route Table) 생성(실습)",
      "보안 그룹(Security Group) 생성(실습)",
      "인스턴스(Instance) 생성(실습)",
      "NAT 게이트웨이 설명",
      "NAT 게이트웨이 생성(실습)",
      "프라이빗 라우팅 테이블(Route Table) 생성(실습)",
      "Session Manager 설명",
      "IAM 역할 생성(실습)",
      "인스턴스(Instance) 생성(실습)",
      "DB 서브넷 라우팅 테이블(Route Table) 설명",
      "리소스 삭제(실습)",
      "내용 정리"
    ]
  },
  {
    "number": "09",
    "title": "새 VPC로 기존 아키텍처 마이그레이션 하기",
    "summary": "기존 RDS를 스냅샷과 서브넷 그룹을 이용해 새로운 VPC 아키텍처로 이전하는 절차를 이해합니다.",
    "items": [
      "RDS 마이그레이션 설명",
      "RDS 스냅샷(실습)",
      "RDS 삭제(실습)",
      "RDS 서브넷 그룹 생성(실습)",
      "보안 그룹(Security Group) 생성(실습)",
      "RDS 복원(실습)",
      "내용 정리"
    ]
  },
  {
    "number": "10",
    "title": "내부(Internal) ELB 사용하기",
    "summary": "서비스 간 직접 연결 대신 Internal ELB를 적용해 결합도를 낮추고 내부 트래픽을 안정적으로 분산합니다.",
    "items": [
      "타이트 커플링과 루즈 커플링 비교",
      "내부(Internal) ELB 설정(실습)"
    ]
  },
  {
    "number": "11",
    "title": "보안 그룹 참조 사용하기",
    "summary": "IP 주소 대신 보안 그룹을 참조하여 계층 간 접근 제어를 더 유연하게 구성합니다.",
    "items": [
      "보안 그룹 참조 설명",
      "보안 그룹 참조 설정(실습)"
    ]
  },
  {
    "number": "12",
    "title": "인스턴스 관리 방법 알아보기",
    "summary": "Bastion, Session Manager, Systems Manager를 비교하며 서버 관리와 접속 보안을 개선합니다.",
    "items": [
      "인스턴스 접속 방법",
      "Bastion 서버 설명",
      "Session Manager 설명",
      "Session Manager 설정(실습)",
      "Systems Manager 설명"
    ]
  },
  {
    "number": "13",
    "title": "데이터베이스 관리방법 알아보기",
    "summary": "Client VPN을 활용해 외부 관리자가 사설 네트워크의 데이터베이스 자원에 안전하게 접근하는 구조를 다룹니다.",
    "items": [
      "VPN 설명",
      "인증서와 키 생성(실습)",
      "보안 그룹(Security Group) 생성(실습)",
      "AWS Client VPN 엔드포인트 생성(실습)",
      "AWS Client VPN용 클라이언트 설정(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "14",
    "title": "RDS 다중-AZ 사용하기",
    "summary": "RDS Multi-AZ, Failover, Self-Healing 개념을 통해 데이터베이스 고가용성을 설계합니다.",
    "items": [
      "RDS 다중-AZ 설명",
      "Failover와 Self-Healing",
      "다중 AZ 설정(실습)"
    ]
  },
  {
    "number": "15",
    "title": "S3 사용하기",
    "summary": "S3 객체 스토리지와 정적 웹사이트 호스팅의 기본 구조를 학습합니다.",
    "items": [
      "S3 설명",
      "S3 정적 웹사이트 호스팅 설정(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "16",
    "title": "VPC Endpoint 사용하기",
    "summary": "VPC Endpoint를 이용해 인터넷을 거치지 않고 VPC에서 AWS 서비스로 접근하는 방식을 이해합니다.",
    "items": [
      "VPC 엔드포인트 설명",
      "S3 게이트웨이 엔드포인트(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "17",
    "title": "CloudFront 사용하기",
    "summary": "CloudFront CDN을 이용해 콘텐츠를 엣지에 캐싱하고 사용자 응답 성능을 높이는 구조를 살펴봅니다.",
    "items": [
      "CloudFront 설명",
      "CloudFront(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "18",
    "title": "Service Quotas 사용하기",
    "summary": "AWS 서비스별 할당량을 확인·관리하여 확장 시 발생할 수 있는 제한을 사전에 관리합니다.",
    "items": [
      "Service Quotas 설명",
      "Service Quotas(실습)"
    ]
  },
  {
    "number": "19",
    "title": "CloudTrail 사용하기",
    "summary": "CloudTrail로 AWS API 활동을 기록하고 감사·보안 추적에 활용하는 방법을 정리합니다.",
    "items": [
      "CloudTrail 설명",
      "CloudTrail(실습)"
    ]
  },
  {
    "number": "20",
    "title": "IAM 사용하기",
    "summary": "IAM 사용자, 그룹, 정책, 역할과 액세스 키를 이용해 최소 권한 기반의 권한 관리를 구성합니다.",
    "items": [
      "IAM 설명",
      "Admin 사용자 생성(실습)",
      "사용자, 그룹, 정책 설명",
      "사용자 그룹, 정책 생성(실습)",
      "AWS를 제어하는 3가지 방법",
      "액세스 키, 비밀 액세스 키 발급(실습)",
      "역할(Role) 설명",
      "역할을 통한 서비스 간 권한 설정(실습)",
      "계정끼리 역할 전환(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "21",
    "title": "CloudWatch 사용하기",
    "summary": "CloudWatch의 Metric, Alarm, Log, Event를 이용해 관측성과 운영 자동화를 강화합니다.",
    "items": [
      "CloudWatch 설명",
      "CloudWatch 지표와 경보 설명",
      "CloudWatch 지표 및 경보(실습)",
      "CloudWatch 로그 설명",
      "CloudWatch 로그(실습)",
      "CloudWatch 이벤트 설명",
      "CloudWatch 이벤트(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "22",
    "title": "RDS Read Replica 사용하기",
    "summary": "Read Replica로 읽기 부하를 분산하고 데이터베이스 조회 확장성을 높이는 방법을 학습합니다.",
    "items": [
      "RDS Read Replica 설명",
      "Read Replica 설정(실습)"
    ]
  },
  {
    "number": "23",
    "title": "ElastiCache 사용하기",
    "summary": "ElastiCache를 이용한 캐싱 구조와 도입 시 일관성·만료·장애 대응 고려사항을 정리합니다.",
    "items": [
      "ElastiCache 설명",
      "보안 그룹(Security Group) 생성(실습)",
      "ElastiCache 서브넷 그룹 생성(실습)",
      "ElastiCache 생성(실습)",
      "리소스 삭제(실습)",
      "캐시 도입 시 고려사항"
    ]
  },
  {
    "number": "24",
    "title": "DynamoDB 사용하기",
    "summary": "DynamoDB의 관리형 NoSQL 특성과 테이블 생성·운영의 기본 흐름을 살펴봅니다.",
    "items": [
      "DynamoDB 설명",
      "DynamoDB 테이블 생성(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "25",
    "title": "CloudFormation 사용하기",
    "summary": "CloudFormation을 이용해 AWS 인프라를 코드로 정의하고 반복 가능한 배포 구조를 만듭니다.",
    "items": [
      "CloudFormation 설명",
      "CloudFormation 사용(실습)",
      "CloudFormation 문법 설명"
    ]
  },
  {
    "number": "26",
    "title": "VPC 피어링 연결 사용하기",
    "summary": "VPC Peering으로 두 VPC를 직접 연결할 때 필요한 라우팅과 네트워크 설계를 이해합니다.",
    "items": [
      "VPC 피어링 연결 설명",
      "VPC 피어링 연결(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "27",
    "title": "Transit Gateway 사용하기",
    "summary": "여러 VPC·네트워크 연결을 중앙 집중화하는 Transit Gateway의 역할과 구성 방식을 학습합니다.",
    "items": [
      "Transit Gateway 설명",
      "Transit Gateway(실습)",
      "리소스 삭제(실습)"
    ]
  },
  {
    "number": "28",
    "title": "Transit Gateway 피어링 연결 사용하기",
    "summary": "Transit Gateway 간 피어링으로 복수 리전 또는 네트워크 허브를 확장하는 구조를 살펴봅니다.",
    "items": [
      "Transit Gateway 피어링 연결 설명",
      "Transit Gateway 피어링 연결(실습)",
      "리소스 삭제(실습)"
    ]
  }
];
